import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { faqItems } from "@/data/faq";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function Faq() {
  return (
    <Section id="faq" tone="cream">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow="FAQ"
            title="Perguntas frequentes"
            description="Nao encontrou o que procurava? A equipe responde tudo pelo WhatsApp."
          />
          <Button
            as="a"
            href={buildWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="mt-6"
          >
            Falar com a equipe
          </Button>
        </div>

        <Reveal>
          <Accordion items={faqItems} />
        </Reveal>
      </div>
    </Section>
  );
}
