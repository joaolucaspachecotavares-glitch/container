"use client";

import { MapPin, Navigation } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Localização", es: "Ubicación", en: "Location" },
  title: {
    pt: "Perto do que importa na sua rotina",
    es: "Cerca de lo que importa en tu rutina",
    en: "Close to what matters in your routine",
  },
  description: {
    pt: "A região foi escolhida pensando em deslocamento curto, serviços por perto e boa vizinhança.",
    es: "La zona fue elegida pensando en traslados cortos, servicios cercanos y buena vecindad.",
    en: "The area was chosen with short trips, nearby services and a good neighborhood in mind.",
  },
  pendingTitle: {
    pt: "Localização estratégica — detalhes em breve",
    es: "Ubicación estratégica — detalles próximamente",
    en: "Strategic location — details coming soon",
  },
  pendingText: {
    pt: "Estamos finalizando as informações oficiais de endereço e acessos. Fale com a equipe para saber a região exata.",
    es: "Estamos terminando la información oficial de dirección y accesos. Habla con el equipo para conocer la zona exacta.",
    en: "We're finalizing the official address and access details. Talk to our team to find out the exact area.",
  },
  mapTitle: {
    pt: "Mapa da localização:",
    es: "Mapa de la ubicación:",
    en: "Map of the location:",
  },
  photoAlt: {
    pt: "Foto da região onde a Box Living Studios está sendo construída.",
    es: "Foto de la zona donde se está construyendo Box Living Studios.",
    en: "Photo of the area where Box Living Studios is being built.",
  },
} satisfies Record<string, L10n>;

export function Location() {
  const { t } = useLocale();
  const { location } = siteConfig;
  const region = t(location.region);

  return (
    <Section id="localizacao" tone="cream">
      <SectionHeader
        eyebrow={t(COPY.eyebrow)}
        title={t(COPY.title)}
        description={t(COPY.description)}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
        <Reveal className="flex flex-col justify-between rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-olive/10 text-olive">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>

            {location.isConfirmed ? (
              <>
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  {region}
                </h3>
                {location.addressLine && (
                  <p className="mt-2 text-sm text-ink-soft">{location.addressLine}</p>
                )}
              </>
            ) : (
              <>
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  {t(COPY.pendingTitle)}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">
                  {t(COPY.pendingText)}
                </p>
              </>
            )}
          </div>

          {location.nearby.length > 0 && (
            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {location.nearby.map((point) => (
                <li
                  key={point.label.pt}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-ink">
                    <Navigation className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    {t(point.label)}
                  </span>
                  <span className="text-ink-soft">{t(point.detail)}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal delay={100} className="overflow-hidden rounded-card border border-line shadow-soft">
          {location.isConfirmed && location.mapEmbedUrl ? (
            <iframe
              src={location.mapEmbedUrl}
              title={`${t(COPY.mapTitle)} ${region}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
              allowFullScreen
            />
          ) : (
            <SmartImage
              src={location.image}
              alt={t(COPY.photoAlt)}
              ratio="4/3"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="h-full rounded-none border-0"
              placeholderLabel="location/regiao-01.webp"
            />
          )}
        </Reveal>
      </div>
    </Section>
  );
}
