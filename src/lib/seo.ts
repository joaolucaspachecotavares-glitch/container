import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SALE_PRICES } from "@/data/inventory";
import { LOCALES, LOCALE_HTML_LANG, type Locale } from "@/i18n/locales";
import { localePath } from "@/i18n/paths";
import { formatBRL } from "@/lib/sales/present";

/**
 * Textos de busca e de compartilhamento por idioma, e o canonical/hreflang de cada
 * página. Preços vêm de `SALE_PRICES`; só fatos do produto, sem promessa de ganho.
 */

export interface SeoText {
  title: string;
  description: string;
}

/** Locale do Open Graph de cada idioma. */
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", es: "es_AR", en: "en_US" };

const whole = (locale: Locale) => formatBRL(SALE_PRICES.whole, locale);
const share = (locale: Locale) => formatBRL(SALE_PRICES.share, locale);

export const HOME_SEO: Record<Locale, SeoText> = {
  pt: {
    title: "Studios container à venda em Ingleses, Florianópolis | Box Living",
    description: `Studio de 20 m² em condomínio de containers em Ingleses, Florianópolis/SC. Unidade inteira por ${whole("pt")}, em até 3x, ou cota de ${share("pt")} à vista. Mapa com a situação de cada unidade.`,
  },
  es: {
    title: "Monoambientes container en venta en Ingleses, Florianópolis | Box Living",
    description: `Monoambiente de 20 m² en un condominio de contenedores en Ingleses, Florianópolis (Brasil). Unidad entera por ${whole("es")}, hasta en 3 pagos, o fracción de ${share("es")} al contado. Mapa con la situación de cada unidad.`,
  },
  en: {
    title: "Container studios for sale in Ingleses, Florianópolis | Box Living",
    description: `20 m² studio in a container condominium in Ingleses, Florianópolis, Brazil. Whole unit for ${whole("en")}, in up to 3 instalments, or a ${share("en")} share paid in full. Map with the status of every unit.`,
  },
};

export const STUDIO_SEO: Record<Locale, SeoText> = {
  pt: {
    title: "Studio 20 m² à venda em Ingleses, Florianópolis | Box Living",
    description: `Studio de 20 m² feito de container, em condomínio em Ingleses, Florianópolis/SC. ${whole("pt")} a unidade inteira, em até 3x, ou ${share("pt")} a cota, à vista, com até ${SALE_PRICES.sharesTotal} cotistas por unidade.`,
  },
  es: {
    title: "Monoambiente de 20 m² en venta en Ingleses, Florianópolis | Box Living",
    description: `Monoambiente de 20 m² hecho con un contenedor, en un condominio en Ingleses, Florianópolis (Brasil). ${whole("es")} la unidad entera, hasta en 3 pagos, o ${share("es")} la fracción, al contado, con hasta ${SALE_PRICES.sharesTotal} copropietarios por unidad.`,
  },
  en: {
    title: "20 m² studio for sale in Ingleses, Florianópolis | Box Living",
    description: `20 m² studio built from a container, in a condominium in Ingleses, Florianópolis, Brazil. ${whole("en")} for the whole unit, in up to 3 instalments, or ${share("en")} a share, paid in full, with up to ${SALE_PRICES.sharesTotal} co-owners per unit.`,
  },
};

export const PRIVACY_SEO: Record<Locale, SeoText> = {
  pt: {
    title: "Política de privacidade | Box Living",
    description: `Como a ${siteConfig.name} coleta, usa e protege seus dados pessoais, conforme a LGPD.`,
  },
  es: {
    title: "Política de privacidad | Box Living",
    description: `Cómo ${siteConfig.name} recopila, usa y protege los datos personales, conforme a la LGPD (ley brasileña de protección de datos).`,
  },
  en: {
    title: "Privacy policy | Box Living",
    description: `How ${siteConfig.name} collects, uses and protects personal data under the LGPD (Brazil's data protection law).`,
  },
};

export const TERMS_SEO: Record<Locale, SeoText> = {
  pt: { title: "Termos de uso | Box Living", description: `Condições de uso do site da ${siteConfig.name}.` },
  es: { title: "Términos de uso | Box Living", description: `Condiciones de uso del sitio de ${siteConfig.name}.` },
  en: { title: "Terms of use | Box Living", description: `Terms of use of the ${siteConfig.name} website.` },
};

/** Canonical da página no idioma, e a mesma página nos três idiomas (x-default = pt). */
export function pageAlternates(locale: Locale, path: string) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LOCALE_HTML_LANG[l]] = localePath(l, path);
  languages["x-default"] = localePath("pt", path);
  return { canonical: localePath(locale, path), languages };
}

/** Metadata completa de uma página: título, descrição, hreflang e imagem social do idioma. */
export function pageMetadata(locale: Locale, path: string, seo: SeoText): Metadata {
  const image = `/og/${locale}`;
  const alternates = pageAlternates(locale, path);
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      url: alternates.canonical,
      title: seo.title,
      description: seo.description,
      images: [{ url: image, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}
