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
  pt: "Olá! Conheci a Box Living Studios pelo site e gostaria de saber mais sobre a compra de um studio.",
  es: "¡Hola! Conocí Box Living Studios por el sitio y quisiera saber más sobre la compra de un monoambiente.",
  en: "Hi! I found Box Living Studios on the website and would like to know more about buying a studio.",
};

/** Mensagem contextual para o CTA de um card de studio. */
export function studioWhatsAppMessage(studioName: string): L10n {
  return {
    pt: `Olá! Tenho interesse em comprar o "${studioName}" da Box Living Studios. Quais unidades estão livres?`,
    es: `¡Hola! Me interesa comprar el "${studioName}" de Box Living Studios. ¿Qué unidades están disponibles?`,
    en: `Hi! I'm interested in buying the "${studioName}" at Box Living Studios. Which units are free?`,
  };
}
