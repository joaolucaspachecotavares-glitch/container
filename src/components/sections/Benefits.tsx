"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/data/benefits";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Benefícios", es: "Beneficios", en: "Benefits" },
  title: {
    pt: "O que vem com cada studio",
    es: "Lo que viene con cada monoambiente",
    en: "What comes with every studio",
  },
  description: {
    pt: "Um espaço pronto, planejado e fácil de manter, desde o primeiro dia de uso.",
    es: "Un espacio listo, planificado y fácil de mantener, desde el primer día de uso.",
    en: "A ready, well-planned space that's easy to look after, from your first day of use.",
  },
} satisfies Record<string, L10n>;

export function Benefits() {
  const { t } = useLocale();

  return (
    <Section id="beneficios" tone="cream">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <Reveal
              key={benefit.title.pt}
              delay={index * 60}
              className="h-full rounded-card border border-line bg-surface p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-olive/10 text-olive">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {t(benefit.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {t(benefit.description)}
              </p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
