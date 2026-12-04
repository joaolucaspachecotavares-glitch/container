import { describe, expect, it } from "vitest";
import { config } from "./middleware";

// O matcher do Next é uma expressão de caminho; para estes padrões simples ela vale como RegExp inteira.
const runs = (path: string) => config.matcher.some((pattern) => new RegExp(`^${pattern}$`).test(path));

describe("middleware matcher", () => {
  it("runs on the site pages and the admin", () => {
    for (const path of ["/", "/es", "/studios/studio-20m2", "/pt/termos-de-uso", "/admin", "/admin/leads"]) {
      expect(runs(path), path).toBe(true);
    }
  });

  it("skips Next files, the API, the social images, Vercel beacons and any file", () => {
    for (const path of [
      "/_next/static/chunks/app.js",
      "/api/lead",
      "/og/es",
      "/_vercel/insights/view",
      "/_vercel/speed-insights/vitals",
      "/sitemap.xml",
      "/robots.txt",
      "/images/brand/box-living-logo-studios.webp",
    ]) {
      expect(runs(path), path).toBe(false);
    }
  });
});
