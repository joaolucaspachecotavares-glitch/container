"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { processSteps } from "@/data/process";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: {
    pt: "Do container ao lar",
    es: "Del contenedor al hogar",
    en: "From container to home",
  },
  title: {
    pt: "Como um container vira um studio",
    es: "Cómo un contenedor se convierte en studio",
    en: "How a container becomes a studio",
  },
  description: {
    pt: "Três etapas de uma transformação modular, planejada para aproveitar o que já existe.",
    es: "Tres etapas de una transformación modular, planificada para aprovechar lo que ya existe.",
    en: "Three stages of a modular transformation, planned to make the most of what already exists.",
  },
} satisfies Record<string, L10n>;

export function Process() {
  const { t } = useLocale();

  if (!siteConfig.features.showBeforeAfter) return null;

  return (
    <Section id="processo" tone="cream">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {processSteps.map((step, index) => (
          <Reveal
            key={step.step.pt}
            delay={index * 80}
            as="li"
            className="overflow-hidden rounded-card border border-line bg-surface shadow-soft"
          >
            {step.video ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line/60">
                <AutoplayVideo
                  src={step.video}
                  poster={step.image}
                  label={t(step.imageAlt)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            ) : (
              <SmartImage
                src={step.image}
                alt={t(step.imageAlt)}
                ratio="4/3"
                sizes="(min-width: 768px) 32vw, 100vw"
              />
            )}
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                {t(step.step)}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{t(step.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {t(step.description)}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
