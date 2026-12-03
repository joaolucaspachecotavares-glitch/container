"use client";

import { Sofa, Lightbulb, Recycle, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { useLocale } from "@/i18n/LocaleProvider";
import { ui } from "@/i18n/ui";
import type { L10n } from "@/i18n/locales";

const highlights: Array<{ icon: LucideIcon; label: L10n }> = [
  { icon: Sofa, label: { pt: "Mobiliado", es: "Amueblado", en: "Furnished" } },
  {
    icon: Lightbulb,
    label: { pt: "Design inteligente", es: "Diseño inteligente", en: "Smart design" },
  },
  {
    icon: Recycle,
    label: {
      pt: "Construção sustentável",
      es: "Construcción sostenible",
      en: "Sustainable construction",
    },
  },
];

const COPY = {
  eyebrow: {
    pt: "Morar bem pode ser mais simples",
    es: "Vivir bien puede ser más sencillo",
    en: "Living well can be simpler",
  },
  title: {
    pt: "Um novo jeito de morar. Compacto, completo e sustentável.",
    es: "Un nuevo estilo de vida. Compacto, completo y sostenible.",
    en: "A new way to live. Compact, complete and sustainable.",
  },
  body: {
    pt: "Studios mobiliados feitos a partir de containers, com design inteligente, conforto e praticidade para acompanhar o seu ritmo.",
    es: "Studios amueblados hechos a partir de contenedores, con diseño inteligente, confort y practicidad para acompañar tu ritmo.",
    en: "Furnished studios built from shipping containers, with smart design, comfort and practicality to match your pace.",
  },
  explore: {
    pt: "Conhecer os studios",
    es: "Conocer los studios",
    en: "Explore the studios",
  },
  imageAlt: {
    pt: "Fachada dos studios Box Living construídos a partir de containers, iluminada ao entardecer e integrada ao paisagismo.",
    es: "Fachada de los studios Box Living construidos a partir de contenedores, iluminada al atardecer e integrada al paisajismo.",
    en: "Facade of the Box Living studios built from shipping containers, lit up at dusk and integrated into the landscaping.",
  },
  cardTitle: {
    pt: "Studios prontos para morar",
    es: "Studios listos para habitar",
    en: "Studios ready to move into",
  },
} satisfies Record<string, L10n>;

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              {t(COPY.eyebrow)}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t(COPY.title)}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              {t(COPY.body)}
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              as="a"
              href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              {t(ui.consultAvailability)}
            </Button>
            <Button as="a" href="#studios" variant="secondary" size="lg">
              {t(COPY.explore)}
            </Button>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label.pt}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-olive/10 text-olive">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {t(label)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative">
            <SmartImage
              src="/images/containers/hero-container.webp"
              alt={t(COPY.imageAlt)}
              ratio="16/10"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="shadow-soft-lg"
              imageClassName="object-left"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-card border border-line bg-surface px-5 py-4 shadow-soft sm:block">
              <p className="text-xs font-medium uppercase tracking-widest text-ink-soft">
                Box Living
              </p>
              <p className="text-sm font-semibold text-ink">
                {t(COPY.cardTitle)}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
