/**
 * Teste de integracao com um Postgres de verdade. So roda com TEST_DATABASE_URL
 * (ex.: o Postgres do Docker descrito em docs/OPERACAO.md). Nunca aponte para o Neon:
 * o teste apaga e recria as tabelas.
 */
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { FREE_STATE } from "@/lib/sales/offer";
import { ensureSchema, resetSchemaCache } from "./db";
import { listInventory, updateUnitSale } from "./inventory-db";

const url = process.env.TEST_DATABASE_URL;

describe.skipIf(!url)("inventory-db (Postgres)", () => {
  const sql = postgres(url ?? "", { max: 1, prepare: false, onnotice: () => {} });

  beforeAll(async () => {
    await sql.unsafe(
      "DROP TABLE IF EXISTS unit_status_history, units, blocks, condominiums, leads, schema_migrations CASCADE",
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

  it("refuses an impossible state written straight to the table", async () => {
    await expect(sql`UPDATE units SET shares_sold = 5 WHERE code = '101'`).rejects.toThrow();
    await expect(
      sql`UPDATE units SET sold_whole = TRUE, shares_sold = 1 WHERE code = '101'`,
    ).rejects.toThrow();
  });

  it("throws for a unit that does not exist", async () => {
    await expect(updateUnitSale(sql, "ingleses", "999", FREE_STATE())).rejects.toThrow();
  });
});
