import { describe, expect, it } from "vitest";
import {
  CONSENT_KEY,
  bootGtag,
  clearGaCookies,
  safeStorage,
  consentPlan,
  injectGaScript,
  parseGaId,
  readConsent,
  writeConsent,
} from "./consent";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe("ID do GA4", () => {
  it("aceita só um ID de medição G-XXXX", () => {
    expect(parseGaId("G-ABC123XYZ")).toBe("G-ABC123XYZ");
    expect(parseGaId(" G-ABC123 ")).toBe("G-ABC123");
    expect(parseGaId(undefined)).toBeNull();
    expect(parseGaId("")).toBeNull();
    expect(parseGaId("UA-1234-1")).toBeNull();
    expect(parseGaId('G-1"><script>')).toBeNull();
  });
});

describe("escolha de cookies", () => {
  it("começa sem escolha e guarda aceite ou recusa", () => {
    const storage = memoryStorage();
    expect(readConsent(storage)).toBeNull();
    writeConsent(storage, "granted");
    expect(readConsent(storage)).toBe("granted");
    writeConsent(storage, "denied");
    expect(readConsent(storage)).toBe("denied");
  });

  it("ignora valor estranho e armazenamento bloqueado", () => {
    expect(readConsent(memoryStorage({ [CONSENT_KEY]: "talvez" }))).toBeNull();
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readConsent(blocked)).toBeNull();
    expect(() => writeConsent(blocked, "granted")).not.toThrow();
  });

  it("navegador que bloqueia até o acesso ao localStorage: não quebra o site", () => {
    const win = {};
    Object.defineProperty(win, "localStorage", {
      get: () => {
        throw new Error("SecurityError");
      },
    });
    const storage = safeStorage(win as { localStorage: Storage });
    expect(storage).toBeNull();
    expect(readConsent(storage)).toBeNull();
    expect(() => writeConsent(storage, "denied")).not.toThrow();
  });
});

describe("o que fazer", () => {
  it("sem ID não mostra aviso nem carrega nada", () => {
    expect(consentPlan(null, null)).toEqual({ showBanner: false, loadGa: false });
    expect(consentPlan(null, "granted")).toEqual({ showBanner: false, loadGa: false });
  });

  it("com ID: pergunta uma vez; carrega só com aceite", () => {
    expect(consentPlan("G-X1", null)).toEqual({ showBanner: true, loadGa: false });
    expect(consentPlan("G-X1", "denied")).toEqual({ showBanner: false, loadGa: false });
    expect(consentPlan("G-X1", "granted")).toEqual({ showBanner: false, loadGa: true });
  });
});

describe("gtag", () => {
  it("começa com tudo negado e só então libera a medição e configura o ID", () => {
    const win: { dataLayer?: unknown[]; gtag?: (..._args: unknown[]) => void } = {};
    bootGtag(win, "G-X1");
    const calls = (win.dataLayer ?? []).map((args) => Array.from(args as ArrayLike<unknown>));
    expect(calls[0]).toEqual([
      "consent",
      "default",
      { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" },
    ]);
    expect(calls[1]).toEqual(["consent", "update", { analytics_storage: "granted" }]);
    expect(calls[2][0]).toBe("js");
    expect(calls[3]).toEqual(["config", "G-X1"]);
    expect(typeof win.gtag).toBe("function");
  });

  it("não reinicia se já estiver ligado", () => {
    const win: { dataLayer?: unknown[]; gtag?: (..._args: unknown[]) => void } = {};
    bootGtag(win, "G-X1");
    bootGtag(win, "G-X1");
    expect(win.dataLayer).toHaveLength(4);
  });

  it("injeta o script do Google uma vez só, com o ID na URL", () => {
    const appended: Array<{ id: string; src: string; async: boolean }> = [];
    const doc = {
      getElementById: (id: string) => appended.find((s) => s.id === id) ?? null,
      createElement: () => ({ id: "", src: "", async: false }),
      head: { appendChild: (el: { id: string; src: string; async: boolean }) => void appended.push(el) },
    };
    injectGaScript(doc, "G-X1");
    injectGaScript(doc, "G-X1");
    expect(appended).toHaveLength(1);
    expect(appended[0].src).toBe("https://www.googletagmanager.com/gtag/js?id=G-X1");
    expect(appended[0].async).toBe(true);
  });

  it("ao recusar depois de aceitar, apaga os cookies _ga do site", () => {
    const written: string[] = [];
    const doc = { cookie: "_ga=GA1.1.1; _ga_X1=GS1; outro=1" };
    Object.defineProperty(doc, "cookie", {
      get: () => "_ga=GA1.1.1; _ga_X1=GS1; outro=1",
      set: (v: string) => void written.push(v),
    });
    clearGaCookies(doc, "www.example.com");
    expect(written.some((c) => c.startsWith("_ga=;") && c.includes("domain=.example.com"))).toBe(true);
    expect(written.some((c) => c.startsWith("_ga_X1=;"))).toBe(true);
    expect(written.some((c) => c.startsWith("outro="))).toBe(false);
  });
});
