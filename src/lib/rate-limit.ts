import { createHash } from "node:crypto";

/**
 * Limite de envios de lead por visitante. A contagem usa a propria tabela
 * `leads` (coluna ip_hash), sem servico externo. O IP nunca e gravado em
 * texto: so um hash SHA-256 com salt (LGPD).
 */
export const LEAD_RATE_LIMIT = { maxLeads: 5, windowMinutes: 10 } as const;

/** IP do visitante a partir dos headers da Vercel/proxy. */
export function clientIp(headers: Headers): string | null {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || null;
}

export function hashIp(ip: string, salt = process.env.RATE_LIMIT_SALT ?? "box-living"): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function isOverLeadLimit(recentCount: number): boolean {
  return recentCount >= LEAD_RATE_LIMIT.maxLeads;
}
