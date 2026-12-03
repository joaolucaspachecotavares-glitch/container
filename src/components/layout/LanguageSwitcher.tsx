"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/LocaleProvider";
import { LOCALES, LOCALE_HTML_LANG, LOCALE_LABELS, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";

/** Siglas curtas exibidas no seletor. O nome completo vai no title e no aria-label. */
const SHORT_LABEL: Record<Locale, string> = { pt: "PT", es: "ES", en: "EN" };

/** `light`: sobre fundo claro (cabecalho). `dark`: sobre fundo escuro (rodape). */
export function LanguageSwitcher({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const { locale, setLocale, t } = useLocale();
  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label={t(ui.languageLabel)}
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-xs font-semibold",
        dark ? "border border-cream/40" : "border border-line bg-surface/70",
        className,
      )}
    >
      {LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={LOCALE_HTML_LANG[code]}
            title={LOCALE_LABELS[code]}
            aria-label={LOCALE_LABELS[code]}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "rounded-full px-2.5 py-1.5 tracking-wide transition-colors",
              active && dark && "bg-cream text-olive-dark",
              active && !dark && "bg-olive-dark text-white",
              !active && dark && "text-cream hover:underline",
              !active && !dark && "text-ink hover:text-olive",
            )}
          >
            {SHORT_LABEL[code]}
          </button>
        );
      })}
    </div>
  );
}
