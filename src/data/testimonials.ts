import type { L10n } from "@/i18n/locales";

export interface Testimonial {
  quote: L10n;
  author: L10n;
  role: L10n;
}

/**
 * ============================================================================
 *  DEPOIMENTOS
 * ============================================================================
 *  NAO publique depoimentos ficticios como reais.
 *  Este array deve permanecer VAZIO ate haver depoimentos autorizados.
 *  A secao so aparece se siteConfig.features.showTestimonials === true
 *  E este array tiver ao menos um item.
 * ============================================================================
 */
export const testimonials: Testimonial[] = [];
