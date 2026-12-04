import type { Metadata } from "next";
import { TermsContent } from "@/components/legal/TermsContent";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/locales";
import { TERMS_SEO, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return pageMetadata(locale, siteConfig.termsUrl, TERMS_SEO[locale]);
}

/*
 * REVISAR: texto-base. Precisa ser revisado por um advogado e ter os dados de
 * `siteConfig.legal` preenchidos antes de ser considerado oficial.
 *
 * O texto visivel fica em TermsContent (cliente), no idioma da URL.
 */
export default function TermsPage() {
  return <TermsContent />;
}
