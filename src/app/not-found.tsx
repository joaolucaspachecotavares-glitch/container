import type { Metadata } from "next";
import Link from "next/link";
import { manrope } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

/**
 * 404 de caminhos fora das paginas por idioma (o middleware manda todo o resto para
 * app/[locale], que tem o proprio 404 traduzido). Renderiza o proprio <html>.
 */
export default function RootNotFound() {
  return (
    <html lang="pt-BR" className={manrope.variable}>
      <body className="flex min-h-screen items-center justify-center bg-cream p-6 font-sans text-ink antialiased">
        <main className="text-center">
          <h1 className="text-3xl font-semibold">Página não encontrada</h1>
          <p className="mt-4">
            <Link href="/" className="font-semibold text-olive underline underline-offset-4">
              Voltar para a página inicial
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
