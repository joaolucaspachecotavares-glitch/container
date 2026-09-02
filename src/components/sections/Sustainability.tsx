import { Recycle, Boxes, Layers, Sprout } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: Recycle,
    title: "Reaproveitamento estrutural",
    description:
      "A estrutura do container e reaproveitada e adaptada, em vez de ser descartada.",
  },
  {
    icon: Boxes,
    title: "Construcao modular",
    description:
      "A montagem modular organiza as etapas da obra e reduz improviso no canteiro.",
  },
  {
    icon: Layers,
    title: "Planejamento contra desperdicio",
    description:
      "Os cortes e acabamentos sao planejados para aproveitar melhor os materiais.",
  },
  {
    icon: Sprout,
    title: "Melhorias em evolucao",
    description:
      "Solucoes adicionais de eficiencia podem ser incorporadas e serao informadas pelo cliente.",
  },
];

export function Sustainability() {
  return (
    <Section id="sustentabilidade" tone="olive">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Sustentabilidade"
            title="Sustentavel de um jeito honesto"
            description="Sem promessas vazias. Aqui esta o que a construcao modular com containers realmente representa."
            tone="light"
          />
          <p className="mt-6 text-sm leading-relaxed text-cream/70">
            Nao divulgamos percentuais de reducao, neutralidade de carbono ou
            certificacoes sem evidencia. Quando esses dados existirem e forem
            verificados, eles aparecerao aqui.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title}
                delay={index * 60}
                className="rounded-card border border-cream/15 bg-cream/5 p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream/10 text-cream">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-base font-semibold text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                  {pillar.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
