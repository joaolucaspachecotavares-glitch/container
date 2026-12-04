import { describe, expect, it } from "vitest";
import { MIGRATIONS, isIdempotent } from "./migrations";

describe("MIGRATIONS", () => {
  it("tem ids unicos, em ordem crescente e com prefixo numerico", () => {
    const ids = MIGRATIONS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(ids);
    ids.forEach((id) => expect(id).toMatch(/^\d{3}_[a-z0-9_]+$/));
  });

  it("usa apenas comandos idempotentes", () => {
    for (const migration of MIGRATIONS) {
      for (const statement of migration.statements) {
        expect(isIdempotent(statement), `${migration.id}: ${statement}`).toBe(true);
      }
    }
  });

  it("cria as tabelas de venda e semeia o condominio de Ingleses", () => {
    const ids = MIGRATIONS.map((m) => m.id);
    expect(ids).toContain("003_inventory");
    expect(ids).toContain("004_seed_ingleses");
  });

  it("acrescenta unidade e opcao aos leads", () => {
    const leads = MIGRATIONS.find((m) => m.id === "005_leads_unit_option");
    expect(leads?.statements.join(" ")).toMatch(/unit_code/);
    expect(leads?.statements.join(" ")).toMatch(/sale_option/);
  });
});

describe("isIdempotent", () => {
  it("aceita IF NOT EXISTS e INSERT com ON CONFLICT DO NOTHING", () => {
    expect(isIdempotent("CREATE TABLE IF NOT EXISTS x (id INT)")).toBe(true);
    expect(isIdempotent("INSERT INTO x (id) VALUES (1) ON CONFLICT (id) DO NOTHING")).toBe(true);
  });

  it("recusa INSERT sem ON CONFLICT e CREATE sem IF NOT EXISTS", () => {
    expect(isIdempotent("INSERT INTO x (id) VALUES (1)")).toBe(false);
    expect(isIdempotent("CREATE TABLE x (id INT)")).toBe(false);
  });
});
