import { describe, expect, it } from "vitest";
import { localePath, routeLocale, stripLocale, switchLocalePath } from "./paths";

describe("localePath", () => {
  it("keeps Portuguese without a prefix", () => {
    expect(localePath("pt", "/")).toBe("/");
    expect(localePath("pt", "/studios/studio-20m2")).toBe("/studios/studio-20m2");
  });

  it("prefixes Spanish and English", () => {
    expect(localePath("es", "/")).toBe("/es");
    expect(localePath("en", "/studios/studio-20m2")).toBe("/en/studios/studio-20m2");
  });

  it("keeps an anchor on the page", () => {
    expect(localePath("es", "/#faq")).toBe("/es#faq");
    expect(localePath("pt", "/#faq")).toBe("/#faq");
    expect(localePath("en", "/termos-de-uso#cookies")).toBe("/en/termos-de-uso#cookies");
  });
});

describe("stripLocale", () => {
  it("reads the locale from the first segment only", () => {
    expect(stripLocale("/es/studios/studio-20m2")).toEqual({ locale: "es", path: "/studios/studio-20m2" });
    expect(stripLocale("/en")).toEqual({ locale: "en", path: "/" });
    expect(stripLocale("/pt/termos-de-uso")).toEqual({ locale: "pt", path: "/termos-de-uso" });
    expect(stripLocale("/")).toEqual({ locale: "pt", path: "/" });
  });

  it("does not mistake a word that starts with es/en for the locale", () => {
    expect(stripLocale("/espaco")).toEqual({ locale: "pt", path: "/espaco" });
    expect(stripLocale("/english")).toEqual({ locale: "pt", path: "/english" });
  });
});

describe("switchLocalePath", () => {
  it("keeps the same page in the other language", () => {
    expect(switchLocalePath("/studios/studio-20m2", "es")).toBe("/es/studios/studio-20m2");
    expect(switchLocalePath("/es/studios/studio-20m2", "en")).toBe("/en/studios/studio-20m2");
    expect(switchLocalePath("/en", "pt")).toBe("/");
    expect(switchLocalePath("/pt/termos-de-uso", "es")).toBe("/es/termos-de-uso");
  });
});

describe("routeLocale", () => {
  it("serves Portuguese at the unprefixed URL (internal rewrite)", () => {
    expect(routeLocale("/")).toEqual({ action: "rewrite", path: "/pt" });
    expect(routeLocale("/studios/studio-20m2")).toEqual({ action: "rewrite", path: "/pt/studios/studio-20m2" });
    expect(routeLocale("/espaco")).toEqual({ action: "rewrite", path: "/pt/espaco" });
  });

  it("sends /pt and /pt/... to the unprefixed URL, so there is no duplicate", () => {
    expect(routeLocale("/pt")).toEqual({ action: "redirect", path: "/" });
    expect(routeLocale("/pt/studios/studio-20m2")).toEqual({ action: "redirect", path: "/studios/studio-20m2" });
  });

  it("lets /es and /en through", () => {
    expect(routeLocale("/es")).toEqual({ action: "next" });
    expect(routeLocale("/en/studios/studio-20m2")).toEqual({ action: "next" });
  });

  it("never touches the admin, the API, the social image or the SEO files", () => {
    for (const path of ["/admin", "/admin/leads", "/api/lead", "/og/es", "/sitemap.xml", "/robots.txt", "/icon.svg"]) {
      expect(routeLocale(path), path).toEqual({ action: "next" });
    }
  });

  it("leaves the Vercel Analytics and Speed Insights beacons alone", () => {
    for (const path of ["/_vercel/insights/view", "/_vercel/speed-insights/vitals"]) {
      expect(routeLocale(path), path).toEqual({ action: "next" });
    }
  });
});
