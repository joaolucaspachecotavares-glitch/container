"use client";

import { Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Depoimentos", es: "Testimonios", en: "Testimonials" },
  title: {
    pt: "Quem já conhece a Box Living",
    es: "Quienes ya conocen Box Living",
    en: "People who already know Box Living",
  },
} satisfies Record<string, L10n>;

export function Testimonials() {
  const { t } = useLocale();

  // So renderiza com a flag ligada E depoimentos reais cadastrados.
  if (!siteConfig.features.showTestimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <Section id="depoimentos" tone="white">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        align="center"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal
            key={testimonial.author.pt}
            delay={index * 60}
            className="rounded-card border border-line bg-cream/60 p-6"
          >
            <Quote className="h-6 w-6 text-terracotta" aria-hidden="true" />
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {t(testimonial.quote)}
            </p>
            <footer className="mt-4 text-sm">
              <span className="font-semibold text-ink">{t(testimonial.author)}</span>
              <span className="block text-ink-soft">{t(testimonial.role)}</span>
            </footer>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
