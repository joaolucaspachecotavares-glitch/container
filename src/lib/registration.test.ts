import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { registrationLine } from "./registration";

describe("registro do empreendimento e CRECI no rodapé", () => {
  it("fica escondido enquanto não há dados", () => {
    expect(registrationLine({ incorporation: "", creci: "" }, "pt")).toBeNull();
    expect(registrationLine({ incorporation: "  ", creci: "" }, "en")).toBeNull();
  });

  it("mostra só o que foi preenchido, no idioma", () => {
    expect(registrationLine({ incorporation: "R-123", creci: "" }, "pt")).toBe("Registro do empreendimento: R-123");
    expect(registrationLine({ incorporation: "", creci: "J-999" }, "es")).toBe("CRECI: J-999");
    expect(registrationLine({ incorporation: "R-123", creci: "J-999" }, "en")).toBe("Development registration: R-123 · CRECI: J-999");
  });

  it("hoje não há registro nem CRECI configurados (spec, seção 2)", () => {
    expect(registrationLine(siteConfig.legal.registration, "pt")).toBeNull();
  });
});
