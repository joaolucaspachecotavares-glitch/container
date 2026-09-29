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

export const studios: Studio[] = [
  {
    id: "studio-compacto",
    name: "Studio Compacto",
    area: "20 m²", // PREENCHER: metragem real
    capacity: "1 a 2 pessoas",
    includes: [
      "Cama de solteiro e roupeiro",
      "Cozinha equipada com cooktop e geladeira",
      "Banheiro completo com aquecimento",
      "Ar-condicionado e ventilação cruzada",
    ],
    status: "disponivel",
    price: 1500,
    image: "/images/studios/studio-compacto.webp",
    imageAlt:
      "Interior de studio compacto da Box Living com cama, cozinha integrada, banheiro e marcenaria em madeira.",

    // REVISAR: textos de rascunho.
    description: [
      "O Studio Compacto foi pensado para quem quer morar sozinho com praticidade: cada metro tem uma função, da cama ao roupeiro, da cozinha ao banheiro. Você chega com a mala e já encontra tudo pronto para a rotina.",
      "Ideal para estudantes, profissionais em início de carreira ou quem passa boa parte do dia fora e quer um lugar confortável, organizado e fácil de manter para voltar.",
    ],
    gallery: [
      {
        src: "/images/studios/studio-compacto.webp",
        alt: "Visão geral do Studio Compacto com cama, cozinha integrada e marcenaria em madeira.",
        caption: "Visão geral do studio.",
      },
      {
        src: "/images/studios/studio-compacto/foto-02.webp",
        alt: "Área de dormir do Studio Compacto com cama de solteiro, TV, luminária de cabeceira e porta de vidro para a varanda com vista para o jardim.",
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
      { title: "Mobiliário", items: ["Cama de solteiro", "Roupeiro", "Bancada de apoio"] },
      {
        title: "Cozinha",
        items: ["Cooktop elétrico", "Geladeira", "Pia com bancada", "Armários planejados"],
      },
      { title: "Banheiro", items: ["Chuveiro com aquecimento", "Box de vidro", "Lavatório com gabinete"] },
      {
        title: "Estrutura e conforto",
        items: [
          "Container adaptado com construção modular",
          "Tratamento térmico e acústico nos fechamentos",
          "Ar-condicionado",
          "Ventilação cruzada",
        ],
      },
      {
        title: "Incluso no aluguel",
        items: [
          "Studio mobiliado com os itens listados",
          "Contas de consumo: a confirmar com a equipe",
          "Condomínio e taxas: a confirmar com a equipe",
        ],
      },
    ],
    floorPlan: {
      src: "/images/studios/planta-studio.webp",
      alt: "Planta baixa do Studio Compacto: entrada com bancada de refeições, cozinha, banheiro, cama de casal e deck externo.",
    },
  },

  {
    id: "studio-duo",
    name: "Studio Duo",
    area: "20 m²", // PREENCHER
    capacity: "2 a 3 pessoas",
    includes: [
      "Layout para casal ou colegas de moradia",
      "Dois pontos de armazenamento amplos",
      "Cozinha equipada com forno",
      "Área externa compartilhada",
    ],
    status: "disponivel",
    price: 2000,
    image: "/images/studios/studio-duo.webp",
    imageAlt:
      "Studio Duo da Box Living com cama, cozinha integrada, banheiro e área de circulação ampla.",

    // REVISAR: textos de rascunho.
    description: [
      "O Studio Duo foi desenhado para dividir o espaço sem abrir mão do conforto: a circulação é mais ampla e o armazenamento é dobrado, para que cada morador tenha o seu canto organizado.",
      "Uma boa escolha para casais ou colegas de moradia que querem uma casa pronta, com cozinha equipada com forno e acesso à área externa compartilhada para os momentos ao ar livre.",
    ],
    gallery: [
      {
        src: "/images/studios/studio-duo.webp",
        alt: "Visão geral do Studio Duo com cama, cozinha integrada e área de circulação ampla.",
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
      {
        title: "Mobiliário",
        items: ["Cama de casal", "Dois roupeiros amplos", "Bancada de refeições"],
      },
      {
        title: "Cozinha",
        items: ["Cooktop elétrico", "Forno", "Geladeira", "Pia com bancada", "Armários planejados"],
      },
      { title: "Banheiro", items: ["Chuveiro com aquecimento", "Box de vidro", "Lavatório com gabinete"] },
      {
        title: "Estrutura e conforto",
        items: [
          "Container adaptado com construção modular",
          "Tratamento térmico e acústico nos fechamentos",
          "Circulação ampla para duas pessoas",
          "Acesso à área externa compartilhada",
        ],
      },
      {
        title: "Incluso no aluguel",
        items: [
          "Studio mobiliado com os itens listados",
          "Contas de consumo: a confirmar com a equipe",
          "Condomínio e taxas: a confirmar com a equipe",
        ],
      },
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

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export function formatStudioPrice(price: number | null): string {
  return price === null ? "Consulte valores" : priceFormatter.format(price);
}
