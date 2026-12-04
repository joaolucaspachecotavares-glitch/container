"use client";

import Link from "next/link";
import { ArrowLeft, Check, Maximize, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { StudioGallery } from "@/components/gallery/StudioGallery";
import { FinalCta } from "@/components/sections/FinalCta";
import type { Studio } from "@/data/studios";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { buildWhatsAppUrl, studioWhatsAppMessage } from "@/lib/whatsapp";
import { StudioPrice } from "./StudioPrice";
import { StudioStatusBadge } from "./StudioStatusBadge";

const COPY = {
  backToStudios: {
    pt: "Voltar aos studios",
    es: "Volver a los studios",
    en: "Back to studios",
  },
  interested: { pt: "Tenho interesse", es: "Me interesa", en: "I'm interested" },
  waitlist: {
    pt: "Entrar na lista de espera",
    es: "Entrar a la lista de espera",
    en: "Join the waitlist",
  },
  viewSpecs: {
    pt: "Ver ficha técnica",
    es: "Ver ficha técnica",
    en: "View specifications",
  },
  aboutEyebrow: { pt: "Sobre o studio", es: "Sobre el studio", en: "About the studio" },
  aboutTitle: {
    pt: "Como é morar no",
    es: "Cómo es vivir en el",
    en: "What it's like to live in",
  },
  galleryEyebrow: { pt: "Galeria", es: "Galería", en: "Gallery" },
  galleryTitle: {
    pt: "Cada detalhe do studio",
    es: "Cada detalle del studio",
    en: "Every detail of the studio",
  },
  galleryDescription: {
    pt: "Clique em qualquer foto para ampliar e navegar.",
    es: "Haz clic en cualquier foto para ampliarla y navegar.",
    en: "Click any photo to enlarge it and browse.",
  },
  specsEyebrow: { pt: "Ficha técnica", es: "Ficha técnica", en: "Specifications" },
  specsTitle: {
    pt: "Tudo o que vem no studio",
    es: "Todo lo que incluye el studio",
    en: "Everything included in the studio",
  },
  specsDescription: {
    pt: "Itens e condições confirmados pela equipe no momento da proposta.",
    es: "Ítems y condiciones confirmados por el equipo al momento de la propuesta.",
    en: "Items and conditions confirmed by our team when the proposal is made.",
  },
  floorEyebrow: { pt: "Planta baixa", es: "Planta", en: "Floor plan" },
  floorTitle: {
    pt: "A distribuição dos ambientes",
    es: "La distribución de los ambientes",
    en: "How the spaces are laid out",
  },
  floorDescription: {
    pt: "Layout ilustrativo. Confirme as medidas oficiais com a equipe.",
    es: "Distribución ilustrativa. Confirme las medidas oficiales con el equipo.",
    en: "Illustrative layout. Please confirm the official measurements with our team.",
  },
} satisfies Record<string, L10n>;

export function StudioDetail({ studio }: { studio: Studio }) {
  const { t, href } = useLocale();
  const studioName = t(studio.name);
  const whatsAppMessage = studioWhatsAppMessage(studioName);
  const isUnavailable = studio.status === "indisponivel";

  return (
    <>
      <section className="bg-cream pt-28 pb-16 sm:pt-32 lg:pb-24">
        <Container>
          <Link
            href={href("/#studios")}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t(COPY.backToStudios)}
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <Reveal>
              <SmartImage
                src={studio.image}
                alt={t(studio.imageAlt)}
                ratio="4/3"
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="shadow-soft-lg"
              />
            </Reveal>

            <Reveal delay={100}>
              <StudioStatusBadge status={studio.status} />
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                {studioName}
              </h1>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <Maximize className="h-5 w-5 text-olive" aria-hidden="true" />
                  {t(studio.area)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-5 w-5 text-olive" aria-hidden="true" />
                  {t(studio.capacity)}
                </span>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <StudioPrice studio={studio} size="lg" />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  as="a"
                  href={buildWhatsAppUrl(t(whatsAppMessage))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={isUnavailable ? "secondary" : "primary"}
                  size="lg"
                >
                  {t(isUnavailable ? COPY.waitlist : COPY.interested)}
                </Button>
                <Button as="a" href="#ficha-tecnica" variant="secondary" size="lg">
                  {t(COPY.viewSpecs)}
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="white">
        <SectionHeader
          eyebrow={t(COPY.aboutEyebrow)}
          title={`${t(COPY.aboutTitle)} ${studioName}`}
        />
        <Reveal className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">
          {studio.description.map((paragraph, index) => (
            <p key={index}>{t(paragraph)}</p>
          ))}
        </Reveal>
      </Section>

      <Section tone="cream">
        <SectionHeader
          eyebrow={t(COPY.galleryEyebrow)}
          title={t(COPY.galleryTitle)}
          description={t(COPY.galleryDescription)}
        />
        <div className="mt-10">
          <StudioGallery images={studio.gallery} />
        </div>
      </Section>

      <Section id="ficha-tecnica" tone="white">
        <SectionHeader
          eyebrow={t(COPY.specsEyebrow)}
          title={t(COPY.specsTitle)}
          description={t(COPY.specsDescription)}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studio.specs.map((group, index) => (
            <Reveal
              key={index}
              delay={index * 60}
              className="rounded-card border border-line bg-cream/60 p-6"
            >
              <h3 className="text-lg font-semibold text-ink">{t(group.title)}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                {group.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeader
          eyebrow={t(COPY.floorEyebrow)}
          title={t(COPY.floorTitle)}
          description={t(COPY.floorDescription)}
        />
        <Reveal className="mt-10 max-w-md">
          <SmartImage
            src={studio.floorPlan.src}
            alt={t(studio.floorPlan.alt)}
            ratio="4/5"
            fit="contain"
            sizes="(min-width: 640px) 28rem, 100vw"
            className="border border-line bg-surface"
          />
        </Reveal>
      </Section>

      <FinalCta whatsAppMessage={whatsAppMessage} />
    </>
  );
}
