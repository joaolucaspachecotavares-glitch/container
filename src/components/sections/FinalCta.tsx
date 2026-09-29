import { MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function FinalCta({
  whatsAppMessage = defaultWhatsAppMessage,
}: {
  /** Mensagem pre-preenchida do WhatsApp (ex.: especifica de um studio). */
  whatsAppMessage?: string;
}) {
  return (
    <Section id="contato" tone="white">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          Vamos conversar
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Seu próximo espaço pode caber perfeitamente na sua vida
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
          Consulte disponibilidade, tire dúvidas e agende uma visita. O jeito
          mais rápido de falar com a gente é pelo WhatsApp.
        </p>

        <a
          href={buildWhatsAppUrl(whatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-pill bg-olive px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-olive-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Falar no WhatsApp
        </a>

        <p className="mt-4 text-sm text-ink-soft">
          Atendimento de segunda a sábado. Resposta em até um dia útil.
        </p>
      </Reveal>
    </Section>
  );
}
