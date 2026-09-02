import { Info } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { amenities } from "@/data/amenities";
import { siteConfig } from "@/config/site";

export function Amenities() {
  if (!siteConfig.features.showAmenities) return null;

  return (
    <Section id="comodidades" tone="white">
      <SectionHeader
        eyebrow="Comodidades"
        title="Estrutura pensada para o dia a dia"
        description="A lista final de comodidades esta em definicao. Confirme com a equipe o que ja esta garantido no seu contrato."
      />

      <div
        className="mt-6 inline-flex items-start gap-2 rounded-card border border-terracotta/30 bg-terracotta/5 px-4 py-3 text-sm text-ink-soft"
        role="note"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
        <span>
          Itens ilustrativos, sujeitos a confirmacao. Nada nesta lista deve ser
          considerado definitivo antes do aval da Box Living.
        </span>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {amenities.map((amenity, index) => {
          const Icon = amenity.icon;
          return (
            <Reveal
              key={amenity.label}
              delay={index * 40}
              className="rounded-card border border-line bg-cream/60 p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-olive/10 text-olive">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink">{amenity.label}</p>
              {amenity.detail && (
                <p className="mt-1 text-xs text-ink-soft">{amenity.detail}</p>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
