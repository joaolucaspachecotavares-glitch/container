import type { Metadata } from "next";
import { NotFoundContent } from "@/components/errors/NotFoundContent";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

/* O texto visivel fica em NotFoundContent (cliente), para acompanhar o idioma escolhido. */
export default function NotFound() {
  return <NotFoundContent />;
}
