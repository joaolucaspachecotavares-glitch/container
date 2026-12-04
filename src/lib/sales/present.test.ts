import { describe, expect, it } from "vitest";
import { staticInventory, type InventoryUnit } from "@/data/inventory";
import { unitOffer, type SaleState } from "./offer";
import { feeLine, formatBRL, legendCounts, priceLine, purchaseOptions, salesSummary } from "./present";

const base = staticInventory("ingleses").units.find((u) => u.code === "205") as InventoryUnit;
const unit = (sale: Partial<SaleState>): InventoryUnit => ({ ...base, sale: { ...base.sale, ...sale } });

describe("formatBRL", () => {
  it("formats reais per language", () => {
    expect(formatBRL(120000, "pt")).toBe("R$ 120.000");
    expect(formatBRL(40000, "es")).toBe("R$ 40.000");
    expect(formatBRL(120000, "en")).toBe("R$ 120,000");
  });
});

describe("purchaseOptions", () => {
  it("offers whole and share on a free unit", () => {
    expect(purchaseOptions(unitOffer(unit({}).sale))).toEqual(["whole", "share"]);
  });
  it("offers only a share once a share is taken", () => {
    expect(purchaseOptions(unitOffer(unit({ sharesSold: 2 }).sale))).toEqual(["share"]);
  });
  it("offers the waiting list when reserved", () => {
    expect(purchaseOptions(unitOffer(unit({ reservedWhole: true }).sale))).toEqual(["waitlist"]);
    expect(purchaseOptions(unitOffer(unit({ sharesSold: 3, sharesReserved: 1 }).sale))).toEqual(["waitlist"]);
  });
  it("offers nothing when sold", () => {
    expect(purchaseOptions(unitOffer(unit({ soldWhole: true }).sale))).toEqual([]);
    expect(purchaseOptions(unitOffer(unit({ sharesSold: 4 }).sale))).toEqual([]);
  });
  it("never offers more than the free shares on an invalid state", () => {
    expect(purchaseOptions(unitOffer(unit({ sharesSold: 3, sharesReserved: 2 }).sale))).toEqual(["waitlist"]);
  });
});

describe("priceLine", () => {
  it("shows both prices on a free unit", () => {
    expect(priceLine(unit({}), "pt")).toBe("R$ 120.000 ou cotas de R$ 40.000");
    expect(priceLine(unit({}), "es")).toBe("R$ 120.000 o fracciones de R$ 40.000");
    expect(priceLine(unit({}), "en")).toBe("R$ 120,000 or shares of R$ 40,000");
  });
  it("shows the free shares on a partial unit", () => {
    expect(priceLine(unit({ sharesSold: 2 }), "pt")).toBe("2 de 4 cotas livres · R$ 40.000");
    expect(priceLine(unit({ sharesSold: 1, sharesReserved: 2 }), "en")).toBe("1 of 4 shares free · R$ 40,000");
  });
  it("shows only the status when reserved or sold", () => {
    expect(priceLine(unit({ reservedWhole: true }), "pt")).toBe("Reservada");
    expect(priceLine(unit({ sharesSold: 4 }), "es")).toBe("Vendida");
  });
});

describe("feeLine", () => {
  it("shows the monthly fee and the part of each shareholder when shares are on sale", () => {
    expect(feeLine(unit({}), "pt")).toBe("R$ 400/mês por unidade · R$ 100/mês por cotista, com 4 cotistas");
    expect(feeLine(unit({ sharesSold: 2 }), "en")).toBe("R$ 400/month per unit · R$ 100/month per shareholder, with 4 shareholders");
  });
  it("shows only the unit fee when no share is on sale", () => {
    expect(feeLine(unit({ soldWhole: true }), "es")).toBe("R$ 400/mes por unidad");
  });
});

describe("legendCounts", () => {
  it("counts only the units that are on the map", () => {
    const units = staticInventory("ingleses").units.map((u) =>
      u.code === "104" ? { ...u, sale: { ...u.sale, soldWhole: true } } : u,
    );
    const extra = { ...units[0], code: "999" };
    expect(legendCounts(["101", "104", "205"], [...units, extra])).toEqual({ available: 2, partial: 0, reserved: 0, sold: 1 });
  });

  it("does not count a map unit that has no inventory row", () => {
    expect(legendCounts(["101", "777"], staticInventory("ingleses").units)).toEqual({ available: 1, partial: 0, reserved: 0, sold: 0 });
  });
});

describe("salesSummary", () => {
  it("gives the first-screen prices from SALE_PRICES", () => {
    expect(salesSummary("pt")).toEqual({
      from: "A partir de R$ 40.000 a cota",
      whole: "Unidade inteira por R$ 120.000, em até 3x",
      fee: "Taxa de administração de R$ 400/mês por container, dividida entre os cotistas",
    });
  });

  it("uses a comma for thousands in English and 'fracción' in Spanish", () => {
    expect(salesSummary("en").from).toBe("From R$ 40,000 a share");
    expect(salesSummary("es").from).toBe("Desde R$ 40.000 la fracción");
  });
});
