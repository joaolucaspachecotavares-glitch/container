/**
 * ============================================================================
 *  STUDIOS DISPONIVEIS
 * ============================================================================
 *  Para adicionar/editar unidades, altere apenas este array.
 *  Cada studio gera automaticamente a pagina /studios/<id>.
 *  - `area`, `capacity`, `price` e `status` sao editaveis livremente.
 *  - Deixe `price` como null para exibir "Consulte valores".
 *  - Imagens apontam para /public/images/studios/. Se o arquivo nao existir,
 *    o site mostra um placeholder elegante com o nome esperado (nada quebra).
 *  - Textos marcados com // REVISAR sao rascunhos e precisam ser confirmados.
 * ============================================================================
 */

import type { L10n, Locale } from "@/i18n/locales";

export type StudioStatus = "disponivel" | "ultimas-unidades" | "indisponivel";

export interface StudioPhoto {
  src: string;
  alt: L10n;
  caption?: L10n;
}

export interface StudioSpecGroup {
  title: L10n;
  items: L10n[];
}

export interface Studio {
  /** Slug estavel: usado como key e na URL /studios/<id>. */
  id: string;
  name: L10n;
  /** Ex.: "18 m2" ou "A confirmar". Texto livre. */
  area: L10n;
  /** Ex.: "1 a 2 pessoas". Texto livre. */
  capacity: L10n;
  /** Itens inclusos exibidos no card da home. */
  includes: L10n[];
  status: StudioStatus;
  /** Valor mensal em reais. null => "Consulte valores". */
  price: number | null;
  /** Condominio mensal em reais, cobrado a parte. null => nao exibe. */
  condoFee: number | null;
  /** Caminho da foto de capa. */
  image: string;
  /** alt descritivo da foto de capa. */
  imageAlt: L10n;

  /* ---- Pagina do studio (/studios/<id>) ---- */

  /** Paragrafos da descricao completa. */
  description: L10n[];
  /** Fotos da galeria do studio. */
  gallery: StudioPhoto[];
  /** Ficha tecnica agrupada. */
  specs: StudioSpecGroup[];
  /** Planta baixa com medidas. */
  floorPlan: StudioPhoto;
}

export const STUDIO_STATUS_LABEL: Record<StudioStatus, L10n> = {
  disponivel: { pt: "Disponível", es: "Disponible", en: "Available" },
  "ultimas-unidades": { pt: "Últimas unidades", es: "Últimas unidades", en: "Last units" },
  indisponivel: { pt: "Indisponível", es: "No disponible", en: "Unavailable" },
};

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const CONSULT_PRICE: L10n = {
  pt: "Consulte valores",
  es: "Precio bajo consulta",
  en: "Price on request",
};

/** Ex.: "R$ 1.500", ou o texto "Consulte valores" quando o preco e nulo. */
export function formatStudioPrice(price: number | null, locale: Locale = "pt"): string {
  return price === null ? CONSULT_PRICE[locale] : priceFormatter.format(price);
}

/** Condominio mensal, cobrado a parte do aluguel. */
const CONDO_FEE = 200;

/** Contas incluidas no valor do aluguel (vale para todos os studios). */
export const RENT_INCLUDES: readonly L10n[] = [
  { pt: "Água", es: "Agua", en: "Water" },
  { pt: "Luz", es: "Luz", en: "Electricity" },
  { pt: "Internet", es: "Internet", en: "Internet" },
];

const RENT_INCLUDES_AND: L10n = { pt: "e", es: "e", en: "and" };
const RENT_INCLUDES_STATE: L10n = { pt: "inclusas", es: "incluidos", en: "included" };

/** Ex.: "Água, luz e internet inclusas". */
export function formatRentIncludes(locale: Locale = "pt"): string {
  const items = RENT_INCLUDES.map((item, index) =>
    index === 0 ? item[locale] : item[locale].toLowerCase(),
  );
  const last = items.pop();
  return `${items.join(", ")} ${RENT_INCLUDES_AND[locale]} ${last} ${RENT_INCLUDES_STATE[locale]}`;
}

const CONDO_ITEM: L10n = {
  pt: `Condomínio: ${formatStudioPrice(CONDO_FEE, "pt")} por mês`,
  es: `Condominio: ${formatStudioPrice(CONDO_FEE, "es")} al mes`,
  en: `Condo fee: ${formatStudioPrice(CONDO_FEE, "en")} per month`,
};

