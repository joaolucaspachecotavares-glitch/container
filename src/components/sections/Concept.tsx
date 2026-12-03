"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  imageAlt: {
    pt: "Vista geral do projeto Box Living, com studios em containers, jardim central, unidades superiores e estacionamento.",
    es: "Vista general del proyecto Box Living, con studios en contenedores, jardín central, unidades superiores y estacionamiento.",
    en: "General view of the Box Living project, with studios built from containers, a central garden, upper units and parking.",
  },
  eyebrow: {
    pt: "O conceito Box Living",
    es: "El concepto Box Living",
    en: "The Box Living concept",
  },
  title: {
    pt: "Menos excesso. Mais espaço para viver.",
    es: "Menos exceso. Más espacio para vivir.",
    en: "Less excess. More room to live.",
  },
  paragraph1: {
    pt: "A arquitetura modular parte de uma estrutura que já existe: o container. A partir dela, cada studio ganha isolamento, aberturas bem posicionadas, instalações completas e acabamento pensado para o dia a dia.",
    es: "La arquitectura modular parte de una estructura que ya existe: el contenedor. A partir de ahí, cada studio gana aislamiento, aberturas bien ubicadas, instalaciones completas y acabados pensados para el día a día.",
    en: "The modular architecture starts from a structure that already exists: the container. From there, each studio gains insulation, well-placed openings, complete installations and finishes designed for everyday life.",
  },
  paragraph2: {
    pt: "O resultado não lembra um container. Lembra um lar: iluminação natural, materiais quentes, marcenaria sob medida e ambientes que funcionam de verdade em poucos metros quadrados.",
    es: "El resultado no parece un contenedor. Parece un hogar: luz natural, materiales cálidos, carpintería a medida y ambientes que funcionan de verdad en pocos metros cuadrados.",
    en: "The result doesn't feel like a container. It feels like home: natural light, warm materials, custom joinery and spaces that really work in just a few square meters.",
  },
} satisfies Record<string, L10n>;

const features: L10n[] = [
  {
    pt: "Estrutura reaproveitada e adaptada",
    es: "Estructura reaprovechada y adaptada",
    en: "Reused and adapted structure",
  },
  {
    pt: "Montagem modular e organizada",
    es: "Montaje modular y organizado",
    en: "Modular, organized assembly",
  },
  {
    pt: "Conforto térmico e acústico no projeto",
    es: "Confort térmico y acústico en el proyecto",
    en: "Thermal and acoustic comfort built into the design",
  },
  {
    pt: "Acabamento contemporâneo e acolhedor",
    es: "Acabados contemporáneos y acogedores",
    en: "Contemporary, welcoming finishes",
  },
];

export function Concept() {
  const { t } = useLocale();

  return (
    <Section id="conceito" tone="white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SmartImage
            src="/images/containers/conceito-vista-geral.webp"
            alt={t(COPY.imageAlt)}
            ratio="5/7"
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="shadow-soft"
            placeholderLabel="conceito-vista-geral.webp"
          />
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            {t(COPY.eyebrow)}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {t(COPY.title)}
          </h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-soft">
            <p>{t(COPY.paragraph1)}</p>
            <p>{t(COPY.paragraph2)}</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <li
                key={item.pt}
                className="flex items-start gap-3 text-sm font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-terracotta"
                />
                {t(item)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
