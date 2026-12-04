import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/config/site";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { DEFAULT_LOCALE, LOCALES, LOCALE_HTML_LANG, isLocale } from "@/i18n/locales";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_SEO, pageMetadata } from "@/lib/seo";
import { organizationLd } from "@/lib/structured-data";
import { manrope } from "../fonts";
import "../globals.css";

/** Uma versao estatica de cada pagina por idioma: /, /es, /en (pt sem prefixo, pelo middleware). */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** Metadata comum do site; título, descrição, hreflang e imagem social são do idioma. */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return {
    metadataBase: new URL(siteConfig.url),
    ...pageMetadata(locale, "/", HOME_SEO[locale]),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    category: "real estate",
  };
}

export const viewport: Viewport = {
  themeColor: "#f4f0e6",
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={LOCALE_HTML_LANG[locale]} className={manrope.variable}>
      <body className="font-sans antialiased">
        <LocaleProvider locale={locale}>
          {children}
          <CookieConsent />
        </LocaleProvider>
        <JsonLd data={organizationLd()} />
        {/* Metricas anonimas, sem cookies. Ative em Vercel -> Analytics / Speed Insights. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
