import { describe, expect, it } from "vitest";
import { parseSaleForm } from "./sale-form";

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

describe("parseSaleForm", () => {
  it("reads sold and reserved shares", () => {
    expect(parseSaleForm(form({ code: "205", sharesSold: "2", sharesReserved: "1", whole: "free" }))).toEqual({
      code: "205",
      state: { soldWhole: false, reservedWhole: false, sharesSold: 2, sharesReserved: 1, sharesTotal: 4 },
    });
  });

  it("zeroes the shares when the whole unit is sold or reserved", () => {
    const sold = parseSaleForm(form({ code: "104", sharesSold: "3", sharesReserved: "1", whole: "sold" }));
    expect(sold).toEqual({
      code: "104",
      state: { soldWhole: true, reservedWhole: false, sharesSold: 0, sharesReserved: 0, sharesTotal: 4 },
    });
    const reserved = parseSaleForm(form({ code: "104", sharesSold: "0", sharesReserved: "0", whole: "reserved" }));
    expect(reserved).toMatchObject({ state: { reservedWhole: true, soldWhole: false } });
  });

  it.each([
    ["a non-numeric share count", { code: "205", sharesSold: "abc", sharesReserved: "0", whole: "free" }],
    ["a fractional share count", { code: "205", sharesSold: "1.5", sharesReserved: "0", whole: "free" }],
    ["an empty unit code", { code: " ", sharesSold: "0", sharesReserved: "0", whole: "free" }],
    ["an unknown whole option", { code: "205", sharesSold: "0", sharesReserved: "0", whole: "x" }],
  ])("returns an error for %s", (_name, fields) => {
    expect(parseSaleForm(form(fields))).toHaveProperty("error");
  });
});
