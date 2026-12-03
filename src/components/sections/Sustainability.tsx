"use client";

import { Recycle, Boxes, Layers, Sprout, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const pillars: Array<{ icon: LucideIcon; title: L10n; description: L10n }> = [
  {
    icon: Recycle,
    title: {
      pt: "Reaproveitamento estrutural",
      es: "Aprovechamiento estructural",
      en: "Structural reuse",
    },
    description: {
      pt: "A estrutura do container é reaproveitada e adaptada, em vez de ser descartada.",
      es: "La estructura del contenedor se reaprovecha y adapta, en lugar de descartarse.",
      en: "The container's structure is reused and adapted instead of being discarded.",
    },
  },
  {
    icon: Boxes,
    title: { pt: "Construção modular", es: "Construcción modular", en: "Modular construction" },
    description: {
      pt: "A montagem modular organiza as etapas da obra e reduz improviso no canteiro.",
      es: "El montaje modular organiza las etapas de la obra y reduce los improvisos en el terreno.",
      en: "Modular assembly organizes the construction stages and reduces improvisation on site.",
    },
  },
  {
    icon: Layers,
    title: {
      pt: "Planejamento contra desperdício",
      es: "Planificación contra el desperdicio",
      en: "Planning against waste",
    },
    description: {
      pt: "Os cortes e acabamentos são planejados para aproveitar melhor os materiais.",
      es: "Los cortes y acabados se planifican para aprovechar mejor los materiales.",
      en: "Cuts and finishes are planned to make better use of materials.",
    },
  },
  {
    icon: Sprout,
    title: {
      pt: "Melhorias em evolução",
      es: "Mejoras en evolución",
      en: "Ongoing improvements",
    },
    description: {
      pt: "Soluções adicionais de eficiência podem ser incorporadas e serão informadas pelo cliente.",
      es: "Podrán incorporarse soluciones adicionales de eficiencia, y se informará al cliente.",
      en: "Additional efficiency solutions may be added, and the client will be informed.",
    },
  },
];

const COPY = {
  eyebrow: {
    pt: "Sustentabilidade",
    es: "Sostenibilidad",
    en: "Sustainability",
  },
  title: {
    pt: "Sustentável de um jeito honesto",
    es: "Sostenible de forma honesta",
    en: "Sustainable in an honest way",
  },
  description: {
    pt: "Sem promessas vazias. Aqui está o que a construção modular com containers realmente representa.",
    es: "Sin promesas vacías. Esto es lo que realmente representa la construcción modular con contenedores.",
    en: "No empty promises. Here is what modular construction with containers really represents.",
  },
} satisfies Record<string, L10n>;

export function Sustainability() {
  const { t } = useLocale();

  return (
    <Section id="sustentabilidade" tone="olive">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow={t(COPY.eyebrow)}
            title={t(COPY.title)}
            description={t(COPY.description)}
            tone="light"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title.pt}
                delay={index * 60}
                className="rounded-card border border-cream/25 bg-cream/5 p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream/10 text-cream">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-base font-semibold text-cream">
                  {t(pillar.title)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream">
                  {t(pillar.description)}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
