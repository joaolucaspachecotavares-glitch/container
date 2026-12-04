import { describe, expect, it } from "vitest";
import { staticInventory, type InventoryUnit } from "@/data/inventory";
import type { SaleState } from "./offer";
import { generalSaleMessage, unitWhatsAppMessage } from "./whatsapp-sale";

const units = staticInventory("ingleses").units;
const pick = (code: string, sale: Partial<SaleState> = {}): InventoryUnit => {
  const u = units.find((x) => x.code === code) as InventoryUnit;
  return { ...u, sale: { ...u.sale, ...sale } };
};

describe("unitWhatsAppMessage", () => {
  it("writes the whole-unit message of the spec", () => {
    expect(unitWhatsAppMessage(pick("104"), "whole", "pt")).toBe(
      "Olá! Tenho interesse em comprar a unidade 104 (bloco da frente, térreo) da Box Living INTEIRA, por R$ 120.000.",
    );
  });

  it("writes the share message of the spec", () => {
    expect(unitWhatsAppMessage(pick("205", { sharesSold: 2 }), "share", "pt")).toBe(
      "Olá! Tenho interesse em comprar 1 cota da unidade 205 (bloco lateral, superior) da Box Living, por R$ 40.000. Vi que restam 2 cotas.",
    );
  });

  it("uses the singular when one share is left", () => {
    const u = pick("205", { sharesSold: 3 });
    expect(unitWhatsAppMessage(u, "share", "pt")).toMatch(/Vi que resta 1 cota\.$/);
    expect(unitWhatsAppMessage(u, "share", "es")).toMatch(/Vi que queda 1 fracción\.$/);
    expect(unitWhatsAppMessage(u, "share", "en")).toMatch(/I saw there is 1 share left\.$/);
  });

  it("never calls a share 'cuota' in Spanish (it also means instalment)", () => {
    expect(unitWhatsAppMessage(pick("205"), "share", "es")).toBe(
      "¡Hola! Me interesa comprar 1 fracción de la unidad 205 (bloque lateral, planta alta) de Box Living, por R$ 40.000. Vi que quedan 4 fracciones.",
    );
  });

  it("writes Spanish and English versions", () => {
    expect(unitWhatsAppMessage(pick("104"), "whole", "es")).toBe(
      "¡Hola! Me interesa comprar la unidad 104 (bloque del frente, planta baja) de Box Living ENTERA, por R$ 120.000.",
    );
    expect(unitWhatsAppMessage(pick("205"), "share", "en")).toBe(
      "Hi! I'm interested in buying 1 share of unit 205 (side block, upper floor) at Box Living, for R$ 40,000. I saw there are 4 shares left.",
    );
  });

  it("asks to join the waiting list on a reserved unit", () => {
    expect(unitWhatsAppMessage(pick("104", { reservedWhole: true }), "waitlist", "pt")).toBe(
      "Olá! A unidade 104 (bloco da frente, térreo) da Box Living está reservada. Quero entrar na lista de espera.",
    );
  });
});

describe("generalSaleMessage", () => {
  it("asks about buying, in every language, and never about renting", () => {
    expect(generalSaleMessage.pt).toMatch(/à venda/);
    expect(generalSaleMessage.es).toMatch(/en venta/);
    expect(generalSaleMessage.en).toMatch(/for sale/);
    for (const text of Object.values(generalSaleMessage)) {
      expect(text).not.toMatch(/alug|loca[cç]|alquil|rent/i);
    }
  });
});
