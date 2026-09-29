import { Section, SectionHeader } from "@/components/ui/Section";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { processSteps } from "@/data/process";
import { siteConfig } from "@/config/site";

export function Process() {
  if (!siteConfig.features.showBeforeAfter) return null;

  return (
    <Section id="processo" tone="cream">
      <SectionHeader
        eyebrow="Do container ao lar"
        title="Como um container vira um studio"
        description="Três etapas de uma transformação modular, planejada para aproveitar o que já existe."
      />

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {processSteps.map((step, index) => (
          <Reveal
            key={step.step}
            delay={index * 80}
            as="li"
            className="overflow-hidden rounded-card border border-line bg-surface shadow-soft"
          >
            {step.video ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line/60">
                <AutoplayVideo
                  src={step.video}
                  poster={step.image}
                  label={step.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            ) : (
              <SmartImage
                src={step.image}
                alt={step.imageAlt}
                ratio="4/3"
                sizes="(min-width: 768px) 32vw, 100vw"
              />
            )}
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                {step.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
