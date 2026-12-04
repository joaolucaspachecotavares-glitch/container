import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/locales";
import { HOME_SEO, STUDIO_SEO, pageAlternates, pageMetadata } from "./seo";

const FORBIDDEN = /alug|loca[çc][aã]o|alquil|\brent|rentab|retorno|renda|valoriz|ganhe|lucro/i;

describe("pageAlternates", () => {
  it("gives each page its own canonical and the three languages plus x-default", () => {
    expect(pageAlternates("es", "/studios/studio-20m2")).toEqual({
      canonical: "/es/studios/studio-20m2",
      languages: {
        "pt-BR": "/studios/studio-20m2",
        es: "/es/studios/studio-20m2",
        en: "/en/studios/studio-20m2",
        "x-default": "/studios/studio-20m2",
      },
    });
    expect(pageAlternates("pt", "/").canonical).toBe("/");
    expect(pageAlternates("en", "/").canonical).toBe("/en");
  });
});

describe("pageMetadata", () => {
  it("sets the language-specific social image and locale", () => {
    const meta = pageMetadata("es", "/", HOME_SEO.es);
    expect(meta.openGraph).toMatchObject({ locale: "es_AR", url: "/es", images: [{ url: "/og/es" }] });
    expect(meta.alternates?.canonical).toBe("/es");
    expect(meta.twitter).toMatchObject({ images: ["/og/es"] });
  });
});

describe("textos de SEO", () => {
  it.each(LOCALES)("%s: buying intent and place, sale prices, no rental or return talk", (locale) => {
    for (const seo of [HOME_SEO[locale], STUDIO_SEO[locale]]) {
      expect(seo.title).toMatch(/Ingleses/);
      expect(seo.description).toMatch(/Florianópolis/);
      expect(seo.description).toMatch(/R\$ 120[.,]000/);
      expect(seo.description).toMatch(/R\$ 40[.,]000/);
      expect(`${seo.title} ${seo.description}`).not.toMatch(FORBIDDEN);
    }
  });

  it("says 'for sale' in each language", () => {
    expect(HOME_SEO.pt.title).toMatch(/à venda/);
    expect(HOME_SEO.es.title).toMatch(/en venta/);
    expect(HOME_SEO.en.title).toMatch(/for sale/);
  });
});
