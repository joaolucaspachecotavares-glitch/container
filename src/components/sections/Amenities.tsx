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
        description="Espaços e serviços do condomínio para deixar a rotina mais prática e tranquila."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
