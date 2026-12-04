import postgres from "postgres";
import { databaseUrl, writesAllowed } from "./deployment";
import { log } from "./log";
import { MIGRATIONS } from "./migrations";

/**
 * ============================================================================
 *  BANCO DE DADOS (leads capturados no modal de entrada)
 * ============================================================================
 *  Usa Postgres via a variavel de ambiente POSTGRES_URL (ou DATABASE_URL).
 *  Recomendado: Vercel -> Storage -> Create Database -> Neon/Postgres.
 *  A integracao injeta POSTGRES_URL automaticamente no projeto.
 *
 *  Use SEMPRE a connection string "pooled" (host com "-pooler") em ambiente
 *  serverless.
 * ============================================================================
 */

export type Sql = ReturnType<typeof postgres>;

let client: Sql | null = null;

/** Retorna o cliente Postgres (singleton) ou null se nao houver banco configurado. */
export function getDb(): Sql | null {
  const url = databaseUrl();
  if (!url) return null;

  if (!client) {
    const isLocal = /@(localhost|127\.0\.0\.1)/.test(url);
    client = postgres(url, {
      ssl: isLocal ? false : "require",
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
    });
  }
  return client;
}

let schemaReady: Promise<void> | null = null;

/** Pode gravar neste banco? Decide pelo host da conexao em uso (ver deployment.ts). */
export function canWrite(sql: Sql): boolean {
  return writesAllowed(process.env, sql.options.host);
}

/**
 * Aplica as migrations pendentes (uma vez por processo; tenta de novo se falhar).
 * Fora da producao, num banco remoto, nao faz nada: ele pode ser o da producao.
 */
export function ensureSchema(sql: Sql): Promise<void> {
  if (!canWrite(sql)) return Promise.resolve();
  if (!schemaReady) {
    schemaReady = runMigrations(sql).catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}

/** So para testes: esquece que as migrations ja rodaram neste processo. */
export function resetSchemaCache(): void {
  schemaReady = null;
}

async function runMigrations(sql: Sql): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id          TEXT PRIMARY KEY,
      applied_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  const rows = await sql<{ id: string }[]>`SELECT id FROM schema_migrations`;
  const applied = new Set(rows.map((row) => row.id));

  for (const migration of MIGRATIONS) {
    if (applied.has(migration.id)) continue;
    for (const statement of migration.statements) {
      await sql.unsafe(statement);
    }
    await sql`INSERT INTO schema_migrations (id) VALUES (${migration.id}) ON CONFLICT (id) DO NOTHING`;
    log.info("db.migration_applied", { id: migration.id });
  }
}

export async function insertLead(
  sql: Sql,
  lead: {
    name: string;
    phone: string;
    email: string | null;
    consent: boolean;
    source: string;
    userAgent: string;
    ipHash: string | null;
    unitCode?: string | null;
    saleOption?: string | null;
  },
): Promise<void> {
  if (!canWrite(sql)) throw new Error("Banco remoto fora da producao: so leitura.");
  await ensureSchema(sql);
  await sql`
    INSERT INTO leads (name, phone, email, consent, source, user_agent, ip_hash, unit_code, sale_option)
    VALUES (${lead.name}, ${lead.phone}, ${lead.email}, ${lead.consent}, ${lead.source}, ${lead.userAgent}, ${lead.ipHash}, ${lead.unitCode ?? null}, ${lead.saleOption ?? null})
  `;
}

/** Quantos leads o mesmo visitante (ip_hash) enviou nos ultimos `minutes` minutos. */
export async function countRecentLeads(sql: Sql, ipHash: string, minutes: number): Promise<number> {
  await ensureSchema(sql);
  const [row] = await sql<{ count: number }[]>`
    SELECT count(*)::int AS count
    FROM leads
    WHERE ip_hash = ${ipHash}
      AND created_at > now() - make_interval(mins => ${minutes})
  `;
  return row?.count ?? 0;
}

/**
 * Leads mais recentes primeiro. Sem `limit`, retorna todos.
 * `*` e nao a lista de colunas: numa previa (so leitura) o banco ainda nao tem as
 * colunas das migrations novas, e a lista quebraria a aba Leads e o CSV.
 */
export async function listLeads(sql: Sql, limit?: number): Promise<LeadRow[]> {
  await ensureSchema(sql);
  const rows = await sql<LeadRow[]>`
    SELECT *
    FROM leads
    ORDER BY created_at DESC
    ${limit ? sql`LIMIT ${limit}` : sql``}
  `;
  return Array.from(rows);
}

export interface LeadRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  consent: boolean;
  source: string | null;
  user_agent: string | null;
  /** Ausente num banco que ainda nao rodou a migration 005. */
  unit_code?: string | null;
  sale_option?: string | null;
  created_at: string;
}
