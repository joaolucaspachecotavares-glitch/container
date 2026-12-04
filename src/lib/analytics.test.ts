import { describe, expect, it, vi } from "vitest";
import { track } from "./analytics";

describe("track", () => {
  it("sends the event to gtag when GA is loaded", () => {
    const gtag = vi.fn();
    track("unit_click", { unit: "205", status: "partial" }, { gtag });
    expect(gtag).toHaveBeenCalledWith("event", "unit_click", { unit: "205", status: "partial" });
  });

  it("does nothing without gtag (GA off or cookies refused)", () => {
    expect(() => track("whatsapp_click", { option: "share" }, {})).not.toThrow();
    expect(() => track("available_filter", { on: true }, undefined)).not.toThrow();
  });
});
