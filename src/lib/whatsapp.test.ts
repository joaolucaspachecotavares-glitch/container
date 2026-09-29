import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, studioWhatsAppMessage } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("usa o numero do siteConfig e codifica a mensagem", () => {
    const url = new URL(buildWhatsAppUrl("Olá, tudo bem?"));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${siteConfig.contact.whatsapp}`);
    expect(url.searchParams.get("text")).toBe("Olá, tudo bem?");
  });

  it("o numero configurado tem so digitos com DDI 55", () => {
    expect(siteConfig.contact.whatsapp).toMatch(/^55\d{10,11}$/);
  });
});

describe("studioWhatsAppMessage", () => {
  it("cita o nome do studio", () => {
    expect(studioWhatsAppMessage("Studio Duo")).toContain('"Studio Duo"');
  });
});
