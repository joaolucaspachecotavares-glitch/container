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
      "O studio chega mobiliado e organizado. Você entra com a mala e já começa a viver.",
  },
  {
    icon: LayoutGrid,
    title: "Ambientes planejados",
    description:
      "Cada metro foi desenhado com propósito: dormir, cozinhar, trabalhar e receber, sem desperdício.",
  },
  {
    icon: Sparkles,
    title: "Praticidade no dia a dia",
    description:
      "Manutenção simples, rotina leve e menos tempo perdido com o que não importa.",
  },
  {
    icon: Ruler,
    title: "Uso inteligente do espaço",
    description:
      "Marcenaria sob medida e soluções compactas que fazem o studio parecer maior do que é.",
  },
  {
    icon: Recycle,
    title: "Construção modular",
    description:
      "A estrutura do container é reaproveitada e adaptada, com montagem modular e organizada.",
  },
  {
    icon: HeartHandshake,
    title: "Experiência acolhedora",
    description:
      "Estética contemporânea, materiais naturais e um clima de lar desde o primeiro momento.",
  },
];
