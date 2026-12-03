/**
 * ============================================================================
 *  GALERIA DE FOTOS REAIS
 * ============================================================================
 *  Para trocar uma foto: substitua o arquivo em /public/images/containers/
 *  mantendo o mesmo nome, ou edite `src` abaixo.
 *  Edite tambem `alt` (obrigatorio, descritivo) e `caption` (opcional).
 *  `category` deve ser uma das chaves de GALLERY_CATEGORIES.
 *
 *  Proporcao recomendada das fotos de galeria: 4:3 (ex.: 1600x1200).
 *  Enquanto o arquivo real nao existir, um placeholder elegante e exibido.
 * ============================================================================
 */

import type { L10n } from "@/i18n/locales";

export const GALLERY_CATEGORIES = {
  fachadas: { pt: "Fachadas", es: "Fachadas", en: "Facades" },
  interiores: { pt: "Interiores", es: "Interiores", en: "Interiors" },
  cozinha: { pt: "Cozinha", es: "Cocina", en: "Kitchen" },
  quarto: { pt: "Quarto", es: "Dormitorio", en: "Bedroom" },
  banheiro: { pt: "Banheiro", es: "Baño", en: "Bathroom" },
  "areas-comuns": { pt: "Áreas comuns", es: "Áreas comunes", en: "Common areas" },
  processo: {
    pt: "Processo construtivo",
    es: "Proceso constructivo",
    en: "Construction process",
  },
} as const satisfies Record<string, L10n>;

export type GalleryCategory = keyof typeof GALLERY_CATEGORIES;

export interface GalleryImage {
  src: string;
  alt: L10n;
  caption?: L10n;
  category: GalleryCategory;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/containers/fachada-01.webp",
    alt: {
      pt: "Fachada de studio Box Living com revestimento de madeira e esquadrias escuras.",
      es: "Fachada de studio Box Living con revestimiento de madera y marcos oscuros en las aberturas.",
      en: "Box Living studio facade with wood cladding and dark window frames.",
    },
    caption: {
      pt: "Fachada principal com revestimento em madeira.",
      es: "Fachada principal con revestimiento de madera.",
      en: "Main facade with wood cladding.",
    },
    category: "fachadas",
  },
  {
    src: "/images/containers/fachada-02.webp",
    alt: {
      pt: "Conjunto de studios Box Living em módulos empilhados com área verde ao redor.",
      es: "Conjunto de studios Box Living en módulos apilados, rodeados de área verde.",
      en: "Box Living studios set in stacked modules surrounded by greenery.",
    },
    caption: {
      pt: "Módulos empilhados e paisagismo integrado.",
      es: "Módulos apilados y paisajismo integrado.",
      en: "Stacked modules and integrated landscaping.",
    },
    category: "fachadas",
  },
  {
    src: "/images/containers/interior-01.webp",
    alt: {
      pt: "Sala de estar de studio Box Living com sofá, iluminação natural e marcenaria clara.",
      es: "Sala de estar de studio Box Living con sofá, luz natural y carpintería clara.",
      en: "Box Living studio living room with a sofa, natural light and light-toned woodwork.",
    },
    caption: {
      pt: "Estar integrado com muita luz natural.",
      es: "Sala integrada con mucha luz natural.",
      en: "Open living area with plenty of natural light.",
    },
    category: "interiores",
  },
  {
    src: "/images/containers/cozinha-01.webp",
    alt: {
      pt: "Cozinha compacta e equipada de studio Box Living com bancada e armários planejados.",
      es: "Cocina compacta y equipada de studio Box Living con encimera y armarios planificados.",
      en: "Compact, fully equipped Box Living studio kitchen with countertop and built-in cabinets.",
    },
    caption: {
      pt: "Cozinha equipada e planejada.",
      es: "Cocina equipada y planificada.",
      en: "Equipped, well-planned kitchen.",
    },
    category: "cozinha",
  },
  {
    src: "/images/containers/quarto-01.webp",
    alt: {
      pt: "Área de dormir de studio Box Living com cama de casal e cabeceira em madeira.",
      es: "Zona de dormir de studio Box Living con cama de matrimonio y cabecero de madera.",
      en: "Box Living studio sleeping area with a double bed and wooden headboard.",
    },
    caption: {
      pt: "Área de dormir aconchegante.",
      es: "Zona de dormir acogedora.",
      en: "Cozy sleeping area.",
    },
    category: "quarto",
  },
  {
    src: "/images/containers/banheiro-01.webp",
    alt: {
      pt: "Banheiro de studio Box Living com box amplo, revestimento neutro e boa ventilação.",
      es: "Baño de studio Box Living con mampara de ducha amplia, revestimiento neutro y buena ventilación.",
      en: "Box Living studio bathroom with a spacious shower area, neutral tiles and good ventilation.",
    },
    caption: {
      pt: "Banheiro completo e bem aproveitado.",
      es: "Baño completo y bien aprovechado.",
      en: "Full bathroom, well used.",
    },
    category: "banheiro",
  },
  {
    src: "/images/containers/area-comum-01.webp",
    alt: {
      pt: "Área comum externa da Box Living com deck de madeira, bancos e vegetação.",
      es: "Área común exterior de Box Living con deck de madera, bancos y vegetación.",
      en: "Box Living outdoor common area with a wooden deck, benches and plants.",
    },
    caption: {
      pt: "Convívio ao ar livre com deck de madeira.",
      es: "Convivencia al aire libre con deck de madera.",
      en: "Outdoor gathering with a wooden deck.",
    },
    category: "areas-comuns",
  },
  {
    src: "/images/containers/processo-01.webp",
    alt: {
      pt: "Etapa de obra de um studio Box Living: estrutura do container sendo preparada.",
      es: "Etapa de obra de un studio Box Living: estructura del contenedor en preparación.",
      en: "Construction stage of a Box Living studio: container structure being prepared.",
    },
    caption: {
      pt: "Preparo da estrutura durante a montagem modular.",
      es: "Preparación de la estructura durante el montaje modular.",
      en: "Preparing the structure during modular assembly.",
    },
    category: "processo",
  },
];
