import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/config/site";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { LOCALES, LOCALE_HTML_LANG, isLocale } from "@/i18n/locales";
import { manrope } from "../fonts";
import "../globals.css";

/** Uma versao estatica de cada pagina por idioma: /, /es, /en (pt sem prefixo, pelo middleware). */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Studios mobiliados feitos de container para alugar`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "studio para alugar",
    "container residencial",
    "studio mobiliado",
    "aluguel de studio",
    "casa container",
    "moradia sustentável",
    "Box Living Studios",
  ],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Um novo jeito de morar`,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - studios mobiliados feitos de container`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Um novo jeito de morar`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  category: "real estate",
};

export const viewport: Viewport = {
  themeColor: "#f4f0e6",
  colorScheme: "light",
};

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    email: siteConfig.contact.email || undefined,
    sameAs: [siteConfig.social.instagram].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      // Apenas dados reais e disponiveis (nome, url, descricao, contato).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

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
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
        <JsonLd />
        {/* Metricas anonimas, sem cookies. Ative em Vercel -> Analytics / Speed Insights. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
