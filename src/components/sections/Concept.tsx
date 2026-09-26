import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

export function Concept() {
  return (
    <Section id="conceito" tone="white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SmartImage
            src="/images/containers/conceito-vista-geral.webp"
            alt="Vista geral do projeto Box Living, com studios em containers, jardim central, unidades superiores e estacionamento."
            ratio="5/7"
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="shadow-soft"
            placeholderLabel="conceito-vista-geral.webp"
          />
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            O conceito Box Living
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Menos excesso. Mais espaco para viver.
          </h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-soft">
            <p>
              A arquitetura modular parte de uma estrutura que ja existe: o
              container. A partir dela, cada studio ganha isolamento, aberturas
              bem posicionadas, instalacoes completas e acabamento pensado para
              o dia a dia.
            </p>
            <p>
              O resultado nao lembra um container. Lembra um lar: iluminacao
              natural, materiais quentes, marcenaria sob medida e ambientes que
              funcionam de verdade em poucos metros quadrados.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Estrutura reaproveitada e adaptada",
              "Montagem modular e organizada",
              "Conforto termico e acustico no projeto",
              "Acabamento contemporaneo e acolhedor",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-medium text-ink"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-terracotta"
                />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
