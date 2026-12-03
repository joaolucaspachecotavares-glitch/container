import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { LOCALES } from "@/i18n/locales";
import { buildWhatsAppUrl, defaultWhatsAppMessage, studioWhatsAppMessage } from "./whatsapp";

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

describe("defaultWhatsAppMessage", () => {
  it("tem mensagem nao vazia em todos os idiomas", () => {
    for (const locale of LOCALES) {
      expect(defaultWhatsAppMessage[locale].trim()).not.toBe("");
    }
  });
});

describe("studioWhatsAppMessage", () => {
  it("cita o nome do studio em todos os idiomas", () => {
    const message = studioWhatsAppMessage("Studio Duo");
    for (const locale of LOCALES) {
      expect(message[locale]).toContain('"Studio Duo"');
    }
  });
});
