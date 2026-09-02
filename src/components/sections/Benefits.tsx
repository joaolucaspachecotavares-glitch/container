import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/data/benefits";

export function Benefits() {
  return (
    <Section id="beneficios" tone="cream">
      <SectionHeader
        eyebrow="Beneficios"
        title="O que voce ganha morando na Box Living"
        description="Vantagens concretas do primeiro dia: um espaco pronto, planejado e facil de manter."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <Reveal
              key={benefit.title}
              delay={index * 60}
              className="h-full rounded-card border border-line bg-surface p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-olive/10 text-olive">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {benefit.description}
              </p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
