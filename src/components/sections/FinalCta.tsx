import { MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { InterestForm } from "@/components/forms/InterestForm";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <Section id="contato" tone="white">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            Vamos conversar
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Seu proximo espaco pode caber perfeitamente na sua vida
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Consulte disponibilidade, tire duvidas e agende uma visita. O jeito
            mais rapido de falar com a gente e pelo WhatsApp.
          </p>

          <Button
            as="a"
            href={buildWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-6"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar no WhatsApp
          </Button>

          <p className="mt-4 text-sm text-ink-soft">
            Prefere deixar seus dados? Preencha o formulario ao lado.
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="rounded-card border border-line bg-cream/50 p-6 shadow-soft sm:p-8"
        >
          <InterestForm />
        </Reveal>
      </div>
    </Section>
  );
}
