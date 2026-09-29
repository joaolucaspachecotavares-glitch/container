import { describe, expect, it } from "vitest";
import { csvCell, toCsv } from "./csv";

describe("csvCell", () => {
  it("envolve em aspas e escapa aspas internas", () => {
    expect(csvCell('Studio "Duo"')).toBe('"Studio ""Duo"""');
  });

  it("converte null e undefined em vazio", () => {
    expect(csvCell(null)).toBe('""');
    expect(csvCell(undefined)).toBe('""');
  });

  it.each(["=HYPERLINK(\"x\")", "+55 48 99999-8888", "-1", "@SUM(A1)"])(
    "neutraliza formula do Excel: %s",
    (value) => {
      expect(csvCell(value).startsWith(`"'`)).toBe(true);
    },
  );

  it("mantem virgulas e quebras de linha dentro da celula", () => {
    expect(csvCell("a,b\nc")).toBe('"a,b\nc"');
  });
});

describe("toCsv", () => {
  it("gera BOM, cabecalho e linhas separadas por CRLF", () => {
    const csv = toCsv(["nome", "email"], [["Maria", null]]);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    expect(csv.slice(1)).toBe('"nome","email"\r\n"Maria",""');
  });
});
