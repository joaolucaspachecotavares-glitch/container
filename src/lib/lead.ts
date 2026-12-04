/**
 * Validacao compartilhada do lead (modal de entrada).
 * Usada no cliente (feedback imediato) e no servidor (fonte da verdade).
 */
import type { L10n, Locale } from "@/i18n/locales";

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  consent: boolean;
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES = {
  nameRequired: {
    pt: "Informe seu nome.",
    es: "Ingresa tu nombre.",
    en: "Enter your name.",
  },
  nameTooLong: {
    pt: "Nome muito longo.",
    es: "El nombre es demasiado largo.",
    en: "Name is too long.",
  },
  phoneInvalid: {
    pt: "Informe um celular válido com DDD.",
    es: "Ingresa un celular válido con código de área.",
    en: "Enter a valid mobile number with area code.",
  },
  emailInvalid: {
    pt: "E-mail inválido.",
    es: "Correo electrónico no válido.",
    en: "Invalid email address.",
  },
  emailTooLong: {
    pt: "E-mail muito longo.",
    es: "El correo electrónico es demasiado largo.",
    en: "Email address is too long.",
  },
  consentRequired: {
    pt: "É preciso aceitar a política de privacidade.",
    es: "Debes aceptar la política de privacidad.",
    en: "You need to accept the privacy policy.",
  },
} satisfies Record<string, L10n>;

/**
 * Devolve os erros de cada campo no idioma pedido. Sem idioma, usa portugues,
 * que e o que o servidor (/api/lead) responde.
 */
export function validateLead(input: Partial<LeadInput>, locale: Locale = "pt"): LeadErrors {
  const errors: LeadErrors = {};
  const text = (key: keyof typeof MESSAGES) => MESSAGES[key][locale];

  const name = (input.name ?? "").trim();
  if (name.length < 2) errors.name = text("nameRequired");
  if (name.length > 120) errors.name = text("nameTooLong");

  const digits = (input.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = text("phoneInvalid");
  }

  const email = (input.email ?? "").trim();
  if (email.length > 0 && !EMAIL_RE.test(email)) {
    errors.email = text("emailInvalid");
  }
  if (email.length > 180) errors.email = text("emailTooLong");

  if (input.consent !== true) {
    errors.consent = text("consentRequired");
  }

  return errors;
}

export function hasErrors(errors: LeadErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Normaliza para gravar no banco. */
export function normalizeLead(input: LeadInput) {
  return {
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim() || null,
    consent: input.consent === true,
  };
}

export type LeadSaleOption = "whole" | "share" | "waitlist";

const SALE_OPTIONS: readonly LeadSaleOption[] = ["whole", "share", "waitlist"];

/**
 * Unidade e opção do lead enviado pelo painel da unidade. Qualquer valor fora do
 * formato vira null: nunca grava o texto cru que veio do navegador.
 */
export function parseLeadContext(body: Record<string, unknown>): {
  unitCode: string | null;
  saleOption: LeadSaleOption | null;
} {
  const code = body.unitCode;
  const option = body.option;
  return {
    unitCode: typeof code === "string" && /^\d{3}$/.test(code) ? code : null,
    saleOption:
      typeof option === "string" && (SALE_OPTIONS as readonly string[]).includes(option)
        ? (option as LeadSaleOption)
        : null,
  };
}

/**
 * Campo-isca (invisível) preenchido = robô. O nome `hp_url` não é reconhecido pelo
 * preenchimento automático do navegador; "company" era, e derrubaria leads reais.
 */
export function honeypotTriggered(body: Record<string, unknown>): boolean {
  return typeof body.hp_url === "string" && body.hp_url.trim() !== "";
}
