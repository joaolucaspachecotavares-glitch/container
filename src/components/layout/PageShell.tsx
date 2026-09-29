import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

/** Estrutura das paginas internas: link de acessibilidade, cabecalho, rodape e WhatsApp. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-olive-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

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
