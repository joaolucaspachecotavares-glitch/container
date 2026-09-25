/**
 * ============================================================================
 *  STUDIOS DISPONIVEIS
 * ============================================================================
 *  Para adicionar/editar unidades, altere apenas este array.
 *  - `area`, `capacity`, `price` e `status` sao editaveis livremente.
 *  - Deixe `price` como null para exibir "Consulte valores".
 *  - `image` aponta para /public/images/studios/. Se o arquivo nao existir,
 *    o card mostra um placeholder elegante (o layout nao quebra).
 * ============================================================================
 */

export type StudioStatus = "disponivel" | "ultimas-unidades" | "indisponivel";

export interface Studio {
  /** Slug estavel, usado como key e em ancoras. */
  id: string;
  name: string;
  /** Ex.: "18 m2" ou "A confirmar". Texto livre. */
  area: string;
  /** Ex.: "1 a 2 pessoas". Texto livre. */
  capacity: string;
  /** Itens inclusos exibidos como lista. */
  includes: string[];
  status: StudioStatus;
  /** Valor mensal em reais. null => "Consulte valores". */
  price: number | null;
  /** Caminho da foto de capa. */
  image: string;
  /** alt descritivo da foto de capa. */
  imageAlt: string;
}

export const STUDIO_STATUS_LABEL: Record<StudioStatus, string> = {
  disponivel: "Disponivel",
  "ultimas-unidades": "Ultimas unidades",
  indisponivel: "Indisponivel",
};

export const studios: Studio[] = [
  {
    id: "studio-compacto",
    name: "Studio Compacto",
    area: "A confirmar", // PREENCHER: metragem real
    capacity: "1 a 2 pessoas",
    includes: [
      "Cama de casal e roupeiro",
      "Cozinha equipada com cooktop e geladeira",
      "Banheiro completo com aquecimento",
      "Ar-condicionado e ventilacao cruzada",
    ],
    status: "disponivel",
    price: null, // PREENCHER: valor mensal ou manter null para "Consulte valores"
    image: "/images/studios/studio-compacto.png",
    imageAlt:
      "Interior de studio compacto da Box Living com cama, cozinha integrada, banheiro e marcenaria em madeira.",
  },
  {
    id: "studio-plus",
    name: "Studio Plus",
    area: "A confirmar", // PREENCHER
    capacity: "1 a 2 pessoas",
    includes: [
      "Ambiente de dormir separado por marcenaria",
      "Bancada ampliada para home office",
      "Cozinha equipada e area de refeicoes",
      "Varanda com fechamento",
    ],
    status: "ultimas-unidades",
    price: null, // PREENCHER
    image: "/images/studios/studio-plus.png",
    imageAlt:
      "Studio Plus da Box Living com cama, cozinha integrada, banheiro e varanda com vista para a area verde.",
  },
  {
    id: "studio-duo",
    name: "Studio Duo",
    area: "A confirmar", // PREENCHER
    capacity: "2 a 3 pessoas",
    includes: [
      "Layout para casal ou colegas de moradia",
      "Dois pontos de armazenamento amplos",
      "Cozinha equipada com forno",
      "Area externa compartilhada",
    ],
    status: "disponivel",
    price: null, // PREENCHER
    image: "/images/studios/studio-duo.png",
    imageAlt:
      "Studio Duo da Box Living com cama, cozinha integrada, banheiro e area de circulacao ampla.",
  },
];
