"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";
import {
  OPEN_PREFERENCES_EVENT,
  bootGtag,
  clearGaCookies,
  consentPlan,
  injectGaScript,
  parseGaId,
  readConsent,
  safeStorage,
  writeConsent,
  type Consent,
  type DocLike,
} from "@/lib/consent";

/** Lido no build (variável pública). Sem ID válido, o aviso nem aparece. */
const GA_ID = parseGaId(process.env.NEXT_PUBLIC_GA_ID);

export const hasAnalytics = GA_ID !== null;

const COPY = {
  label: { pt: "Aviso de cookies", es: "Aviso de cookies", en: "Cookie notice" },
  text: {
    pt: "Usamos cookies do Google Analytics para entender como o site é usado, só se você aceitar.",
    es: "Usamos cookies de Google Analytics para entender cómo se usa el sitio, solo si aceptas.",
    en: "We use Google Analytics cookies to understand how the site is used, only if you accept.",
  },
  policy: { pt: "Política de privacidade", es: "Política de privacidad", en: "Privacy policy" },
  accept: { pt: "Aceitar", es: "Aceptar", en: "Accept" },
  decline: { pt: "Recusar", es: "Rechazar", en: "Decline" },
} satisfies Record<string, L10n>;

type GaWindow = { dataLayer?: unknown[]; gtag?: (..._args: unknown[]) => void } & Record<string, unknown>;

/** Reabre o aviso (link "Preferências de cookies" do rodapé). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}

/**
 * Aviso de cookies fixo no rodapé da tela (não empurra o conteúdo) e carregador do
 * GA4. Nada do Google é baixado antes do aceite.
 */
export function CookieConsent() {
  const { t, href } = useLocale();
  // undefined = ainda não leu o navegador (servidor e primeiro render): não mostra nada.
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  // Reaberto pelo rodapé: leva o foco para o aviso (teclado e leitor de tela chegam nele).
  useEffect(() => {
    if (reopened) bannerRef.current?.focus();
  }, [reopened]);

  useEffect(() => {
    if (!GA_ID) return;
    setConsent(readConsent(safeStorage(window)));
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
  }, []);

  const plan = consent === undefined ? { showBanner: false, loadGa: false } : consentPlan(GA_ID, consent);

  useEffect(() => {
    if (!GA_ID || !plan.loadGa) return;
    const win = window as unknown as GaWindow;
    win[`ga-disable-${GA_ID}`] = false;
    // Já ligado nesta visita (recusou e aceitou de novo): só libera a medição outra vez.
    if (typeof win.gtag === "function") win.gtag("consent", "update", { analytics_storage: "granted" });
    else bootGtag(win, GA_ID);
    injectGaScript(document as unknown as DocLike, GA_ID);
  }, [plan.loadGa]);

  const choose = useCallback((choice: Consent) => {
    if (!GA_ID) return;
    writeConsent(safeStorage(window), choice);
    if (choice === "denied") {
      const win = window as unknown as GaWindow;
      // Se já estava ligado nesta visita: para de medir e apaga os cookies do GA.
      win[`ga-disable-${GA_ID}`] = true;
      win.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearGaCookies(document, window.location.hostname);
    }
    setConsent(choice);
    setReopened(false);
  }, []);

  if (!GA_ID || !(plan.showBanner || reopened)) return null;

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-label={t(COPY.label)}
      className="fixed inset-x-3 bottom-3 z-50 outline-none rounded-card border border-line bg-surface p-4 shadow-soft sm:left-4 sm:right-auto sm:max-w-md"
    >
      <p className="text-sm text-ink">
        {t(COPY.text)}{" "}
        <Link href={href(siteConfig.privacyPolicyUrl)} className="font-medium text-olive underline underline-offset-4">
          {t(COPY.policy)}
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button type="button" variant="secondary" onClick={() => choose("denied")}>
          {t(COPY.decline)}
        </Button>
        <Button type="button" onClick={() => choose("granted")}>
          {t(COPY.accept)}
        </Button>
      </div>
    </section>
  );
}
