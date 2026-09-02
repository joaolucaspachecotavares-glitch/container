import postgres from "postgres";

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

type Sql = ReturnType<typeof postgres>;

let client: Sql | null = null;

function connectionString(): string | null {
  // Nomes padrao.
  const direct =
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL;
  if (direct) return direct;

  // Fallback: integracoes (ex.: Neon na Vercel) prefixam as variaveis com o
  // nome do banco, ex. "boxliving_POSTGRES_URL". Pega a versao pooled.
  const keys = Object.keys(process.env);
  const pooled = keys.find(
    (k) => /_POSTGRES_URL$/.test(k) && !/NON_POOLING|NO_SSL/.test(k),
  );
  if (pooled && process.env[pooled]) return process.env[pooled] as string;

  const anyUrl = keys.find((k) => /_(POSTGRES_URL|DATABASE_URL)$/.test(k));
  return anyUrl ? (process.env[anyUrl] as string) ?? null : null;
}

/** true quando ha um banco configurado. */
export function isDbConfigured(): boolean {
  return connectionString() !== null;
}

/**
 * Retorna o cliente Postgres (singleton) ou null se nao houver banco configurado.
 * Chame isDbConfigured() antes se precisar diferenciar os casos.
 */
export function getDb(): Sql | null {
  const url = connectionString();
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

let tableReady: Promise<void> | null = null;

/** Cria a tabela `leads` se ainda nao existir (idempotente, roda uma vez por processo). */
export function ensureLeadsTable(sql: Sql): Promise<void> {
  if (!tableReady) {
    tableReady = sql`
      CREATE TABLE IF NOT EXISTS leads (
        id          BIGSERIAL PRIMARY KEY,
        name        TEXT NOT NULL,
        phone       TEXT NOT NULL,
        email       TEXT,
        consent     BOOLEAN NOT NULL DEFAULT FALSE,
        source      TEXT,
        user_agent  TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `.then(() => undefined);
  }
  return tableReady;
}

export interface LeadRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  consent: boolean;
  source: string | null;
  user_agent: string | null;
  created_at: string;
}
