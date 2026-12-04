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
      pt: "Pronto para usar",
      es: "Listo para usar",
      en: "Ready to use",
    },
    description: {
      pt: "O studio é vendido mobiliado e equipado. Nos seus dias de uso, é só chegar com a mala.",
      es: "El monoambiente se vende amueblado y equipado. En tus días de uso, solo llegas con la maleta.",
      en: "The studio is sold furnished and equipped. On your days there, just bring your suitcase.",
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
      pt: "Manutenção na taxa",
      es: "Mantenimiento en la tasa",
      en: "Upkeep in the fee",
    },
    description: {
      pt: "A manutenção do container e a conservação das áreas comuns entram na taxa de administração.",
      es: "El mantenimiento del contenedor y la conservación de las áreas comunes entran en la tasa de administración.",
      en: "Upkeep of the container and care of the shared areas are covered by the management fee.",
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
