"use client";

import { MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "Vamos conversar", es: "Conversemos", en: "Let's talk" },
  title: {
    pt: "Seu próximo espaço pode caber perfeitamente na sua vida",
    es: "Tu próximo espacio puede encajar perfectamente en tu vida",
    en: "Your next space can fit perfectly into your life",
  },
  description: {
    pt: "Consulte disponibilidade, tire dúvidas e agende uma visita. O jeito mais rápido de falar com a gente é pelo WhatsApp.",
    es: "Consulta disponibilidad, resuelve tus dudas y agenda una visita. La forma más rápida de hablar con nosotros es por WhatsApp.",
    en: "Check availability, ask your questions and book a visit. The fastest way to reach us is on WhatsApp.",
  },
  cta: {
    pt: "Falar no WhatsApp",
    es: "Hablar por WhatsApp",
    en: "Chat on WhatsApp",
  },
  hours: {
    pt: "Atendimento de segunda a sábado. Resposta em até um dia útil.",
    es: "Atendemos de lunes a sábado. Respondemos en hasta un día hábil.",
    en: "We're open Monday to Saturday. We reply within one business day.",
  },
} satisfies Record<string, L10n>;

export function FinalCta({
  whatsAppMessage = defaultWhatsAppMessage,
}: {
  /** Mensagem pre-preenchida do WhatsApp (ex.: especifica de um studio). */
  whatsAppMessage?: L10n;
}) {
  const { t } = useLocale();

  return (
    <Section id="contato" tone="white">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          {t(COPY.eyebrow)}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(COPY.title)}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
          {t(COPY.description)}
        </p>

        <a
          href={buildWhatsAppUrl(t(whatsAppMessage))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-pill bg-olive px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-olive-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {t(COPY.cta)}
        </a>

        <p className="mt-4 text-sm text-ink-soft">
          {t(COPY.hours)}
        </p>
      </Reveal>
    </Section>
  );
}
