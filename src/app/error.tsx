"use client";

import { useEffect } from "react";
import { MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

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
          Algo deu errado
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Não conseguimos carregar esta página
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
          Foi um problema do nosso lado, não seu. Tente novamente em alguns
          segundos ou fale com a equipe pelo WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Tentar novamente
          </Button>
          <Button
            as="a"
            href={buildWhatsAppUrl(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </Button>
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-ink-soft">Código do erro: {error.digest}</p>
        )}
      </Container>
    </main>
  );
}
