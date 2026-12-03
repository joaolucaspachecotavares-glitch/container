import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como a ${siteConfig.name} coleta, usa e protege seus dados pessoais, conforme a LGPD.`,
  alternates: { canonical: siteConfig.privacyPolicyUrl },
};

/*
 * REVISAR: texto-base elaborado a partir do funcionamento real do site.
 * Precisa ser revisado por um advogado e ter os dados de `siteConfig.legal`
 * preenchidos antes de ser considerado oficial.
 *
 * O texto visivel fica em PrivacyPolicyContent (cliente), porque depende do idioma
 * escolhido pelo visitante. Metadata fica em portugues.
 */
export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
