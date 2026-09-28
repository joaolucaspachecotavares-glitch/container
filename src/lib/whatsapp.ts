import { siteConfig } from "@/config/site";

/**
 * Monta um link wa.me com mensagem pre-preenchida e contextual.
 * O numero vem sempre de siteConfig.contact.whatsapp (fonte unica de verdade).
 */
export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Mensagem padrao para CTAs genericos (hero, header, CTA final). */
export const defaultWhatsAppMessage =
  "Olá! Conheci a Box Living Studios pelo site e gostaria de consultar disponibilidade e valores.";

/** Mensagem contextual para o CTA de um card de studio. */
export function studioWhatsAppMessage(studioName: string): string {
  return `Olá! Tenho interesse no studio "${studioName}" da Box Living Studios. Poderia me passar disponibilidade e valores?`;
}

/**
 * Mensagem gerada pelo formulario de interesse.
 * Campos vazios sao omitidos para manter a mensagem limpa.
 */
export function interestFormWhatsAppMessage(input: {
  name: string;
  phone: string;
  email?: string;
  unit?: string;
  message?: string;
}): string {
  const lines = [
    "Olá! Vim pelo site da Box Living Studios e quero saber mais.",
    "",
    `Nome: ${input.name}`,
    `Telefone/WhatsApp: ${input.phone}`,
  ];
  if (input.email?.trim()) lines.push(`E-mail: ${input.email.trim()}`);
  if (input.unit?.trim() && input.unit !== "Sem preferência") {
    lines.push(`Unidade de interesse: ${input.unit.trim()}`);
  }
  if (input.message?.trim()) lines.push(`Mensagem: ${input.message.trim()}`);
  return lines.join("\n");
}
