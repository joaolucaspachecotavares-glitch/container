import type { L10n, Locale } from "@/i18n/locales";

export interface Registration {
  /** Registro do empreendimento (ex.: matrícula/registro de incorporação). Vazio = não exibe. */
  incorporation: string;
  /** CRECI de quem intermedeia a venda. Vazio = não exibe. */
  creci: string;
}

const INCORPORATION_LABEL: L10n = {
  pt: "Registro do empreendimento",
  es: "Registro del emprendimiento",
  en: "Development registration",
};

/** Linha do rodapé com o registro e/ou o CRECI; null enquanto não houver nenhum dos dois. */
export function registrationLine(registration: Registration, locale: Locale): string | null {
  const parts: string[] = [];
  if (registration.incorporation.trim()) parts.push(`${INCORPORATION_LABEL[locale]}: ${registration.incorporation.trim()}`);
  if (registration.creci.trim()) parts.push(`CRECI: ${registration.creci.trim()}`);
  return parts.length ? parts.join(" · ") : null;
}