/** Grupos da ficha tecnica sobre o que esta (ou nao) no valor do aluguel. */
const RENT_SPEC_GROUPS: StudioSpecGroup[] = [
  {
    title: {
      pt: "Incluso no aluguel",
      es: "Incluido en el alquiler",
      en: "Included in the rent",
    },
    items: [
      {
        pt: "Studio mobiliado com os itens listados",
        es: "Studio amueblado con los artículos listados",
        en: "Furnished studio with the listed items",
      },
      ...RENT_INCLUDES,
    ],
  },
  {
    title: {
      pt: "Cobrado à parte",
      es: "Se cobra por separado",
      en: "Charged separately",
    },
    items: [CONDO_ITEM],
  },
];

/** Mobilia, cozinha, banheiro e estrutura sao iguais em todos os studios. */
const SHARED_SPEC_GROUPS: StudioSpecGroup[] = [
  {
    title: { pt: "Mobiliário", es: "Mobiliario", en: "Furniture" },
    items: [
      { pt: "Cama de casal", es: "Cama de matrimonio", en: "Double bed" },
      { pt: "Roupeiro", es: "Ropero", en: "Wardrobe" },
      { pt: "Bancada de refeições", es: "Barra para comer", en: "Dining counter" },
    ],
  },
  {
    title: { pt: "Cozinha", es: "Cocina", en: "Kitchen" },
    items: [
      {
        pt: "Fogão de indução de duas bocas",
        es: "Placa de inducción de dos quemadores",
        en: "Two-burner induction cooktop",
      },
      { pt: "Coifa", es: "Campana extractora", en: "Range hood" },
      { pt: "Geladeira", es: "Refrigerador", en: "Fridge" },
      { pt: "Micro-ondas", es: "Microondas", en: "Microwave" },
      { pt: "Airfryer", es: "Airfryer", en: "Air fryer" },
      {
        pt: "Talheres, pratos e utensílios",
        es: "Cubiertos, platos y utensilios",
        en: "Cutlery, plates and utensils",
      },
      { pt: "Pia com bancada", es: "Fregadero con encimera", en: "Sink with countertop" },
      { pt: "Armários planejados", es: "Armarios planificados", en: "Built-in cabinets" },
    ],
  },
  {
    title: { pt: "Banheiro", es: "Baño", en: "Bathroom" },
    items: [
      {
        pt: "Chuveiro com aquecimento",
        es: "Ducha con calentador",
        en: "Heated shower",
      },
      { pt: "Box de vidro", es: "Mampara de vidrio", en: "Glass shower enclosure" },
      {
        pt: "Lavatório com gabinete",
        es: "Lavabo con mueble",
        en: "Washbasin with cabinet",
      },
      {
        pt: "Ventilação natural com janela dentro do box",
        es: "Ventilación natural con ventana dentro de la ducha",
        en: "Natural ventilation with a window inside the shower",
      },
    ],
  },
  {
    title: {
      pt: "Estrutura e conforto",
      es: "Estructura y confort",
      en: "Structure and comfort",
    },
    items: [
      {
        pt: "Container adaptado com construção modular",
        es: "Contenedor adaptado con construcción modular",
        en: "Adapted container with modular construction",
      },
      {
        pt: "Tratamento térmico e acústico nos fechamentos",
        es: "Tratamiento térmico y acústico en los cerramientos",
        en: "Thermal and acoustic treatment in the enclosures",
      },
      { pt: "Ar-condicionado", es: "Aire acondicionado", en: "Air conditioning" },
      { pt: "Ventilação cruzada", es: "Ventilación cruzada", en: "Cross ventilation" },
      {
        pt: "Acesso à área externa compartilhada",
        es: "Acceso al área exterior compartida",
        en: "Access to the shared outdoor area",
      },
    ],
  },
];

/** Todos os studios tem a mesma metragem: 20 m2 (confirmado). */
const STUDIO_AREA: L10n = { pt: "20 m²", es: "20 m²", en: "20 m²" };

