import { describe, expect, it } from "vitest";
import { LEAD_RATE_LIMIT, clientIp, hashIp, isOverLeadLimit } from "./rate-limit";

describe("clientIp", () => {
  it("usa o primeiro IP de x-forwarded-for", () => {
    const headers = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" });
    expect(clientIp(headers)).toBe("203.0.113.7");
  });

  it("cai para x-real-ip", () => {
    expect(clientIp(new Headers({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
  });

  it("retorna null sem headers de IP", () => {
    expect(clientIp(new Headers())).toBeNull();
  });
});

describe("hashIp", () => {
  it("e deterministico e nao contem o IP em texto", () => {
    const hash = hashIp("203.0.113.7", "salt");
    expect(hash).toBe(hashIp("203.0.113.7", "salt"));
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain("203");
  });

  it("muda com o salt", () => {
    expect(hashIp("203.0.113.7", "a")).not.toBe(hashIp("203.0.113.7", "b"));
  });
});

describe("isOverLeadLimit", () => {
  it("libera abaixo do limite e bloqueia ao atingir", () => {
    expect(isOverLeadLimit(LEAD_RATE_LIMIT.maxLeads - 1)).toBe(false);
    expect(isOverLeadLimit(LEAD_RATE_LIMIT.maxLeads)).toBe(true);
  });
});
