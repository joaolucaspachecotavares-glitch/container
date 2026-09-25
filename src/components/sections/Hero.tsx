import { Sofa, Lightbulb, Recycle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const highlights = [
  { icon: Sofa, label: "Mobiliado" },
  { icon: Lightbulb, label: "Design inteligente" },
  { icon: Recycle, label: "Construcao sustentavel" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Morar bem pode ser mais simples
            </p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Um novo jeito de morar. Compacto, completo e sustentavel.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Studios mobiliados feitos a partir de containers, com design
              inteligente, conforto e praticidade para acompanhar o seu ritmo.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              as="a"
              href={buildWhatsAppUrl(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Consultar disponibilidade
            </Button>
            <Button as="a" href="#studios" variant="secondary" size="lg">
              Conhecer os studios
            </Button>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-olive/10 text-olive">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative">
            <SmartImage
              src="/images/containers/hero-container.webp"
              alt="Fachada dos studios Box Living construidos a partir de containers, iluminada ao entardecer e integrada ao paisagismo."
              ratio="16/10"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="shadow-soft-lg"
              placeholderLabel="hero-container.webp"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-card border border-line bg-surface px-5 py-4 shadow-soft sm:block">
              <p className="text-xs font-medium uppercase tracking-widest text-ink-soft">
                Box Living
              </p>
              <p className="text-sm font-semibold text-ink">
                Studios prontos para morar
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
