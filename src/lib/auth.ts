/**
 * Helpers de HTTP Basic Auth para o painel /admin.
 * Compativeis com o Edge Runtime (middleware): sem node:crypto.
 */

/** Extrai usuario e senha de um header `Authorization: Basic ...`. */
export function parseBasicAuth(header: string | null): { user: string; pass: string } | null {
  if (!header?.startsWith("Basic ")) return null;
  let decoded: string;
  try {
    decoded = atob(header.slice(6));
  } catch {
    return null;
  }
  const index = decoded.indexOf(":");
  if (index < 0) return null;
  return { user: decoded.slice(0, index), pass: decoded.slice(index + 1) };
}

/**
 * Compara strings em tempo constante (nao para no primeiro caractere diferente),
 * para que o tempo de resposta nao revele quantos caracteres da senha acertaram.
 */
export function safeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}
