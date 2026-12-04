import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/locales";
import { PRIVACY_SEO, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return pageMetadata(locale, siteConfig.privacyPolicyUrl, PRIVACY_SEO[locale]);
}

/*
 * REVISAR: texto-base elaborado a partir do funcionamento real do site.
 * Precisa ser revisado por um advogado e ter os dados de `siteConfig.legal`
 * preenchidos antes de ser considerado oficial.
 *
 * O texto visivel fica em PrivacyPolicyContent (cliente), no idioma da URL.
 */
export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
