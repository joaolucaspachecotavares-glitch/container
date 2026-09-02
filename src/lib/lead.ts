/**
 * Validacao compartilhada do lead (modal de entrada).
 * Usada no cliente (feedback imediato) e no servidor (fonte da verdade).
 */

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  consent: boolean;
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead(input: Partial<LeadInput>): LeadErrors {
  const errors: LeadErrors = {};

  const name = (input.name ?? "").trim();
  if (name.length < 2) errors.name = "Informe seu nome.";
  if (name.length > 120) errors.name = "Nome muito longo.";

  const digits = (input.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Informe um celular valido com DDD.";
  }

  const email = (input.email ?? "").trim();
  if (email.length > 0 && !EMAIL_RE.test(email)) {
    errors.email = "E-mail invalido.";
  }
  if (email.length > 180) errors.email = "E-mail muito longo.";

  if (input.consent !== true) {
    errors.consent = "E preciso aceitar a politica de privacidade.";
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
