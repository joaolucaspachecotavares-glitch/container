/**
 * Aviso de cookies e Google Analytics 4 (spec, seção 8).
 *
 * - Sem `NEXT_PUBLIC_GA_ID` válido: nada de aviso, nada carregado.
 * - Com ID e sem escolha: o aviso aparece. Recusar não carrega nada.
 * - Aceitar: o gtag começa com Consent Mode negado, libera só a medição
 *   (`analytics_storage`) e então baixa o gtag.js. Anúncios ficam sempre negados.
 * - A escolha fica no localStorage (`CONSENT_KEY`) e pode ser trocada pelo rodapé.
 */

export const CONSENT_KEY = "boxliving-cookie-consent";
/** Evento de janela que reabre o aviso ("Preferências de cookies", no rodapé). */
export const OPEN_PREFERENCES_EVENT = "boxliving:cookie-preferences";

export type Consent = "granted" | "denied";

type StorageLike = { getItem(_key: string): string | null; setItem(_key: string, _value: string): void };

/** O ID de medição do GA4 ("G-XXXX"), ou null se ausente ou malformado. */
export function parseGaId(value: string | undefined): string | null {
  const id = value?.trim() ?? "";
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
}

/**
 * O localStorage da janela, ou null. Com cookies/dados bloqueados, só LER
 * `window.localStorage` já lança SecurityError: sem isto o site inteiro cai.
 */
export function safeStorage(win: { localStorage: StorageLike }): StorageLike | null {
  try {
    return win.localStorage;
  } catch {
    return null;
  }
}

export function readConsent(storage: StorageLike | null): Consent | null {
  if (!storage) return null;
  try {
    const value = storage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null; // navegador bloqueia o armazenamento: pergunta de novo, não quebra
  }
}

export function writeConsent(storage: StorageLike | null, consent: Consent): void {
  if (!storage) return; // sem armazenamento, a escolha vale só para esta visita
  try {
    storage.setItem(CONSENT_KEY, consent);
  } catch {
    // sem armazenamento, a escolha vale só para esta visita
  }
}

export function consentPlan(gaId: string | null, consent: Consent | null): { showBanner: boolean; loadGa: boolean } {
  if (!gaId) return { showBanner: false, loadGa: false };
  return { showBanner: consent === null, loadGa: consent === "granted" };
}

type GtagWindow = { dataLayer?: unknown[]; gtag?: (..._args: unknown[]) => void };

/** Liga o gtag: Consent Mode negado por padrão, libera a medição, configura o ID. */
export function bootGtag(win: GtagWindow, gaId: string): void {
  if (typeof win.gtag === "function") return;
  const dataLayer = (win.dataLayer = win.dataLayer ?? []);
  // O gtag.js exige o objeto `arguments`, não um array.
  win.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  win.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  win.gtag("consent", "update", { analytics_storage: "granted" });
  win.gtag("js", new Date());
  win.gtag("config", gaId);
}

type ScriptLike = { id: string; src: string; async: boolean };
/** O pedaço do `document` que o carregador usa (o componente passa o `document` real). */
export type DocLike = {
  getElementById(_id: string): unknown;
  createElement(_tag: "script"): ScriptLike;
  head: { appendChild(_el: ScriptLike): unknown };
};

const SCRIPT_ID = "ga4-gtag";

export function injectGaScript(doc: DocLike, gaId: string): void {
  if (doc.getElementById(SCRIPT_ID)) return;
  const script = doc.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  doc.head.appendChild(script);
}

/** Recusa depois de aceitar: apaga os cookies `_ga` e `_ga_<id>` (no domínio e sem domínio). */
export function clearGaCookies(doc: { cookie: string }, hostname: string): void {
  const names = doc.cookie
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => /^_ga(_|$)/.test(name));
  const domain = hostname.replace(/^www\./, "");
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  for (const name of names) {
    doc.cookie = `${name}=; ${expired}; domain=.${domain}`;
    doc.cookie = `${name}=; ${expired}`;
  }
}
