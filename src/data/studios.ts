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

export type StudioStatus = "disponivel" | "ultimas-unidades" | "indisponivel";

export interface StudioPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface StudioSpecGroup {
  title: string;
  items: string[];
}

export interface Studio {
  /** Slug estavel: usado como key e na URL /studios/<id>. */
  id: string;
  name: string;
  /** Ex.: "18 m2" ou "A confirmar". Texto livre. */
  area: string;
  /** Ex.: "1 a 2 pessoas". Texto livre. */
  capacity: string;
  /** Itens inclusos exibidos no card da home. */
  includes: string[];
  status: StudioStatus;
  /** Valor mensal em reais. null => "Consulte valores". */
  price: number | null;
  /** Condominio mensal em reais, cobrado a parte. null => nao exibe. */
  condoFee: number | null;
  /** Caminho da foto de capa. */
  image: string;
  /** alt descritivo da foto de capa. */
  imageAlt: string;

  /* ---- Pagina do studio (/studios/<id>) ---- */

  /** Paragrafos da descricao completa. */
  description: string[];
  /** Fotos da galeria do studio. */
  gallery: StudioPhoto[];
  /** Ficha tecnica agrupada. */
  specs: StudioSpecGroup[];
  /** Planta baixa com medidas. */
  floorPlan: StudioPhoto;
}

export const STUDIO_STATUS_LABEL: Record<StudioStatus, string> = {
  disponivel: "Disponível",
  "ultimas-unidades": "Últimas unidades",
  indisponivel: "Indisponível",
};

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export function formatStudioPrice(price: number | null): string {
  return price === null ? "Consulte valores" : priceFormatter.format(price);
}

/** Condominio mensal, cobrado a parte do aluguel. */
const CONDO_FEE = 200;

/** Contas incluidas no valor do aluguel (vale para todos os studios). */
export const RENT_INCLUDES = ["Água", "Luz", "Internet"] as const;

/** Ex.: "Água, luz e internet inclusas". */
export function formatRentIncludes(): string {
  const items = RENT_INCLUDES.map((item, index) => (index === 0 ? item : item.toLowerCase()));
  const last = items.pop();
  return `${items.join(", ")} e ${last} inclusas`;
}

/** Grupos da ficha tecnica sobre o que esta (ou nao) no valor do aluguel. */
const RENT_SPEC_GROUPS: StudioSpecGroup[] = [
  {
    title: "Incluso no aluguel",
    items: ["Studio mobiliado com os itens listados", ...RENT_INCLUDES],
  },
  {
    title: "Cobrado à parte",
    items: [`Condomínio: ${formatStudioPrice(CONDO_FEE)} por mês`],
  },
];

/** Mobilia, cozinha, banheiro e estrutura sao iguais em todos os studios. */
const SHARED_SPEC_GROUPS: StudioSpecGroup[] = [
  { title: "Mobiliário", items: ["Cama de casal", "Roupeiro", "Bancada de refeições"] },
  {
    title: "Cozinha",
    items: [
      "Fogão de indução de duas bocas",
      "Coifa",
      "Geladeira",
      "Micro-ondas",
      "Airfryer",
      "Talheres, pratos e utensílios",
      "Pia com bancada",
      "Armários planejados",
    ],
  },
  {
    title: "Banheiro",
    items: [
      "Chuveiro com aquecimento",
      "Box de vidro",
      "Lavatório com gabinete",
      "Ventilação natural com janela dentro do box",
    ],
  },
  {
    title: "Estrutura e conforto",
    items: [
      "Container adaptado com construção modular",
      "Tratamento térmico e acústico nos fechamentos",
      "Ar-condicionado",
      "Ventilação cruzada",
      "Acesso à área externa compartilhada",
    ],
  },
];

/** Todos os studios tem a mesma metragem. PREENCHER: metragem real. */
const STUDIO_AREA = "20 m²";

