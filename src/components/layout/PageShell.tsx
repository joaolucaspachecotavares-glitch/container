import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { SkipLink } from "./SkipLink";

/** Estrutura das paginas internas: link de acessibilidade, cabecalho, rodape e WhatsApp. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />

      <Header />
      <main id="conteudo">
        <span id="top" aria-hidden="true" />
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
