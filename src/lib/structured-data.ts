import { siteConfig } from "@/config/site";
import { condoUnits } from "@/data/aerial-map";
import { faqItems } from "@/data/faq";
import type { Locale } from "@/i18n/locales";
import { LOCALE_HTML_LANG } from "@/i18n/locales";
import { localePath } from "@/i18n/paths";
import { HOME_SEO } from "@/lib/seo";

/**
 * Dados estruturados (schema.org) das páginas. Só fatos do empreendimento: sem
 * avaliações, notas ou depoimentos inventados.
 */

const CONTEXT = "https://schema.org";

/** URL absoluta da página `path` no idioma. */
function absoluteUrl(locale: Locale, path: string, site: string): string {
  const p = localePath(locale, path);
  return p === "/" ? site : `${site}${p}`;
}

export function organizationLd(site: string = siteConfig.url) {
  return {
    "@context": CONTEXT,
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legal.companyName as string,
    url: site,
    logo: `${site}/images/brand/box-living-logo-studios.webp`,
    email: siteConfig.contact.email,
    sameAs: [siteConfig.social.instagram],
  };
}

export function condoLd(locale: Locale, site: string = siteConfig.url) {
  const { condo } = siteConfig;
  return {
    "@context": CONTEXT,
    "@type": "ApartmentComplex",
    name: siteConfig.name,
    description: HOME_SEO[locale].description,
    url: absoluteUrl(locale, "/", site),
    inLanguage: LOCALE_HTML_LANG[locale],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${condo.street} – ${condo.neighborhood}`,
      addressLocality: condo.city,
      addressRegion: condo.region,
      postalCode: condo.postalCode,
      addressCountry: condo.country,
    },
    numberOfAccommodationUnits: condoUnits.length,
  };
}

export function faqLd(locale: Locale) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    inLanguage: LOCALE_HTML_LANG[locale],
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question[locale],
      acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
    })),
  };
}

export function breadcrumbLd(locale: Locale, items: Array<{ name: string; path: string }>, site: string = siteConfig.url) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path, site),
    })),
  };
}

/** JSON para um <script type="application/ld+json">: `<` escapado, o texto não fecha a tag. */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
