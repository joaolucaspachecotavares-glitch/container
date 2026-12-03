import type { LucideIcon } from "lucide-react";
import {
  KeyRound,
  LayoutGrid,
  Sparkles,
  Ruler,
  Recycle,
  HeartHandshake,
} from "lucide-react";
import type { L10n } from "@/i18n/locales";

export interface Benefit {
  icon: LucideIcon;
  title: L10n;
  description: L10n;
}

/**
 * Beneficios exibidos em cards na secao "Beneficios".
 * Textos objetivos, sem afirmacoes tecnicas ou ambientais nao comprovadas.
 */
export const benefits: Benefit[] = [
  {
    icon: KeyRound,
    title: {
      pt: "Pronto para morar",
      es: "Listo para vivir",
      en: "Move-in ready",
    },
    description: {
      pt: "O studio chega mobiliado e organizado. Você entra com a mala e já começa a viver.",
      es: "El studio llega amueblado y organizado. Llegas con la maleta y ya empiezas a vivir.",
      en: "The studio comes furnished and organized. Bring your suitcase and start living right away.",
    },
  },
  {
    icon: LayoutGrid,
    title: {
      pt: "Ambientes planejados",
      es: "Espacios bien planificados",
      en: "Well-planned spaces",
    },
    description: {
      pt: "Cada metro foi desenhado com propósito: dormir, cozinhar, trabalhar e receber, sem desperdício.",
      es: "Cada metro fue diseñado con propósito: dormir, cocinar, trabajar y recibir, sin desperdicio.",
      en: "Every square meter is designed with purpose: sleeping, cooking, working and hosting, with no wasted space.",
    },
  },
  {
    icon: Sparkles,
    title: {
      pt: "Praticidade no dia a dia",
      es: "Practicidad en el día a día",
      en: "Practical everyday living",
    },
    description: {
      pt: "Manutenção simples, rotina leve e menos tempo perdido com o que não importa.",
      es: "Mantenimiento simple, rutina liviana y menos tiempo perdido en lo que no importa.",
      en: "Simple upkeep, an easy routine and less time lost on things that don't matter.",
    },
  },
  {
    icon: Ruler,
    title: {
      pt: "Uso inteligente do espaço",
      es: "Uso inteligente del espacio",
      en: "Smart use of space",
    },
    description: {
      pt: "Marcenaria sob medida e soluções compactas que fazem o studio parecer maior do que é.",
      es: "Carpintería a medida y soluciones compactas que hacen que el studio parezca más grande de lo que es.",
      en: "Custom carpentry and compact solutions that make the studio feel bigger than it is.",
    },
  },
  {
    icon: Recycle,
    title: {
      pt: "Construção modular",
      es: "Construcción modular",
      en: "Modular construction",
    },
    description: {
      pt: "A estrutura do container é reaproveitada e adaptada, com montagem modular e organizada.",
      es: "La estructura del contenedor se reaprovecha y adapta, con un montaje modular y organizado.",
      en: "The container structure is reused and adapted, with an organized, modular assembly.",
    },
  },
  {
    icon: HeartHandshake,
    title: {
      pt: "Experiência acolhedora",
      es: "Experiencia acogedora",
      en: "Welcoming experience",
    },
    description: {
      pt: "Estética contemporânea, materiais naturais e um clima de lar desde o primeiro momento.",
      es: "Estética contemporánea, materiales naturales y un ambiente de hogar desde el primer momento.",
      en: "Contemporary aesthetics, natural materials and a homey feel from the very first moment.",
    },
  },
];