export const studios: Studio[] = [
  {
    id: "studio-compacto",
    name: "Studio Compacto",
    area: STUDIO_AREA,
    capacity: "1 pessoa",
    includes: [
      "Cama de casal e roupeiro",
      "Cozinha completa com indução e airfryer",
      "Banheiro completo com aquecimento",
      "Ar-condicionado e ventilação cruzada",
    ],
    status: "disponivel",
    price: 1500,
    condoFee: CONDO_FEE,
    image: "/images/studios/studio-duo.webp",
    imageAlt:
      "Interior de studio compacto da Box Living com cama, cozinha integrada, banheiro e marcenaria em madeira.",

    // REVISAR: textos de rascunho.
    description: [
      "O Studio Compacto foi pensado para quem quer morar sozinho com praticidade: cada metro tem uma função, da cama ao roupeiro, da cozinha ao banheiro. Você chega com a mala e já encontra tudo pronto para a rotina.",
      "Ideal para estudantes, profissionais em início de carreira ou quem passa boa parte do dia fora e quer um lugar confortável, organizado e fácil de manter para voltar.",
    ],
    gallery: [
      {
        src: "/images/studios/studio-duo.webp",
        alt: "Visão geral do Studio Compacto com cama, cozinha integrada e marcenaria em madeira.",
        caption: "Visão geral do studio.",
      },
      {
        src: "/images/studios/studio-compacto/foto-02.webp",
        alt: "Área de dormir do Studio Compacto com cama de casal, TV, luminária de cabeceira e porta de vidro para a varanda com vista para o jardim.",
        caption: "Área de dormir com acesso à varanda.",
      },
      {
        src: "/images/studios/studio-compacto/foto-03.webp",
        alt: "Vista do Studio Compacto a partir da cama: bancada de refeições, cozinha compacta, banheiro com box de vidro, roupeiro e porta de entrada.",
        caption: "Visão do studio de ponta a ponta.",
      },
    ],
    specs: [
      // REVISAR: confirmar cada item com a equipe.
      ...SHARED_SPEC_GROUPS,
      ...RENT_SPEC_GROUPS,
    ],
    floorPlan: {
      src: "/images/studios/planta-studio.webp",
      alt: "Planta baixa do Studio Compacto: entrada com bancada de refeições, cozinha, banheiro, cama de casal e deck externo.",
    },
  },

  {
    id: "studio-duo",
    name: "Studio Duo",
    area: STUDIO_AREA,
    capacity: "Até 2 pessoas",
    includes: [
      "Layout para casal ou colegas de moradia",
      "Cama de casal e roupeiro",
      "Cozinha completa com indução e airfryer",
      "Ar-condicionado e área externa compartilhada",
    ],
    status: "disponivel",
    price: 2000,
    condoFee: CONDO_FEE,
    image: "/images/studios/studio-duo.webp",
    imageAlt:
      "Studio Duo da Box Living com cama, cozinha integrada, banheiro e acesso à área externa.",

    // REVISAR: textos de rascunho.
    description: [
      "O Studio Duo foi desenhado para dividir o espaço sem abrir mão do conforto: cama de casal, roupeiro e uma cozinha completa para a rotina a dois.",
      "Uma boa escolha para casais ou colegas de moradia que querem uma casa pronta, com fogão de indução, airfryer e acesso à área externa compartilhada para os momentos ao ar livre.",
    ],
    gallery: [
      {
        src: "/images/studios/studio-duo.webp",
        alt: "Visão geral do Studio Duo com cama, cozinha integrada e acesso à varanda.",
        caption: "Visão geral do studio.",
      },
      {
        src: "/images/studios/studio-duo/foto-02.webp",
        alt: "Área de dormir do Studio Duo com cama, TV, luminária de cabeceira e porta de vidro para a varanda com vista para o jardim.",
        caption: "Área de dormir com acesso à varanda.",
      },
      {
        src: "/images/studios/studio-duo/foto-03.webp",
        alt: "Vista do Studio Duo a partir da cama: bancada de refeições, cozinha compacta, banheiro com box de vidro, roupeiro e porta de entrada.",
        caption: "Visão do studio de ponta a ponta.",
      },
    ],
    specs: [
      // REVISAR: confirmar cada item com a equipe.
      ...SHARED_SPEC_GROUPS,
      ...RENT_SPEC_GROUPS,
    ],
    floorPlan: {
      src: "/images/studios/planta-studio.webp",
      alt: "Planta baixa do Studio Duo: entrada com bancada de refeições, cozinha, banheiro, cama de casal e deck externo.",
    },
  },
];

export function getStudio(id: string): Studio | undefined {
  return studios.find((studio) => studio.id === id);
}
