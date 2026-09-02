export interface Testimonial {
  quote: string;
  author: string;
  role: string;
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
