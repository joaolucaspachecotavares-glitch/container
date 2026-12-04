import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { LOCALES, isLocale } from "@/i18n/locales";
import { HOME_SEO } from "@/lib/seo";
import { salesSummary } from "@/lib/sales/present";

/**
 * Imagem social (Open Graph / Twitter) de cada idioma: /og/pt, /og/es, /og/en.
 * Gerada no build. O título é o da busca, sem a marca no fim; o preço vem de
 * `SALE_PRICES`, então muda sozinho quando o preço mudar.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  const headline = HOME_SEO[locale].title.split(" | ")[0];
  const { from, whole } = salesSummary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#384a2c",
          color: "#f4f0e6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, backgroundColor: "#c99a5b" }} />
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: 1 }}>{siteConfig.name.toUpperCase()}</span>
        </div>

        <span style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>{headline}</span>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 36, fontWeight: 700, color: "#dcc39a" }}>{from}</span>
          <span style={{ fontSize: 26, color: "#d9d3c2" }}>{whole}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
