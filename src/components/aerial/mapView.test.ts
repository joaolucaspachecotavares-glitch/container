import { describe, expect, it } from "vitest";
import { MAX_K, escapeClosesPanel, twoFingerView, wheelIntent, wheelZoomFactor, type View } from "./mapView";

/** Ponto do mapa que está sob o ponto (sx, sy) da tela, na vista v. */
const mapPointUnder = (v: View, [sx, sy]: [number, number]) => [(sx - v.x) / v.k, (sy - v.y) / v.k];

describe("wheelIntent", () => {
  it("scrolls the page on a plain wheel", () => {
    expect(wheelIntent({ ctrlKey: false, metaKey: false })).toBe("scroll");
  });

  it("zooms with Ctrl or ⌘, and on a trackpad pinch (sent as wheel + ctrlKey)", () => {
    expect(wheelIntent({ ctrlKey: true, metaKey: false })).toBe("zoom");
    expect(wheelIntent({ ctrlKey: false, metaKey: true })).toBe("zoom");
  });
});

describe("twoFingerView", () => {
  it("pans when both fingers move together", () => {
    const start: View = { k: 2, x: -100, y: -100 };
    const next = twoFingerView(start, [100, 100], [200, 100], [110, 105], [210, 105]);
    expect(next).toEqual({ k: 2, x: -90, y: -95 });
  });

  it("zooms around the midpoint when the fingers spread", () => {
    const start: View = { k: 1, x: 0, y: 0 };
    const next = twoFingerView(start, [150, 200], [250, 200], [100, 200], [300, 200]);
    expect(next.k).toBe(2);
    const before = mapPointUnder(start, [200, 200]);
    const after = mapPointUnder(next, [200, 200]);
    expect(after[0]).toBeCloseTo(before[0]);
    expect(after[1]).toBeCloseTo(before[1]);
  });

  it("never zooms past the limit", () => {
    const start: View = { k: 3, x: -300, y: -300 };
    const next = twoFingerView(start, [190, 200], [210, 200], [0, 200], [400, 200]);
    expect(next.k).toBe(MAX_K);
  });

  it("keeps the view when both fingers start on the same point", () => {
    const start: View = { k: 2, x: -50, y: -50 };
    const next = twoFingerView(start, [100, 100], [100, 100], [100, 100], [120, 100]);
    expect(Number.isFinite(next.k) && Number.isFinite(next.x) && Number.isFinite(next.y)).toBe(true);
    expect(next.k).toBe(2);
  });
});

describe("wheelZoomFactor", () => {
  it("zooms a little per trackpad-pinch event (many small deltas)", () => {
    const f = wheelZoomFactor(-4, 0);
    expect(f).toBeGreaterThan(1);
    expect(f).toBeLessThan(1.02);
    // ~30 eventos de uma pinca curta nao chegam ao limite de 4x.
    expect(f ** 30).toBeLessThan(2);
  });

  it("zooms about a fifth per mouse notch, in and out", () => {
    expect(wheelZoomFactor(-100, 0)).toBeGreaterThan(1.15);
    expect(wheelZoomFactor(-100, 0)).toBeLessThanOrEqual(1.25);
    expect(wheelZoomFactor(100, 0)).toBeLessThan(1);
  });

  it("treats line-mode deltas like a notch and caps huge deltas", () => {
    expect(wheelZoomFactor(-3, 1)).toBeGreaterThan(1.1);
    expect(wheelZoomFactor(-5000, 0)).toBe(1.25);
    expect(wheelZoomFactor(5000, 0)).toBe(0.8);
  });
});

describe("escapeClosesPanel", () => {
  const el = (tagName: string, inForm = false) => ({ tagName, closest: (sel: string) => (sel === "form" && inForm ? {} : null) });

  it("closes the panel from the page or a map button", () => {
    expect(escapeClosesPanel(null)).toBe(true);
    expect(escapeClosesPanel(el("BUTTON"))).toBe(true);
  });

  it("keeps the panel (and what was typed) while focus is in the lead form", () => {
    expect(escapeClosesPanel(el("INPUT"))).toBe(false);
    expect(escapeClosesPanel(el("TEXTAREA"))).toBe(false);
    expect(escapeClosesPanel(el("SELECT"))).toBe(false);
    expect(escapeClosesPanel(el("BUTTON", true))).toBe(false);
  });
});
