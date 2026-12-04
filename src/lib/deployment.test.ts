import { describe, expect, it } from "vitest";
import { isReadOnlyDeployment } from "./deployment";

describe("isReadOnlyDeployment", () => {
  it("is read-only only on Vercel preview deployments", () => {
    expect(isReadOnlyDeployment({ VERCEL_ENV: "preview" })).toBe(true);
    expect(isReadOnlyDeployment({ VERCEL_ENV: "production" })).toBe(false);
    expect(isReadOnlyDeployment({ VERCEL_ENV: "development" })).toBe(false);
    expect(isReadOnlyDeployment({})).toBe(false);
  });
});
