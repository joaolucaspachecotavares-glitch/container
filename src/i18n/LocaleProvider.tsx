"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { localePath } from "./paths";
import type { L10n, Locale } from "./locales";

interface LocaleContextValue {
  locale: Locale;
  /** Devolve a versao do texto no idioma atual. */
  t: (_text: L10n) => string;
  /** Caminho de uma pagina do site no idioma atual (ex.: href("/#faq") -> "/es#faq"). */
  href: (_path: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * O idioma vem da URL (/, /es, /en): o layout de app/[locale] o passa para ca, e o
 * servidor ja renderiza no idioma certo. Trocar de idioma e trocar de URL.
 */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo<LocaleContextValue>(
    () => ({ locale, t: (text) => text[locale], href: (path) => localePath(locale, path) }),
    [locale],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale precisa estar dentro de <LocaleProvider>.");
  return ctx;
}
