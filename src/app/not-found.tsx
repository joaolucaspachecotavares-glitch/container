import type { Metadata } from "next";
import { Compass, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-cream pt-32 pb-20 sm:pt-40 lg:pb-28">
        <Container className="max-w-2xl text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-olive/10 text-olive">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            Erro 404
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Esta página não existe (ou mudou de endereço)
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            O link pode estar incompleto ou o conteúdo foi atualizado. Que tal
            voltar para a página inicial ou conhecer os studios disponíveis?
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as="a" href="/" size="lg">
              Ir para a página inicial
            </Button>
            <Button as="a" href="/#studios" variant="secondary" size="lg">
              Ver os studios
            </Button>
          </div>
          <a
            href={buildWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-olive underline-offset-4 hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ou fale com a gente no WhatsApp
          </a>
        </Container>
      </section>
    </PageShell>
  );
}
