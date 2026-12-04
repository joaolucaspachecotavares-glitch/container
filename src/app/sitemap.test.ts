import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const entries = sitemap();

  it("lists every page in the three languages, never under /pt", () => {
    const urls = entries.map((e) => e.url);
    for (const path of ["", "/studios/studio-20m2", "/politica-de-privacidade", "/termos-de-uso"]) {
      expect(urls).toContain(`${siteConfig.url}${path}`);
      expect(urls).toContain(`${siteConfig.url}/es${path}`);
      expect(urls).toContain(`${siteConfig.url}/en${path}`);
    }
    expect(urls).toHaveLength(12);
    expect(urls.some((u) => u.includes("/pt/") || u.endsWith("/pt"))).toBe(false);
    expect(urls.some((u) => /studio-compacto|studio-duo/.test(u))).toBe(false);
  });

  it("gives each entry its language alternates", () => {
    const es = entries.find((e) => e.url === `${siteConfig.url}/es/studios/studio-20m2`);
    expect(es?.alternates?.languages).toEqual({
      "pt-BR": `${siteConfig.url}/studios/studio-20m2`,
      es: `${siteConfig.url}/es/studios/studio-20m2`,
      en: `${siteConfig.url}/en/studios/studio-20m2`,
      "x-default": `${siteConfig.url}/studios/studio-20m2`,
    });
  });
});
