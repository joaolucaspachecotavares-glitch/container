/**
 * ============================================================================
 *  STUDIOS DISPONIVEIS
 * ============================================================================
 *  O tipo de studio vendido. Cada studio gera a pagina /studios/<id>.
 *  - Precos de venda e taxa vem de `SALE_PRICES` (src/data/inventory.ts); o estado
 *    de cada unidade vem do banco (/admin).
 *  - Imagens apontam para /public/images/studios/. Se o arquivo nao existir,
 *    o site mostra um placeholder elegante com o nome esperado (nada quebra).
 * ============================================================================
 */

import type { L10n } from "@/i18n/locales";
import { formatBRL } from "@/lib/sales/present";
import { SALE_PRICES } from "./inventory";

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

/** O que a compra inclui e o custo mensal (spec, secao 2). */
const SALE_SPEC_GROUPS: StudioSpecGroup[] = [
  {
    title: { pt: "Na compra", es: "En la compra", en: "With the purchase" },
    items: [
      {
        pt: "Studio mobiliado e equipado com os itens desta ficha",
        es: "Monoambiente amueblado y equipado con los artículos de esta ficha",
        en: "Studio furnished and equipped with the items on this sheet",
      },
      {
        pt: "Direito de uso do container; não inclui fração do terreno",
        es: "Derecho de uso del contenedor; no incluye fracción del terreno",
        en: "Right of use of the container; no share of the land is included",
      },
      {
        pt: "Contrato particular de compra e venda com cessão de uso",
        es: "Contrato privado de compraventa con cesión de uso",
        en: "Private purchase and sale agreement with assignment of use",
      },
    ],
  },
  {
    title: { pt: "Por mês", es: "Por mes", en: "Per month" },
    items: [
      {
        pt: `Taxa de administração: ${formatBRL(SALE_PRICES.adminFeeMonth, "pt")} por container, dividida entre os cotistas`,
        es: `Tasa de administración: ${formatBRL(SALE_PRICES.adminFeeMonth, "es")} por contenedor, dividida entre los copropietarios`,
        en: `Management fee: ${formatBRL(SALE_PRICES.adminFeeMonth, "en")} per container, split between the co-owners`,
      },
      {
        pt: "Demais custos, se houver, detalhados no contrato",
        es: "Otros costos, si los hay, detallados en el contrato",
        en: "Any other costs are set out in the contract",
      },
    ],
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
    capacity: { pt: "Até 2 pessoas", es: "Hasta 2 personas", en: "Up to 2 people" },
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
    image: "/images/studios/studio-duo.webp",
    imageAlt: {
      pt: "Interior do Studio 20 m² da Box Living com cama de casal, cozinha integrada, banheiro e marcenaria em madeira.",
      es: "Interior del Studio 20 m² de Box Living con cama de matrimonio, cocina integrada, baño y carpintería de madera.",
      en: "Interior of the Box Living 20 m² Studio with a double bed, open kitchen, bathroom and wood carpentry.",
    },

    description: [
      {
        pt: "O Studio 20 m² é um container adaptado e pronto para usar: cama de casal, roupeiro, cozinha com indução e airfryer, banheiro com box de vidro e ar-condicionado. Ele é vendido mobiliado e equipado, com os itens da ficha técnica.",
        es: "El Studio 20 m² es un contenedor adaptado y listo para usar: cama de matrimonio, ropero, cocina con inducción y airfryer, baño con mampara de vidrio y aire acondicionado. Se vende amueblado y equipado, con los artículos de la ficha técnica.",
        en: "The 20 m² Studio is an adapted container, ready to use: double bed, wardrobe, induction kitchen with air fryer, bathroom with a glass shower and air conditioning. It is sold furnished and equipped, with the items on the specification sheet.",
      },
      {
        pt: `Você pode comprar a unidade inteira, por ${formatBRL(SALE_PRICES.whole, "pt")} em até 3x, ou uma cota de ${formatBRL(SALE_PRICES.share, "pt")} à vista, com até ${SALE_PRICES.sharesTotal} cotistas por unidade. Quem compra a unidade inteira usa o studio 4 meses por ano; cada cotista, 1 mês por ano. As regras de uso e o agendamento ficam no contrato.`,
        es: `Se puede comprar la unidad entera, por ${formatBRL(SALE_PRICES.whole, "es")} hasta en 3 pagos, o una fracción de ${formatBRL(SALE_PRICES.share, "es")} al contado, con hasta ${SALE_PRICES.sharesTotal} copropietarios por unidad. Quien compra la unidad entera usa el monoambiente 4 meses al año; cada copropietario, 1 mes al año. Las reglas de uso y la reserva de fechas quedan en el contrato.`,
        en: `You can buy the whole unit, for ${formatBRL(SALE_PRICES.whole, "en")} in up to 3 instalments, or a ${formatBRL(SALE_PRICES.share, "en")} share paid in full, with up to ${SALE_PRICES.sharesTotal} co-owners per unit. A whole-unit owner uses the studio 4 months a year; each co-owner, 1 month a year. Usage rules and scheduling are set out in the contract.`,
      },
    ],
    gallery: [
      {
        src: "/images/studios/studio-duo.webp",
        alt: {
          pt: "Visão geral do Studio 20 m² com cama, cozinha integrada e marcenaria em madeira.",
          es: "Vista general del Studio 20 m² con cama, cocina integrada y carpintería de madera.",
          en: "Overview of the 20 m² Studio with bed, open kitchen and wood carpentry.",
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
          pt: "Área de dormir do Studio 20 m² com cama de casal, TV, luminária de cabeceira e porta de vidro para a varanda com vista para o jardim.",
          es: "Zona de dormir del Studio 20 m² con cama de matrimonio, TV, lámpara de cabecera y puerta de vidrio a la terraza con vista al jardín.",
          en: "Sleeping area of the 20 m² Studio with a double bed, TV, bedside lamp and glass door to the balcony overlooking the garden.",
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
          pt: "Vista do Studio 20 m² a partir da cama: bancada de refeições, cozinha compacta, banheiro com box de vidro, roupeiro e porta de entrada.",
          es: "Vista del Studio 20 m² desde la cama: barra para comer, cocina compacta, baño con mampara de vidrio, ropero y puerta de entrada.",
          en: "View of the 20 m² Studio from the bed: dining counter, compact kitchen, bathroom with glass shower enclosure, wardrobe and front door.",
        },
        caption: {
          pt: "Visão do studio de ponta a ponta.",
          es: "Vista completa del studio, de punta a punta.",
          en: "The full studio, end to end.",
        },
      },
    ],
    specs: [
      ...SHARED_SPEC_GROUPS,
      ...SALE_SPEC_GROUPS,
    ],
    floorPlan: {
      src: "/images/studios/planta-studio.webp",
      alt: {
        pt: "Planta baixa do Studio 20 m²: entrada com bancada de refeições, cozinha, banheiro, cama de casal e deck externo.",
        es: "Plano del Studio 20 m²: entrada con barra para comer, cocina, baño, cama de matrimonio y deck exterior.",
        en: "Floor plan of the 20 m² Studio: entrance with dining counter, kitchen, bathroom, double bed and outdoor deck.",
      },
    },
  },

];

export function getStudio(id: string): Studio | undefined {
  return studios.find((studio) => studio.id === id);
}
