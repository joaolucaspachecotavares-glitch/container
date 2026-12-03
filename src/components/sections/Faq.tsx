"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { faqItems } from "@/data/faq";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  eyebrow: { pt: "FAQ", es: "FAQ", en: "FAQ" },
  title: {
    pt: "Perguntas frequentes",
    es: "Preguntas frecuentes",
    en: "Frequently asked questions",
  },
  description: {
    pt: "Não encontrou o que procurava? A equipe responde tudo pelo WhatsApp.",
    es: "¿No encontraste lo que buscabas? El equipo responde todo por WhatsApp.",
    en: "Didn't find what you were looking for? Our team answers everything on WhatsApp.",
  },
  contact: {
    pt: "Falar com a equipe",
    es: "Hablar con el equipo",
    en: "Talk to the team",
  },
} satisfies Record<string, L10n>;

export function Faq() {
  const { t } = useLocale();
  const items = faqItems.map((item) => ({
    question: t(item.question),
    answer: t(item.answer),
  }));

  return (
    <Section id="faq" tone="cream">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow={t(COPY.eyebrow)}
            title={t(COPY.title)}
            description={t(COPY.description)}
          />
          <Button
            as="a"
            href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="mt-6"
          >
            {t(COPY.contact)}
          </Button>
        </div>

        <Reveal>
          <Accordion items={items} />
        </Reveal>
      </div>
    </Section>
  );
}
