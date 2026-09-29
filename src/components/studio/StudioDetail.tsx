import Link from "next/link";
import { ArrowLeft, Check, Maximize, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";
import { StudioGallery } from "@/components/gallery/StudioGallery";
import { FinalCta } from "@/components/sections/FinalCta";
import { formatStudioPrice, type Studio } from "@/data/studios";
import { buildWhatsAppUrl, studioWhatsAppMessage } from "@/lib/whatsapp";
import { StudioStatusBadge } from "./StudioStatusBadge";

export function StudioDetail({ studio }: { studio: Studio }) {
  const whatsAppMessage = studioWhatsAppMessage(studio.name);
  const isUnavailable = studio.status === "indisponivel";

  return (
    <>
      <section className="bg-cream pt-28 pb-16 sm:pt-32 lg:pb-24">
        <Container>
          <Link
            href="/#studios"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar aos studios
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <Reveal>
              <SmartImage
                src={studio.image}
                alt={studio.imageAlt}
                ratio="4/3"
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="shadow-soft-lg"
              />
            </Reveal>

            <Reveal delay={100}>
              <StudioStatusBadge status={studio.status} />
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                {studio.name}
              </h1>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <Maximize className="h-5 w-5 text-olive" aria-hidden="true" />
                  {studio.area}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-5 w-5 text-olive" aria-hidden="true" />
                  {studio.capacity}
                </span>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-xs uppercase tracking-widest text-ink-soft">Valor mensal</p>
                <p className="text-3xl font-semibold text-ink">
                  {formatStudioPrice(studio.price)}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  as="a"
                  href={buildWhatsAppUrl(whatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={isUnavailable ? "secondary" : "primary"}
                  size="lg"
                >
                  {isUnavailable ? "Entrar na lista de espera" : "Tenho interesse"}
                </Button>
                <Button as="a" href="#ficha-tecnica" variant="secondary" size="lg">
                  Ver ficha técnica
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="white">
        <SectionHeader eyebrow="Sobre o studio" title={`Como é morar no ${studio.name}`} />
        <Reveal className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">
          {studio.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </Section>

      <Section tone="cream">
        <SectionHeader
          eyebrow="Galeria"
          title="Cada detalhe do studio"
          description="Clique em qualquer foto para ampliar e navegar."
        />
        <div className="mt-10">
          <StudioGallery images={studio.gallery} />
        </div>
      </Section>

      <Section id="ficha-tecnica" tone="white">
        <SectionHeader
          eyebrow="Ficha técnica"
          title="Tudo o que vem no studio"
          description="Itens e condições confirmados pela equipe no momento da proposta."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studio.specs.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 60}
              className="rounded-card border border-line bg-cream/60 p-6"
            >
              <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeader
          eyebrow="Planta baixa"
          title="A distribuição dos ambientes"
          description="Layout ilustrativo. Confirme as medidas oficiais com a equipe."
        />
        <Reveal className="mt-10 max-w-md">
          <SmartImage
            src={studio.floorPlan.src}
            alt={studio.floorPlan.alt}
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
