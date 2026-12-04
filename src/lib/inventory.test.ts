import { describe, expect, it, vi } from "vitest";
import { staticInventory } from "@/data/inventory";
import { loadInventory } from "./inventory";

vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));

const dbUnits = staticInventory().units.map((unit) =>
  unit.code === "205" ? { ...unit, sale: { ...unit.sale, sharesSold: 2 } } : unit,
);

describe("loadInventory", () => {
  it("returns the database units when the read works", async () => {
    const inventory = await loadInventory("ingleses", async () => dbUnits);
    expect(inventory.source).toBe("db");
    expect(inventory.units.find((u) => u.code === "205")?.sale.sharesSold).toBe(2);
  });

  it("falls back to the 16 free units when the read fails", async () => {
    const inventory = await loadInventory("ingleses", async () => {
      throw new Error("connection refused");
    });
    expect(inventory.source).toBe("static");
    expect(inventory.units).toHaveLength(16);
    expect(inventory.units.every((u) => u.sale.sharesSold === 0)).toBe(true);
  });

  it("falls back when there is no database configured", async () => {
    expect((await loadInventory("ingleses", async () => null)).source).toBe("static");
  });

  it("falls back when the database has no units yet", async () => {
    expect((await loadInventory("ingleses", async () => [])).source).toBe("static");
  });
});
