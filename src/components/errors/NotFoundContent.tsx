"use client";

import { Compass, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const COPY = {
  errorLabel: { pt: "Erro 404", es: "Error 404", en: "Error 404" },
  title: {
    pt: "Esta página não existe (ou mudou de endereço)",
    es: "Esta página no existe (o cambió de dirección)",
    en: "This page doesn't exist (or has moved)",
  },
  body: {
    pt: "O link pode estar incompleto ou o conteúdo foi atualizado. Que tal voltar para a página inicial ou conhecer os studios disponíveis?",
    es: "Es posible que el enlace esté incompleto o que el contenido se haya actualizado. ¿Qué tal volver a la página de inicio o conocer los studios disponibles?",
    en: "The link may be incomplete or the content may have been updated. Why not go back to the home page or explore the available studios?",
  },
  goHome: {
    pt: "Ir para a página inicial",
    es: "Ir a la página de inicio",
    en: "Go to the home page",
  },
  seeStudios: { pt: "Ver os studios", es: "Ver los studios", en: "See the studios" },
  whatsApp: {
    pt: "Ou fale com a gente no WhatsApp",
    es: "O escríbenos por WhatsApp",
    en: "Or message us on WhatsApp",
  },
} satisfies Record<string, L10n>;

/** Conteudo da pagina 404 (cliente, para traduzir). O metadata fica em not-found.tsx. */
export function NotFoundContent() {
  const { t, href } = useLocale();

  return (
    <PageShell>
      <section className="bg-cream pt-32 pb-20 sm:pt-40 lg:pb-28">
        <Container className="max-w-2xl text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-olive/10 text-olive">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            {t(COPY.errorLabel)}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t(COPY.title)}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            {t(COPY.body)}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as="a" href={href("/")} size="lg">
              {t(COPY.goHome)}
            </Button>
            <Button as="a" href={href("/#studios")} variant="secondary" size="lg">
              {t(COPY.seeStudios)}
            </Button>
          </div>
          <a
            href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-olive underline-offset-4 hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {t(COPY.whatsApp)}
          </a>
        </Container>
      </section>
    </PageShell>
  );
}
