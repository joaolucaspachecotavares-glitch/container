import { describe, expect, it } from "vitest";
import { faqItems } from "@/data/faq";
import { breadcrumbLd, condoLd, faqLd, jsonLdHtml, organizationLd } from "./structured-data";

const SITE = "https://example.test";

describe("organizationLd", () => {
  it("names the brand and the company, without ratings", () => {
    const ld = organizationLd(SITE);
    expect(ld).toMatchObject({ "@type": "Organization", name: "Box Living Studios", url: SITE });
    expect(typeof ld.legalName).toBe("string");
    expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|review/i);
  });
});

describe("condoLd", () => {
  it("is the condominium with its full address", () => {
    const ld = condoLd("pt", SITE);
    expect(ld["@type"]).toBe("ApartmentComplex");
    expect(ld.address).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Servidão Maria Reis Silva, 49 – Ingleses",
      addressLocality: "Florianópolis",
      addressRegion: "SC",
      postalCode: "88058-091",
      addressCountry: "BR",
    });
    expect(ld.numberOfAccommodationUnits).toBe(16);
    expect(condoLd("en", SITE).url).toBe(`${SITE}/en`);
    expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|review/i);
  });
});

describe("faqLd", () => {
  it("has every question of the page, in the page language", () => {
    const ld = faqLd("es");
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity).toHaveLength(faqItems.length);
    expect(ld.mainEntity[0]).toEqual({
      "@type": "Question",
      name: faqItems[0].question.es,
      acceptedAnswer: { "@type": "Answer", text: faqItems[0].answer.es },
    });
  });
});

describe("breadcrumbLd", () => {
  it("lists the pages with absolute URLs in the page language", () => {
    const ld = breadcrumbLd(
      "es",
      [
        { name: "Inicio", path: "/" },
        { name: "Studio 20 m²", path: "/studios/studio-20m2" },
      ],
      SITE,
    );
    expect(ld.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE}/es` },
      { "@type": "ListItem", position: 2, name: "Studio 20 m²", item: `${SITE}/es/studios/studio-20m2` },
    ]);
  });
});

describe("jsonLdHtml", () => {
  it("cannot close the script tag, whatever the text says", () => {
    const html = jsonLdHtml({ name: "</script><script>alert(1)</script>" });
    expect(html).not.toContain("</script>");
    expect(html).not.toContain("<");
    expect(JSON.parse(html)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});
