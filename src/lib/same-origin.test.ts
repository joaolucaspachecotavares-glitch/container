import { describe, expect, it } from "vitest";
import { isSameOrigin } from "./same-origin";

describe("isSameOrigin", () => {
  it("accepts a form posted from the same host", () => {
    expect(isSameOrigin("https://www.boxliving.com.br", "www.boxliving.com.br")).toBe(true);
    expect(isSameOrigin("http://localhost:3100", "localhost:3100")).toBe(true);
  });

  it("refuses another site, a missing origin and the opaque null origin", () => {
    expect(isSameOrigin("https://evil.example", "www.boxliving.com.br")).toBe(false);
    expect(isSameOrigin(null, "www.boxliving.com.br")).toBe(false);
    expect(isSameOrigin("null", "www.boxliving.com.br")).toBe(false);
    expect(isSameOrigin("https://www.boxliving.com.br", null)).toBe(false);
    expect(isSameOrigin("not a url", "www.boxliving.com.br")).toBe(false);
  });
});
