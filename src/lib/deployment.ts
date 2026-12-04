/**
 * Quem pode gravar no banco (migrations, /admin, leads).
 *
 * Grava so a producao da Vercel ou um banco local (Docker). Todo o resto e so leitura:
 * previas da Vercel (que podem usar o banco da producao), `npm run dev` ou `vercel dev`
 * apontados para o Neon, e qualquer ambiente sem VERCEL_ENV com banco remoto.
 */
type Env = NodeJS.ProcessEnv | Record<string, string | undefined>;

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

export function isLocalDatabaseHost(host: string): boolean {
  return LOCAL_HOSTS.has(host.toLowerCase());
}

/** Pode gravar num banco com estes hosts, neste ambiente? */
export function writesAllowed(env: Env, hosts: readonly string[]): boolean {
  if (env.VERCEL_ENV === "production") return true;
  return hosts.length > 0 && hosts.every(isLocalDatabaseHost);
}

/** Connection string do banco, pelos nomes que a Vercel e as integracoes usam. */
export function databaseUrl(env: Env = process.env): string | null {
  const direct = env.POSTGRES_URL || env.DATABASE_URL || env.POSTGRES_PRISMA_URL;
  if (direct) return direct;

  // Integracoes (ex.: Neon na Vercel) prefixam as variaveis com o nome do banco,
  // ex. "boxliving_POSTGRES_URL". Prefere a versao pooled.
  const keys = Object.keys(env);
  const pooled = keys.find((k) => /_POSTGRES_URL$/.test(k) && !/NON_POOLING|NO_SSL/.test(k));
  if (pooled && env[pooled]) return env[pooled] as string;

  const anyUrl = keys.find((k) => /_(POSTGRES_URL|DATABASE_URL)$/.test(k));
  return anyUrl ? (env[anyUrl] as string) ?? null : null;
}

function hostsOf(url: string | null): string[] {
  if (!url) return [];
  try {
    return [new URL(url).hostname];
  } catch {
    return [];
  }
}

/** Neste ambiente o site so le: nao roda migration, o /admin nao grava e os leads nao sao salvos. */
export function isReadOnlyDeployment(env: Env = process.env): boolean {
  return !writesAllowed(env, hostsOf(databaseUrl(env)));
}
