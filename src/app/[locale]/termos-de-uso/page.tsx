import type { Metadata } from "next";
import { TermsContent } from "@/components/legal/TermsContent";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: `Condições de uso do site da ${siteConfig.name}.`,
  alternates: { canonical: siteConfig.termsUrl },
};

/*
 * REVISAR: texto-base. Precisa ser revisado por um advogado e ter os dados de
 * `siteConfig.legal` preenchidos antes de ser considerado oficial.
 *
 * O texto visivel fica em TermsContent (cliente), porque depende do idioma
 * escolhido pelo visitante. Metadata fica em portugues.
 */
export default function TermsPage() {
  return <TermsContent />;
}
