"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Gallery } from "@/components/gallery/Gallery";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Galeria", es: "Galería", en: "Gallery" },
  title: {
    pt: "Conheça cada detalhe da Box Living",
    es: "Conoce cada detalle de Box Living",
    en: "Discover every detail of Box Living",
  },
  description: {
    pt: "Fachadas, interiores e o processo de construção. Clique em qualquer foto para ampliar e navegar.",
    es: "Fachadas, interiores y el proceso de construcción. Haz clic en cualquier foto para ampliarla y navegar.",
    en: "Facades, interiors and the construction process. Click any photo to enlarge it and browse.",
  },
} satisfies Record<string, L10n>;

export function GallerySection() {
  const { t } = useLocale();

  return (
    <Section id="galeria" tone="cream">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />
      <div className="mt-10">
        <Gallery />
      </div>
    </Section>
  );
}
