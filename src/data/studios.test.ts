import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALES, type L10n } from "@/i18n/locales";
import {
  STUDIO_STATUS_LABEL,
  formatRentIncludes,
  formatStudioPrice,
  getStudio,
  studios,
} from "./studios";
import { condoUnits } from "./aerial-map";

const publicFile = (src: string) => join(process.cwd(), "public", src);

/** Todo texto traduzivel precisa estar preenchido nos tres idiomas. */
const expectFilled = (text: L10n, label: string) => {
  LOCALES.forEach((locale) => expect(text[locale].trim(), `${label} (${locale})`).not.toBe(""));
};

describe("dados dos studios", () => {
  it("tem ids unicos em formato de URL (slug)", () => {
    const ids = studios.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(studios.map((s) => [s.name.pt, s] as const))("%s tem todos os campos da pagina", (_, studio) => {
    expectFilled(studio.name, "name");
    expectFilled(studio.imageAlt, "imageAlt");
    expect(STUDIO_STATUS_LABEL[studio.status]).toBeDefined();
    expect(studio.description.length).toBeGreaterThan(0);
    expect(studio.gallery.length).toBeGreaterThan(0);
    expect(studio.specs.length).toBeGreaterThan(0);
    studio.gallery.forEach((photo) => expectFilled(photo.alt, "gallery alt"));
  });

  it.each(studios.map((s) => [s.name.pt, s] as const))(
    "%s: capa, galeria e planta existem em /public",
    (_, studio) => {
      const images = [studio.image, studio.floorPlan.src, ...studio.gallery.map((p) => p.src)];
      images.forEach((src) => expect(existsSync(publicFile(src)), src).toBe(true));
    },
  );
});

describe("getStudio / formatStudioPrice", () => {
  it("encontra por id e retorna undefined para id desconhecido", () => {
    expect(getStudio(studios[0].id)).toBe(studios[0]);
    expect(getStudio("nao-existe")).toBeUndefined();
  });

  it("formata o valor em reais e trata preco nulo", () => {
    expect(formatStudioPrice(1500).replace(/\s/g, " ")).toBe("R$ 1.500");
    expect(formatStudioPrice(null)).toBe("Consulte valores");
    expect(formatStudioPrice(null, "en")).toBe("Price on request");
  });
});

describe("aluguel e condominio", () => {
  it("descreve as contas inclusas", () => {
    expect(formatRentIncludes()).toBe("Água, luz e internet inclusas");
    expect(formatRentIncludes("es")).toBe("Agua, luz e internet incluidos");
    expect(formatRentIncludes("en")).toBe("Water, electricity and internet included");
  });

  it.each(studios.map((s) => [s.name.pt, s] as const))(
    "%s: condominio na ficha tecnica bate com condoFee",
    (_, studio) => {
      const extra = studio.specs.find((group) => group.title.pt === "Cobrado à parte");
      if (studio.condoFee === null) return expect(extra).toBeUndefined();
      expect(extra?.items.map((item) => item.pt).join(" ").replace(/\s/g, " ")).toContain(
        formatStudioPrice(studio.condoFee).replace(/\s/g, " "),
      );
    },
  );
});

describe("um produto so: Studio 20 m²", () => {
  it("tem um studio, em /studios/studio-20m2", () => {
    expect(studios.map((s) => s.id)).toEqual(["studio-20m2"]);
    expect(studios[0].name).toEqual({ pt: "Studio 20 m²", es: "Studio 20 m²", en: "20 m² Studio" });
  });

  it("todas as unidades do mapa abrem esse studio", () => {
    expect(condoUnits).toHaveLength(16);
    condoUnits.forEach((unit) => expect(unit.studioId, unit.id).toBe("studio-20m2"));
  });
});
