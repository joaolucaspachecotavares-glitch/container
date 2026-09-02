import type { LucideIcon } from "lucide-react";
import {
  KeyRound,
  LayoutGrid,
  Sparkles,
  Ruler,
  Recycle,
  HeartHandshake,
} from "lucide-react";

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

/**
 * Beneficios exibidos em cards na secao "Beneficios".
 * Textos objetivos, sem afirmacoes tecnicas ou ambientais nao comprovadas.
 */
export const benefits: Benefit[] = [
  {
    icon: KeyRound,
    title: "Pronto para morar",
    description:
      "O studio chega mobiliado e organizado. Voce entra com a mala e ja comeca a viver.",
  },
  {
    icon: LayoutGrid,
    title: "Ambientes planejados",
    description:
      "Cada metro foi desenhado com proposito: dormir, cozinhar, trabalhar e receber, sem desperdicio.",
  },
  {
    icon: Sparkles,
    title: "Praticidade no dia a dia",
    description:
      "Manutencao simples, rotina leve e menos tempo perdido com o que nao importa.",
  },
  {
    icon: Ruler,
    title: "Uso inteligente do espaco",
    description:
      "Marcenaria sob medida e solucoes compactas que fazem o studio parecer maior do que e.",
  },
  {
    icon: Recycle,
    title: "Construcao modular",
    description:
      "A estrutura do container e reaproveitada e adaptada, com montagem modular e organizada.",
  },
  {
    icon: HeartHandshake,
    title: "Experiencia acolhedora",
    description:
      "Estetica contemporanea, materiais naturais e um clima de lar do primeiro momento.",
  },
];
