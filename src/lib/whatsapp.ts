import { siteConfig } from "@/config/site";

/**
 * Monta um link wa.me com mensagem pre-preenchida e contextual.
 * O numero vem sempre de siteConfig.contact.whatsapp (fonte unica de verdade).
 */
export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Mensagem padrao para CTAs genericos (hero, header, CTA final). */
export const defaultWhatsAppMessage =
  "Ola! Conheci a Box Living Studios pelo site e gostaria de consultar disponibilidade e valores.";

/** Mensagem contextual para o CTA de um card de studio. */
export function studioWhatsAppMessage(studioName: string): string {
  return `Ola! Tenho interesse no studio "${studioName}" da Box Living Studios. Poderia me passar disponibilidade e valores?`;
}
