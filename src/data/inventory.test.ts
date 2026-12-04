import { describe, expect, it } from "vitest";
import { FREE_STATE } from "@/lib/sales/offer";
import { condoUnits } from "./aerial-map";
import { SALE_PRICES, staticInventory } from "./inventory";

describe("staticInventory", () => {
  const inventory = staticInventory();

  it("lists the 16 units, 8 per block, with unique codes", () => {
    expect(inventory.source).toBe("static");
    expect(inventory.condominium).toBe("ingleses");
    expect(inventory.units).toHaveLength(16);
    expect(new Set(inventory.units.map((u) => u.code)).size).toBe(16);
    expect(inventory.units.filter((u) => u.block === "frente")).toHaveLength(8);
    expect(inventory.units.filter((u) => u.block === "lado")).toHaveLength(8);
  });

  it("starts every unit free at the sale prices", () => {
    for (const unit of inventory.units) {
      expect(unit.sale).toEqual(FREE_STATE(SALE_PRICES.sharesTotal));
      expect(unit.wholePrice).toBe(120000);
      expect(unit.sharePrice).toBe(40000);
      expect(unit.adminFeeMonth).toBe(400);
    }
  });

  it("matches the units drawn on the aerial map", () => {
    const fromMap = condoUnits.map(({ id, block, floor, slot }) => ({ code: id, block, floor, slot }));
    const fromInventory = inventory.units.map(({ code, block, floor, slot }) => ({ code, block, floor, slot }));
    expect(fromInventory).toEqual(fromMap);
  });
});
