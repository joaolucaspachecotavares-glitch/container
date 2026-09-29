import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { studios } from "@/data/studios";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...studios.map((studio) => ({
      url: `${siteConfig.url}/studios/${studio.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
