"use client";

import { Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { interiorBlocks } from "@/data/interior-tour";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Tour visual", es: "Recorrido visual", en: "Visual tour" },
  title: {
    pt: "Por dentro de um studio Box Living",
    es: "Por dentro de un studio Box Living",
    en: "Inside a Box Living studio",
  },
  description: {
    pt: "Detalhes reais dos ambientes que você vai usar todos os dias.",
    es: "Detalles reales de los espacios que vas a usar todos los días.",
    en: "Real details of the spaces you'll use every day.",
  },
} satisfies Record<string, L10n>;

export function InteriorTour() {
  const { t } = useLocale();

  return (
    <Section id="tour" tone="white">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      <div className="mt-14 space-y-16 lg:space-y-24">
        {interiorBlocks.map((block, index) => {
          const reversed = index % 2 === 1;
          return (
            <div
              key={block.title.pt}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <Reveal className={cn(reversed && "lg:order-2")}>
                <SmartImage
                  src={block.image}
                  alt={t(block.imageAlt)}
                  ratio="4/3"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="shadow-soft"
                />
              </Reveal>

              <Reveal delay={100} className={cn(reversed && "lg:order-1")}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  {t(block.eyebrow)}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {t(block.title)}
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                  {t(block.description)}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {block.highlights.map((highlight) => (
                    <li
                      key={highlight.pt}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-olive"
                        aria-hidden="true"
                      />
                      {t(highlight)}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
