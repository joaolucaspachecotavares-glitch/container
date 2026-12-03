import { siteConfig } from "@/config/site";
import type { L10n } from "@/i18n/locales";

/**
 * Monta um link wa.me com mensagem pre-preenchida e contextual.
 * O numero vem sempre de siteConfig.contact.whatsapp (fonte unica de verdade).
 * Quem chama resolve a mensagem no idioma atual: buildWhatsAppUrl(t(defaultWhatsAppMessage)).
 */
export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Mensagem padrao para CTAs genericos (hero, header, CTA final). */
export const defaultWhatsAppMessage: L10n = {
  pt: "Olá! Conheci a Box Living Studios pelo site e gostaria de consultar disponibilidade e valores.",
  es: "¡Hola! Conocí Box Living Studios por el sitio y quisiera consultar disponibilidad y precios.",
  en: "Hi! I found Box Living Studios on the website and would like to check availability and prices.",
};

/** Mensagem contextual para o CTA de um card de studio. */
export function studioWhatsAppMessage(studioName: string): L10n {
  return {
    pt: `Olá! Tenho interesse no studio "${studioName}" da Box Living Studios. Poderia me passar disponibilidade e valores?`,
    es: `¡Hola! Me interesa el studio "${studioName}" de Box Living Studios. ¿Me podrías pasar disponibilidad y precios?`,
    en: `Hi! I'm interested in the "${studioName}" studio at Box Living Studios. Could you share its availability and prices?`,
  };
}
