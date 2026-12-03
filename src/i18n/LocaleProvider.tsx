"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_HTML_LANG,
  LOCALE_STORAGE_KEY,
  isLocale,
  type L10n,
  type Locale,
} from "./locales";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (_locale: Locale) => void;
  /** Devolve a versao do texto no idioma atual. */
  t: (_text: L10n) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * Guarda o idioma escolhido. O servidor sempre renderiza em portugues; ao montar,
 * o provedor le a escolha salva (localStorage) e troca o texto. Assim nao ha
 * divergencia de hidratacao.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isLocale(saved)) setLocaleState(saved);
    } catch {
      // Storage bloqueado (modo privado, politica do navegador): fica no padrao.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = LOCALE_HTML_LANG[locale];
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Sem persistencia: a troca vale so para esta visita.
    }
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: (text) => text[locale] }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale precisa estar dentro de <LocaleProvider>.");
  return ctx;
}
