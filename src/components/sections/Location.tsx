import { MapPin, Navigation } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { siteConfig } from "@/config/site";

export function Location() {
  const { location } = siteConfig;

  return (
    <Section id="localizacao" tone="cream">
      <SectionHeader
        eyebrow="Localização"
        title="Perto do que importa na sua rotina"
        description="A região foi escolhida pensando em deslocamento curto, serviços por perto e boa vizinhança."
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
                  {location.region}
                </h3>
                {location.addressLine && (
                  <p className="mt-2 text-sm text-ink-soft">{location.addressLine}</p>
                )}
              </>
            ) : (
              <>
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  Localização estratégica &mdash; detalhes em breve
                </h3>
                <p className="mt-2 text-sm text-ink-soft">
                  Estamos finalizando as informações oficiais de endereço e
                  acessos. Fale com a equipe para saber a região exata.
                </p>
              </>
            )}
          </div>

          {location.nearby.length > 0 && (
            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {location.nearby.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-ink">
                    <Navigation className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    {point.label}
                  </span>
                  <span className="text-ink-soft">{point.detail}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal delay={100} className="overflow-hidden rounded-card border border-line shadow-soft">
          {location.isConfirmed && location.mapEmbedUrl ? (
            <iframe
              src={location.mapEmbedUrl}
              title={`Mapa da localização: ${location.region}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
              allowFullScreen
            />
          ) : (
            <SmartImage
              src={location.image}
              alt="Foto da região onde a Box Living Studios está sendo construída."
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
