"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { amenities } from "@/data/amenities";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Comodidades", es: "Comodidades", en: "Amenities" },
  title: {
    pt: "Estrutura pensada para o dia a dia",
    es: "Infraestructura pensada para el día a día",
    en: "Facilities designed for everyday life",
  },
  description: {
    pt: "Espaços e serviços do condomínio para deixar os seus dias no studio mais práticos e tranquilos.",
    es: "Espacios y servicios del condominio para que tus días en el monoambiente sean más prácticos y tranquilos.",
    en: "Shared spaces and building services that make your days at the studio easier and more relaxed.",
  },
} satisfies Record<string, L10n>;

export function Amenities() {
  const { t } = useLocale();

  if (!siteConfig.features.showAmenities) return null;

  return (
    <Section id="comodidades" tone="white">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {amenities.map((amenity, index) => {
          const Icon = amenity.icon;
          return (
            <Reveal
              key={amenity.label.pt}
              delay={index * 40}
              className="rounded-card border border-line bg-cream/60 p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-olive/10 text-olive">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink">{t(amenity.label)}</p>
              {amenity.detail && (
                <p className="mt-1 text-xs text-ink-soft">{t(amenity.detail)}</p>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
