"use client";

import Link from "next/link";
import { ArrowRight, Users, Maximize, Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { StudioStatusBadge } from "@/components/studio/StudioStatusBadge";
import { StudioPrice } from "@/components/studio/StudioPrice";
import { studios } from "@/data/studios";
import { buildWhatsAppUrl, studioWhatsAppMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: {
    pt: "O studio",
    es: "El monoambiente",
    en: "The studio",
  },
  title: {
    pt: "Um tipo de studio, 16 unidades",
    es: "Un tipo de monoambiente, 16 unidades",
    en: "One type of studio, 16 units",
  },
  description: {
    pt: "Todas as unidades têm a mesma planta de 20 m². A situação de cada uma está no mapa, no topo da página.",
    es: "Todas las unidades tienen la misma planta de 20 m². El estado de cada una está en el mapa, arriba de la página.",
    en: "Every unit has the same 20 m² floor plan. The status of each one is on the map at the top of the page.",
  },
  // Seguido do nome do studio.
  viewDetailsFor: {
    pt: "Ver detalhes do",
    es: "Ver detalles de",
    en: "View details for",
  },
  viewDetails: {
    pt: "Ver detalhes",
    es: "Ver detalles",
    en: "View details",
  },
  waitlist: {
    pt: "Entrar na lista de espera",
    es: "Entrar en la lista de espera",
    en: "Join the waitlist",
  },
  interested: {
    pt: "Tenho interesse",
    es: "Me interesa",
    en: "I'm interested",
  },
} satisfies Record<string, L10n>;

export function Studios() {
  const { t, href } = useLocale();
  const single = studios.length === 1;

  return (
    <Section id="studios" tone="white">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      {/* Um produto so: o card fica horizontal (foto ao lado) em vez de sozinho numa grade de 3 colunas. */}
      <div className={single ? "mt-12" : "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"}>
        {studios.map((studio, index) => {
          const isUnavailable = studio.status === "indisponivel";
          const detailsHref = href(`/studios/${studio.id}`);
          const studioName = t(studio.name);
          return (
            <Reveal
              key={studio.id}
              delay={index * 70}
              className={cn(
                "flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft",
                single && "md:flex-row",
              )}
            >
              <div className={cn("relative", single && "md:w-1/2 md:shrink-0")}>
                <Link
                  href={detailsHref}
                  aria-label={`${t(COPY.viewDetailsFor)} ${studioName}`}
                  className="group block"
                >
                  <SmartImage
                    src={studio.image}
                    alt={t(studio.imageAlt)}
                    ratio="4/3"
                    sizes={single ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"}
                    imageClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="absolute left-3 top-3">
                  <StudioStatusBadge status={studio.status} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-ink">
                  <Link href={detailsHref} className="transition-colors hover:text-olive">
                    {studioName}
                  </Link>
                </h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize className="h-4 w-4 text-olive" aria-hidden="true" />
                    {t(studio.area)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-olive" aria-hidden="true" />
                    {t(studio.capacity)}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {studio.includes.map((item) => (
                    <li key={item.pt} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                        aria-hidden="true"
                      />
                      {t(item)}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
                  <StudioPrice />
                  <Link
                    href={detailsHref}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-olive underline-offset-4 hover:underline"
                  >
                    {t(COPY.viewDetails)}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <Button
                  as="a"
                  href={buildWhatsAppUrl(t(studioWhatsAppMessage(studioName)))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={isUnavailable ? "secondary" : "primary"}
                  className="mt-4 w-full"
                >
                  {t(isUnavailable ? COPY.waitlist : COPY.interested)}
                </Button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
