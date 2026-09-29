import Link from "next/link";
import { ArrowRight, Users, Maximize, Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { StudioStatusBadge } from "@/components/studio/StudioStatusBadge";
import { formatStudioPrice, studios } from "@/data/studios";
import { buildWhatsAppUrl, studioWhatsAppMessage } from "@/lib/whatsapp";

export function Studios() {
  return (
    <Section id="studios" tone="white">
      <SectionHeader
        eyebrow="Studios disponíveis"
        title="Escolha o studio que combina com o seu momento"
        description="Unidades pensadas para diferentes rotinas. Metragens, valores e disponibilidade são confirmados pela equipe."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio, index) => {
          const isUnavailable = studio.status === "indisponivel";
          const detailsHref = `/studios/${studio.id}`;
          return (
            <Reveal
              key={studio.id}
              delay={index * 70}
              className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft"
            >
              <div className="relative">
                <Link
                  href={detailsHref}
                  aria-label={`Ver detalhes do ${studio.name}`}
                  className="group block"
                >
                  <SmartImage
                    src={studio.image}
                    alt={studio.imageAlt}
                    ratio="4/3"
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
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
                    {studio.name}
                  </Link>
                </h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize className="h-4 w-4 text-olive" aria-hidden="true" />
                    {studio.area}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-olive" aria-hidden="true" />
                    {studio.capacity}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {studio.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-ink-soft">
                      Valor mensal
                    </p>
                    <p className="text-lg font-semibold text-ink">
                      {formatStudioPrice(studio.price)}
                    </p>
                  </div>
                  <Link
                    href={detailsHref}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-olive underline-offset-4 hover:underline"
                  >
                    Ver detalhes
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <Button
                  as="a"
                  href={buildWhatsAppUrl(studioWhatsAppMessage(studio.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={isUnavailable ? "secondary" : "primary"}
                  className="mt-4 w-full"
                >
                  {isUnavailable ? "Entrar na lista de espera" : "Tenho interesse"}
                </Button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
