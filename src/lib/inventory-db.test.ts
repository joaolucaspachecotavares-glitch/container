/**
 * Teste de integracao com um Postgres de verdade. So roda com TEST_DATABASE_URL
 * apontando para um banco local (ex.: o Postgres do Docker descrito em docs/OPERACAO.md):
 * o teste apaga e recria as tabelas de venda. Uma URL remota e ignorada.
 */
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { FREE_STATE } from "@/lib/sales/offer";
import { ensureSchema, insertLead, listLeads, resetSchemaCache } from "./db";
import { isLocalDatabaseHost } from "./deployment";
import { listInventory, updateUnitSale } from "./inventory-db";
import { MIGRATIONS } from "./migrations";

const rawUrl = process.env.TEST_DATABASE_URL;
const url = rawUrl && isLocalDatabaseHost(new URL(rawUrl).hostname) ? rawUrl : undefined;
if (rawUrl && !url) console.warn("TEST_DATABASE_URL ignorada: o teste de integracao so roda em banco local.");

describe.skipIf(!url)("inventory-db (Postgres)", () => {
  const sql = postgres(url ?? "", { max: 1, prepare: false, onnotice: () => {} });

  beforeAll(async () => {
    await sql.unsafe(
      "DROP TABLE IF EXISTS unit_status_history, units, blocks, condominiums, schema_migrations CASCADE",
    );
    resetSchemaCache();
    await ensureSchema(sql);
  });

  afterAll(async () => {
    await sql.end();
  });

  it("seeds the 16 free units of Ingleses", async () => {
    const units = await listInventory(sql, "ingleses");
    expect(units).toHaveLength(16);
    expect(units.every((u) => u.sale.sharesSold === 0 && !u.sale.soldWhole)).toBe(true);
    expect(units[0]).toMatchObject({ code: "101", block: "frente", floor: 0, slot: 0, wholePrice: 120000 });
  });

  it("does not duplicate anything when the migrations run again", async () => {
    resetSchemaCache();
    await ensureSchema(sql);
    expect(await listInventory(sql, "ingleses")).toHaveLength(16);
  });

  it("updates a unit and records the change in the history", async () => {
    const next = { ...FREE_STATE(), sharesSold: 2 };
    const { before, after } = await updateUnitSale(sql, "ingleses", "205", next);
    expect(before).toEqual(FREE_STATE());
    expect(after).toEqual(next);
    const [row] = await sql<{ count: number }[]>`SELECT count(*)::int AS count FROM unit_status_history`;
    expect(row.count).toBe(1);
    const unit = (await listInventory(sql, "ingleses")).find((u) => u.code === "205");
    expect(unit?.sale.sharesSold).toBe(2);
  });

  it("rejects an invalid state and leaves the unit as it was", async () => {
    await expect(
      updateUnitSale(sql, "ingleses", "205", { ...FREE_STATE(), sharesSold: 3, sharesReserved: 2 }),
    ).rejects.toThrow();
    const unit = (await listInventory(sql, "ingleses")).find((u) => u.code === "205");
    expect(unit?.sale.sharesSold).toBe(2);
  });

  it("refuses a whole sale over shares already sold, and writes nothing", async () => {
    await expect(
      updateUnitSale(sql, "ingleses", "205", { ...FREE_STATE(), soldWhole: true }),
    ).rejects.toThrow(/cotas/);
    const unit = (await listInventory(sql, "ingleses")).find((u) => u.code === "205");
    expect(unit?.sale).toMatchObject({ soldWhole: false, sharesSold: 2 });
  });

  it("refuses an impossible state written straight to the table", async () => {
    await expect(sql`UPDATE units SET shares_sold = 5 WHERE code = '101'`).rejects.toThrow();
    await expect(
      sql`UPDATE units SET sold_whole = TRUE, shares_sold = 1 WHERE code = '101'`,
    ).rejects.toThrow();
  });

  it("saves a lead with the unit and the option, and lists them", async () => {
    await insertLead(sql, {
      name: "Teste Integracao",
      phone: "(48) 90000-0000",
      email: null,
      consent: true,
      source: "painel-unidade",
      userAgent: "vitest",
      ipHash: null,
      unitCode: "205",
      saleOption: "share",
    });
    const [lead] = (await listLeads(sql, 50)).filter((l) => l.name === "Teste Integracao");
    expect(lead).toMatchObject({ unit_code: "205", sale_option: "share", source: "painel-unidade" });
    await sql`DELETE FROM leads WHERE name = 'Teste Integracao'`;
  });

  it("lists leads from a database that has not run migration 005 yet (read-only preview)", async () => {
    // So a migration 001: como a producao antes do merge, vista por uma previa que nao migra.
    await sql.unsafe("DROP SCHEMA IF EXISTS legacy_leads CASCADE; CREATE SCHEMA legacy_leads");
    const legacy = postgres(url ?? "", { max: 1, prepare: false, onnotice: () => {}, connection: { search_path: "legacy_leads" } });
    try {
      await legacy.unsafe(MIGRATIONS.find((m) => m.id === "001_create_leads")!.statements.join(";"));
      await legacy`INSERT INTO leads (name, phone, consent) VALUES ('Antigo', '(48) 90000-0001', true)`;
      const leads = await listLeads(legacy);
      expect(leads).toHaveLength(1);
      expect(leads[0]).toMatchObject({ name: "Antigo" });
      expect(leads[0].unit_code ?? null).toBeNull();
    } finally {
      await legacy.end();
      await sql.unsafe("DROP SCHEMA legacy_leads CASCADE");
    }
  });

  it("throws for a unit that does not exist", async () => {
    await expect(updateUnitSale(sql, "ingleses", "999", FREE_STATE())).rejects.toThrow();
  });
});
