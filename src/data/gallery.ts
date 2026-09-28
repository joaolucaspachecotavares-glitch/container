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

export const GALLERY_CATEGORIES = {
  fachadas: "Fachadas",
  interiores: "Interiores",
  cozinha: "Cozinha",
  quarto: "Quarto",
  banheiro: "Banheiro",
  "areas-comuns": "Áreas comuns",
  processo: "Processo construtivo",
} as const;

export type GalleryCategory = keyof typeof GALLERY_CATEGORIES;

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  category: GalleryCategory;
  /** Proporcao usada no mosaico. Default "4/3". */
  aspect?: "4/3" | "3/4" | "1/1" | "16/10";
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/containers/fachada-01.webp",
    alt: "Fachada de studio Box Living com revestimento de madeira e esquadrias escuras.",
    caption: "Fachada principal com revestimento em madeira.",
    category: "fachadas",
    aspect: "4/3",
  },
  {
    src: "/images/containers/fachada-02.webp",
    alt: "Conjunto de studios Box Living em módulos empilhados com área verde ao redor.",
    caption: "Módulos empilhados e paisagismo integrado.",
    category: "fachadas",
    aspect: "4/3",
  },
  {
    src: "/images/containers/interior-01.webp",
    alt: "Sala de estar de studio Box Living com sofá, iluminação natural e marcenaria clara.",
    caption: "Estar integrado com muita luz natural.",
    category: "interiores",
    aspect: "16/10",
  },
  {
    src: "/images/containers/cozinha-01.webp",
    alt: "Cozinha compacta e equipada de studio Box Living com bancada e armários planejados.",
    caption: "Cozinha equipada e planejada.",
    category: "cozinha",
    aspect: "4/3",
  },
  {
    src: "/images/containers/quarto-01.webp",
    alt: "Área de dormir de studio Box Living com cama de casal e cabeceira em madeira.",
    caption: "Área de dormir aconchegante.",
    category: "quarto",
    aspect: "3/4",
  },
  {
    src: "/images/containers/banheiro-01.webp",
    alt: "Banheiro de studio Box Living com box amplo, revestimento neutro e boa ventilação.",
    caption: "Banheiro completo e bem aproveitado.",
    category: "banheiro",
    aspect: "3/4",
  },
  {
    src: "/images/containers/area-comum-01.webp",
    alt: "Área comum externa da Box Living com deck de madeira, bancos e vegetação.",
    caption: "Convívio ao ar livre com deck de madeira.",
    category: "areas-comuns",
    aspect: "16/10",
  },
  {
    src: "/images/containers/processo-01.webp",
    alt: "Etapa de obra de um studio Box Living: estrutura do container sendo preparada.",
    caption: "Preparo da estrutura durante a montagem modular.",
    category: "processo",
    aspect: "4/3",
  },
];
