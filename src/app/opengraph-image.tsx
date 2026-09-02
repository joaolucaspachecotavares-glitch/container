import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} - studios mobiliados feitos de container`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagem social (Open Graph / Twitter) gerada em build.
 * Para usar uma foto real da marca, substitua este arquivo por
 * um arquivo estatico `opengraph-image.jpg` (1200x630) nesta mesma pasta.
 */
export default function OpengraphImage() {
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
          backgroundColor: "#3c4a26",
          color: "#f6f2e9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              backgroundColor: "#c88f4e",
            }}
          />
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: 1 }}>
            BOX LIVING STUDIOS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.1 }}>
            Um novo jeito de morar.
          </span>
          <span style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.1, color: "#e7cfa9" }}>
            Compacto, completo e sustentavel.
          </span>
        </div>

        <span style={{ fontSize: 26, color: "#d8d3c4" }}>
          Studios mobiliados feitos a partir de containers
        </span>
      </div>
    ),
    size,
  );
}
