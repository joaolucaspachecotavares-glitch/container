/**
 * ============================================================================
 *  MIGRATIONS DO BANCO
 * ============================================================================
 *  Aplicadas automaticamente, em ordem, na primeira consulta de cada processo
 *  (ver ensureSchema em db.ts). Cada id roda uma unica vez e fica registrado
 *  na tabela schema_migrations.
 *
 *  Regras:
 *  - Nunca edite nem apague uma migration ja publicada: crie uma nova no fim.
 *  - Ids em ordem crescente: "003_...", "004_...".
 *  - Use comandos idempotentes (IF NOT EXISTS), pois dois processos podem
 *    subir ao mesmo tempo.
 * ============================================================================
 */

export interface Migration {
  id: string;
  statements: string[];
}

export const MIGRATIONS: Migration[] = [
  {
    id: "001_create_leads",
    statements: [
      `CREATE TABLE IF NOT EXISTS leads (
        id          BIGSERIAL PRIMARY KEY,
        name        TEXT NOT NULL,
        phone       TEXT NOT NULL,
        email       TEXT,
        consent     BOOLEAN NOT NULL DEFAULT FALSE,
        source      TEXT,
        user_agent  TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`,
    ],
  },
  {
    id: "002_leads_ip_hash",
    statements: [
      "ALTER TABLE leads ADD COLUMN IF NOT EXISTS ip_hash TEXT",
      "CREATE INDEX IF NOT EXISTS leads_ip_hash_created_at_idx ON leads (ip_hash, created_at)",
    ],
  },
];
