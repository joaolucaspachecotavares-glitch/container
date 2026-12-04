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

/** Comando que pode rodar duas vezes sem erro nem duplicar dados. */
export function isIdempotent(statement: string): boolean {
  if (/IF NOT EXISTS/i.test(statement)) return true;
  return /^\s*INSERT\b/i.test(statement) && /ON CONFLICT[\s\S]*DO NOTHING/i.test(statement);
}

/** Unidades do condominio de Ingleses: [bloco, codigo, andar, posicao]. */
const INGLESES_UNITS = [
  ["frente", "101", 0, 0], ["frente", "102", 0, 1], ["frente", "103", 0, 2], ["frente", "104", 0, 3],
  ["frente", "201", 1, 0], ["frente", "202", 1, 1], ["frente", "203", 1, 2], ["frente", "204", 1, 3],
  ["lado", "105", 0, 0], ["lado", "106", 0, 1], ["lado", "107", 0, 2], ["lado", "108", 0, 3],
  ["lado", "205", 1, 0], ["lado", "206", 1, 1], ["lado", "207", 1, 2], ["lado", "208", 1, 3],
] as const;

const INGLESES_UNITS_VALUES = INGLESES_UNITS.map(
  ([block, code, floor, slot]) => `('${block}', '${code}', ${floor}, ${slot})`,
).join(",\n        ");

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
  {
    // Venda: condominio -> blocos -> unidades, com o estado de venda e o historico.
    // As regras de src/lib/sales/offer.ts se repetem nos CHECKs.
    id: "003_inventory",
    statements: [
      `CREATE TABLE IF NOT EXISTS condominiums (
        id           BIGSERIAL PRIMARY KEY,
        slug         TEXT NOT NULL UNIQUE,
        name         TEXT NOT NULL,
        street       TEXT,
        district     TEXT,
        city         TEXT,
        state        TEXT,
        postal_code  TEXT,
        created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
      )`,
      `CREATE TABLE IF NOT EXISTS blocks (
        id              BIGSERIAL PRIMARY KEY,
        condominium_id  BIGINT NOT NULL REFERENCES condominiums(id),
        slug            TEXT NOT NULL,
        name            TEXT NOT NULL,
        sort            INT NOT NULL DEFAULT 0,
        UNIQUE (condominium_id, slug)
      )`,
      `CREATE TABLE IF NOT EXISTS units (
        id               BIGSERIAL PRIMARY KEY,
        block_id         BIGINT NOT NULL REFERENCES blocks(id),
        code             TEXT NOT NULL,
        floor            SMALLINT NOT NULL,
        slot             SMALLINT NOT NULL,
        whole_price      INT NOT NULL,
        share_price      INT NOT NULL,
        shares_total     SMALLINT NOT NULL DEFAULT 4,
        admin_fee_month  INT NOT NULL,
        sold_whole       BOOLEAN NOT NULL DEFAULT FALSE,
        reserved_whole   BOOLEAN NOT NULL DEFAULT FALSE,
        shares_sold      SMALLINT NOT NULL DEFAULT 0,
        shares_reserved  SMALLINT NOT NULL DEFAULT 0,
        updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
        UNIQUE (block_id, code),
        CHECK (shares_total >= 1),
        CHECK (shares_sold >= 0 AND shares_reserved >= 0 AND shares_sold + shares_reserved <= shares_total),
        CHECK (NOT (sold_whole AND reserved_whole)),
        CHECK ((NOT sold_whole AND NOT reserved_whole) OR (shares_sold = 0 AND shares_reserved = 0))
      )`,
      `CREATE TABLE IF NOT EXISTS unit_status_history (
        id            BIGSERIAL PRIMARY KEY,
        unit_id       BIGINT NOT NULL REFERENCES units(id),
        before_state  JSONB NOT NULL,
        after_state   JSONB NOT NULL,
        changed_at    TIMESTAMPTZ NOT NULL DEFAULT now()
      )`,
      "CREATE INDEX IF NOT EXISTS unit_status_history_unit_idx ON unit_status_history (unit_id, changed_at)",
    ],
  },
  {
    // Carga inicial: condominio de Ingleses, 2 blocos, 16 unidades livres.
    id: "004_seed_ingleses",
    statements: [
      `INSERT INTO condominiums (slug, name, street, district, city, state, postal_code)
      VALUES ('ingleses', 'Box Living Ingleses', 'Servidão Maria Reis Silva, 49', 'Ingleses', 'Florianópolis', 'SC', '88058-091')
      ON CONFLICT (slug) DO NOTHING`,
      `INSERT INTO blocks (condominium_id, slug, name, sort)
      SELECT c.id, b.slug, b.name, b.sort
      FROM condominiums c,
        (VALUES ('frente', 'Bloco da frente', 0), ('lado', 'Bloco lateral', 1)) AS b (slug, name, sort)
      WHERE c.slug = 'ingleses'
      ON CONFLICT (condominium_id, slug) DO NOTHING`,
      `INSERT INTO units (block_id, code, floor, slot, whole_price, share_price, shares_total, admin_fee_month)
      SELECT bl.id, u.code, u.floor, u.slot, 120000, 40000, 4, 400
      FROM (VALUES
        ${INGLESES_UNITS_VALUES}
      ) AS u (block, code, floor, slot)
      JOIN blocks bl ON bl.slug = u.block
      JOIN condominiums c ON c.id = bl.condominium_id AND c.slug = 'ingleses'
      ON CONFLICT (block_id, code) DO NOTHING`,
    ],
  },
  {
    id: "005_leads_unit_option",
    statements: [
      // "option" e palavra do SQL: a coluna se chama sale_option.
      "ALTER TABLE leads ADD COLUMN IF NOT EXISTS unit_code TEXT",
      "ALTER TABLE leads ADD COLUMN IF NOT EXISTS sale_option TEXT",
    ],
  },
];
