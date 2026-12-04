import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { studios } from "@/data/studios";
import { LOCALES } from "@/i18n/locales";
import { pageAlternates } from "@/lib/seo";

/** Cada página nos três idiomas, com a lista das versões (hreflang) em cada entrada. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const absolute = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

  const pages: Array<{ path: string; changeFrequency: "monthly" | "yearly"; priority: number }> = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    ...studios.map((studio) => ({ path: `/studios/${studio.id}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...[siteConfig.privacyPolicyUrl, siteConfig.termsUrl].map((path) => ({
      path,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  return pages.flatMap((page) =>
    LOCALES.map((locale) => {
      const { canonical, languages } = pageAlternates(locale, page.path);
      return {
        url: absolute(canonical),
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, absolute(path)])),
        },
      };
    }),
  );
}
