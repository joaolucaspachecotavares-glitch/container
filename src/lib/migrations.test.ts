import { describe, expect, it } from "vitest";
import { MIGRATIONS } from "./migrations";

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
        expect(statement, `${migration.id}: ${statement}`).toMatch(/IF NOT EXISTS/i);
      }
    }
  });
});
