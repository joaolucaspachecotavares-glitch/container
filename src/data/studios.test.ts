import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  STUDIO_STATUS_LABEL,
  formatRentIncludes,
  formatStudioPrice,
  getStudio,
  studios,
} from "./studios";

const publicFile = (src: string) => join(process.cwd(), "public", src);

describe("dados dos studios", () => {
  it("tem ids unicos em formato de URL (slug)", () => {
    const ids = studios.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(studios.map((s) => [s.name, s] as const))("%s tem todos os campos da pagina", (_, studio) => {
    expect(studio.name.trim()).not.toBe("");
    expect(studio.imageAlt.trim()).not.toBe("");
    expect(STUDIO_STATUS_LABEL[studio.status]).toBeDefined();
    expect(studio.description.length).toBeGreaterThan(0);
    expect(studio.gallery.length).toBeGreaterThan(0);
    expect(studio.specs.length).toBeGreaterThan(0);
    studio.gallery.forEach((photo) => expect(photo.alt.trim()).not.toBe(""));
  });

  it.each(studios.map((s) => [s.name, s] as const))(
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
  });
});

describe("aluguel e condominio", () => {
  it("descreve as contas inclusas", () => {
    expect(formatRentIncludes()).toBe("Água, luz e internet inclusas");
  });

  it.each(studios.map((s) => [s.name, s] as const))(
    "%s: condominio na ficha tecnica bate com condoFee",
    (_, studio) => {
      const extra = studio.specs.find((group) => group.title === "Cobrado à parte");
      if (studio.condoFee === null) return expect(extra).toBeUndefined();
      expect(extra?.items.join(" ").replace(/\s/g, " ")).toContain(
        formatStudioPrice(studio.condoFee).replace(/\s/g, " "),
      );
    },
  );
});
