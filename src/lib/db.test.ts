import { describe, expect, it } from "vitest";
import { ensureSchema, resetSchemaCache, type Sql } from "./db";

/** Um "cliente" que falha se for usado: prova que nada foi enviado ao banco. */
function untouchable(host: string): Sql {
  const fail = () => {
    throw new Error("o banco foi chamado");
  };
  return Object.assign(fail, { options: { host: [host] }, unsafe: fail, begin: fail }) as unknown as Sql;
}

describe("ensureSchema", () => {
  it("does not touch a remote database outside production", async () => {
    resetSchemaCache();
    await expect(ensureSchema(untouchable("ep-abc-pooler.sa-east-1.aws.neon.tech"))).resolves.toBeUndefined();
  });
});
