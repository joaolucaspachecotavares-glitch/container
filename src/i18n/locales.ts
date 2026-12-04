/**
 * Idiomas do site. Portugues e o padrao, sem prefixo na URL; espanhol e ingles ficam
 * em /es e /en (veja src/i18n/paths.ts). Cada um e renderizado no servidor.
 */
export const LOCALES = ["pt", "es", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

/** Nome de cada idioma, exibido no seletor (sempre na propria lingua). */
export const LOCALE_LABELS: Record<Locale, string> = {
  pt: "Português",
  es: "Español",
  en: "English",
};

/** Valor do atributo lang do <html> e de formatacao. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  pt: "pt-BR",
  es: "es",
  en: "en",
};

/**
 * Texto em tres idiomas. Todo campo traduzivel do site usa este tipo:
 * o TypeScript exige as tres versoes, entao nenhuma traducao pode faltar.
 */
export type L10n = Record<Locale, string>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
