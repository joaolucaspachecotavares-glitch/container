"use client";

import { useEffect } from "react";
import { MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

const COPY = {
  label: { pt: "Algo deu errado", es: "Algo salió mal", en: "Something went wrong" },
  title: {
    pt: "Não conseguimos carregar esta página",
    es: "No pudimos cargar esta página",
    en: "We couldn't load this page",
  },
  body: {
    pt: "Foi um problema do nosso lado, não seu. Tente novamente em alguns segundos ou fale com a equipe pelo WhatsApp.",
    es: "Fue un problema de nuestro lado, no tuyo. Intenta de nuevo en unos segundos o habla con el equipo por WhatsApp.",
    en: "The problem was on our side, not yours. Please try again in a few seconds or contact our team on WhatsApp.",
  },
  retry: { pt: "Tentar novamente", es: "Intentar de nuevo", en: "Try again" },
  whatsApp: { pt: "Falar no WhatsApp", es: "Hablar por WhatsApp", en: "Message us on WhatsApp" },
  errorCode: { pt: "Código do erro:", es: "Código de error:", en: "Error code:" },
} satisfies Record<string, L10n>;

/**
 * Tela exibida quando uma pagina falha ao renderizar. O visitante pode tentar
 * de novo sem recarregar tudo, voltar ao inicio ou falar direto no WhatsApp.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  useEffect(() => {
    // O digest liga este erro ao log completo do servidor (Vercel -> Logs).
    console.error(
      JSON.stringify({ level: "error", event: "page.render_failed", digest: error.digest, error: error.message }),
    );
  }, [error]);

  return (
    <main className="flex min-h-screen items-center bg-cream py-20">
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          {t(COPY.label)}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(COPY.title)}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
          {t(COPY.body)}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t(COPY.retry)}
          </Button>
          <Button
            as="a"
            href={buildWhatsAppUrl(t(defaultWhatsAppMessage))}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {t(COPY.whatsApp)}
          </Button>
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-ink-soft">
            {t(COPY.errorCode)} {error.digest}
          </p>
        )}
      </Container>
    </main>
  );
}
