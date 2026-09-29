import { describe, expect, it } from "vitest";
import { parseBasicAuth, safeEqual } from "./auth";

const basic = (value: string) => `Basic ${btoa(value)}`;

describe("parseBasicAuth", () => {
  it("extrai usuario e senha", () => {
    expect(parseBasicAuth(basic("admin:s3nha"))).toEqual({ user: "admin", pass: "s3nha" });
  });

  it("aceita ':' dentro da senha", () => {
    expect(parseBasicAuth(basic("admin:a:b:c"))).toEqual({ user: "admin", pass: "a:b:c" });
  });

  it.each([null, "", "Bearer abc", "Basic %%%invalido", basic("sem-dois-pontos")])(
    "retorna null para header invalido: %s",
    (header) => {
      expect(parseBasicAuth(header)).toBeNull();
    },
  );
});

describe("safeEqual", () => {
  it("compara strings iguais", () => {
    expect(safeEqual("senha-forte", "senha-forte")).toBe(true);
  });

  it.each([
    ["senha", "senhA"],
    ["senha", "senha-maior"],
    ["", "x"],
  ])("diferencia %s de %s", (a, b) => {
    expect(safeEqual(a, b)).toBe(false);
  });
});