export const studios: Studio[] = [
  {
    id: "studio-20m2",
    name: { pt: "Studio 20 m²", es: "Studio 20 m²", en: "20 m² Studio" },
    area: STUDIO_AREA,
    capacity: { pt: "1 pessoa", es: "1 persona", en: "1 person" },
    includes: [
      {
        pt: "Cama de casal e roupeiro",
        es: "Cama de matrimonio y ropero",
        en: "Double bed and wardrobe",
      },
      {
        pt: "Cozinha completa com indução e airfryer",
        es: "Cocina completa con inducción y airfryer",
        en: "Full kitchen with induction and air fryer",
      },
      {
        pt: "Banheiro completo com aquecimento",
        es: "Baño completo con calentador",
        en: "Full bathroom with heated shower",
      },
      {
        pt: "Ar-condicionado e ventilação cruzada",
        es: "Aire acondicionado y ventilación cruzada",
        en: "Air conditioning and cross ventilation",
      },
    ],
    status: "disponivel",
    price: 1500,
    condoFee: CONDO_FEE,
    image: "/images/studios/studio-duo.webp",
    imageAlt: {
      pt: "Interior de studio compacto da Box Living com cama, cozinha integrada, banheiro e marcenaria em madeira.",
      es: "Interior de studio compacto de Box Living con cama, cocina integrada, baño y carpintería de madera.",
      en: "Interior of a Box Living compact studio with a bed, open kitchen, bathroom and wood carpentry.",
    },

    // REVISAR: textos de rascunho.
    description: [
      {
        pt: "O Studio Compacto foi pensado para quem quer morar sozinho com praticidade: cada metro tem uma função, da cama ao roupeiro, da cozinha ao banheiro. Você chega com a mala e já encontra tudo pronto para a rotina.",
        es: "El Studio Compacto está pensado para quien quiere vivir solo con practicidad: cada metro tiene una función, desde la cama hasta el ropero, desde la cocina hasta el baño. Llegas con la maleta y ya encuentras todo listo para tu rutina.",
        en: "The Compact Studio is designed for anyone who wants to live alone with practicality: every square meter has a purpose, from the bed to the wardrobe, from the kitchen to the bathroom. Bring your suitcase and find everything ready for your routine.",
      },
      {
        pt: "Ideal para estudantes, profissionais em início de carreira ou quem passa boa parte do dia fora e quer um lugar confortável, organizado e fácil de manter para voltar.",
        es: "Ideal para estudiantes, profesionales al inicio de su carrera o quienes pasan buena parte del día fuera y quieren un lugar cómodo, organizado y fácil de mantener al que volver.",
        en: "Ideal for students, early-career professionals or anyone who spends much of the day out and wants a comfortable, organized and easy-to-maintain place to come back to.",
      },
    ],
    gallery: [
      {
        src: "/images/studios/studio-duo.webp",
        alt: {
          pt: "Visão geral do Studio Compacto com cama, cozinha integrada e marcenaria em madeira.",
          es: "Vista general del Studio Compacto con cama, cocina integrada y carpintería de madera.",
          en: "Overview of the Compact Studio with bed, open kitchen and wood carpentry.",
        },
        caption: {
          pt: "Visão geral do studio.",
          es: "Vista general del studio.",
          en: "Studio overview.",
        },
      },
      {
        src: "/images/studios/studio-compacto/foto-02.webp",
        alt: {
          pt: "Área de dormir do Studio Compacto com cama de casal, TV, luminária de cabeceira e porta de vidro para a varanda com vista para o jardim.",
          es: "Zona de dormir del Studio Compacto con cama de matrimonio, TV, lámpara de cabecera y puerta de vidrio a la terraza con vista al jardín.",
          en: "Sleeping area of the Compact Studio with a double bed, TV, bedside lamp and glass door to the balcony overlooking the garden.",
        },
        caption: {
          pt: "Área de dormir com acesso à varanda.",
          es: "Zona de dormir con acceso a la terraza.",
          en: "Sleeping area with access to the balcony.",
        },
      },
      {
        src: "/images/studios/studio-compacto/foto-03.webp",
        alt: {
          pt: "Vista do Studio Compacto a partir da cama: bancada de refeições, cozinha compacta, banheiro com box de vidro, roupeiro e porta de entrada.",
          es: "Vista del Studio Compacto desde la cama: barra para comer, cocina compacta, baño con mampara de vidrio, ropero y puerta de entrada.",
          en: "View of the Compact Studio from the bed: dining counter, compact kitchen, bathroom with glass shower enclosure, wardrobe and front door.",
        },
        caption: {
          pt: "Visão do studio de ponta a ponta.",
          es: "Vista completa del studio, de punta a punta.",
          en: "The full studio, end to end.",
        },
      },
    ],
    specs: [
      // REVISAR: confirmar cada item com a equipe.
      ...SHARED_SPEC_GROUPS,
      ...RENT_SPEC_GROUPS,
    ],
    floorPlan: {
      src: "/images/studios/planta-studio.webp",
      alt: {
        pt: "Planta baixa do Studio Compacto: entrada com bancada de refeições, cozinha, banheiro, cama de casal e deck externo.",
        es: "Planta baja del Studio Compacto: entrada con barra para comer, cocina, baño, cama de matrimonio y deck exterior.",
        en: "Floor plan of the Compact Studio: entrance with dining counter, kitchen, bathroom, double bed and outdoor deck.",
      },
    },
  },

];

export function getStudio(id: string): Studio | undefined {
  return studios.find((studio) => studio.id === id);
}
