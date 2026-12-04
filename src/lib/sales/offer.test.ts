import { describe, expect, it } from "vitest";
import { FREE_STATE, adminFeePerOwner, unitOffer, validateSaleState, validateTransition, type SaleState } from "./offer";

const state = (patch: Partial<SaleState>): SaleState => ({ ...FREE_STATE(), ...patch });

describe("unitOffer", () => {
  it("offers whole and share when nothing is taken", () => {
    expect(unitOffer(FREE_STATE())).toEqual({
      status: "available",
      canBuyWhole: true,
      canBuyShare: true,
      waitlist: false,
      sharesFree: 4,
      slots: ["free", "free", "free", "free"],
    });
  });

  it("blocks the whole sale once a share is sold or reserved", () => {
    expect(unitOffer(state({ sharesSold: 1, sharesReserved: 1 }))).toEqual({
      status: "partial",
      canBuyWhole: false,
      canBuyShare: true,
      waitlist: false,
      sharesFree: 2,
      slots: ["sold", "reserved", "free", "free"],
    });
  });

  it("is reserved with a waitlist when the last free share is reserved", () => {
    const offer = unitOffer(state({ sharesSold: 3, sharesReserved: 1 }));
    expect(offer.status).toBe("reserved");
    expect(offer.canBuyShare).toBe(false);
    expect(offer.canBuyWhole).toBe(false);
    expect(offer.waitlist).toBe(true);
    expect(offer.sharesFree).toBe(0);
  });

  it("is sold with no buttons when all four shares are sold", () => {
    const offer = unitOffer(state({ sharesSold: 4 }));
    expect(offer.status).toBe("sold");
    expect(offer.canBuyWhole || offer.canBuyShare || offer.waitlist).toBe(false);
  });

  it("is sold when the whole unit is sold", () => {
    const offer = unitOffer(state({ soldWhole: true }));
    expect(offer.status).toBe("sold");
    expect(offer.slots).toEqual(["sold", "sold", "sold", "sold"]);
  });

  it("is reserved with a waitlist when the whole unit is reserved", () => {
    const offer = unitOffer(state({ reservedWhole: true }));
    expect(offer.status).toBe("reserved");
    expect(offer.waitlist).toBe(true);
    expect(offer.canBuyWhole).toBe(false);
    expect(offer.canBuyShare).toBe(false);
    expect(offer.slots).toEqual(["reserved", "reserved", "reserved", "reserved"]);
  });

  it("does not break on an invalid state", () => {
    const offer = unitOffer(state({ sharesSold: 9, sharesReserved: -2 }));
    expect(offer.status).toBe("sold");
    expect(offer.slots).toHaveLength(4);
  });
});

describe("validateSaleState", () => {
  it.each([
    ["negative shares", { sharesSold: -1 }],
    ["more shares than the unit has", { sharesSold: 5 }],
    ["sold plus reserved over the total", { sharesSold: 3, sharesReserved: 2 }],
    ["whole sold and reserved at once", { soldWhole: true, reservedWhole: true }],
    ["whole sold with a share", { soldWhole: true, sharesSold: 1 }],
    ["whole reserved with a reserved share", { reservedWhole: true, sharesReserved: 1 }],
    ["a fractional share", { sharesSold: 1.5 }],
  ])("rejects %s", (_name, patch) => {
    expect(validateSaleState(state(patch as Partial<SaleState>)).length).toBeGreaterThan(0);
  });

  it("accepts a free unit and a full mix of sold and reserved shares", () => {
    expect(validateSaleState(FREE_STATE())).toEqual([]);
    expect(validateSaleState(state({ sharesSold: 2, sharesReserved: 2 }))).toEqual([]);
  });
});

describe("adminFeePerOwner", () => {
  it("splits the monthly fee between the owners", () => {
    expect(adminFeePerOwner(400, 4)).toBe(100);
    expect(adminFeePerOwner(400, 1)).toBe(400);
    expect(adminFeePerOwner(400, 0)).toBe(400);
  });
});

describe("validateTransition", () => {
  it("refuses a whole sale or reservation over shares already sold or reserved", () => {
    const withShares = state({ sharesSold: 2 });
    expect(validateTransition(withShares, state({ soldWhole: true }))).not.toEqual([]);
    expect(validateTransition(state({ sharesReserved: 1 }), state({ reservedWhole: true }))).not.toEqual([]);
  });

  it("allows whole changes when no share is taken, and share changes always", () => {
    expect(validateTransition(FREE_STATE(), state({ soldWhole: true }))).toEqual([]);
    expect(validateTransition(state({ reservedWhole: true }), state({ soldWhole: true }))).toEqual([]);
    expect(validateTransition(state({ sharesSold: 2 }), state({ sharesSold: 3 }))).toEqual([]);
    expect(validateTransition(state({ sharesSold: 2 }), FREE_STATE())).toEqual([]);
  });
});
