/**
 * Previas da Vercel (deploys de branches) podem estar ligadas ao mesmo banco da
 * producao. Nelas o site so le: nao roda migration, o /admin nao grava e os
 * leads nao sao salvos.
 */
export function isReadOnlyDeployment(env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_ENV === "preview";
}
