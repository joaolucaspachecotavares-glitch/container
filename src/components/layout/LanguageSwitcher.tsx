"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleProvider";
import { LOCALES, LOCALE_HTML_LANG, LOCALE_LABELS, type Locale } from "@/i18n/locales";
import { switchLocalePath } from "@/i18n/paths";
import { ui } from "@/i18n/ui";

/** Siglas curtas exibidas no seletor. O nome completo vai no title e no aria-label. */
const SHORT_LABEL: Record<Locale, string> = { pt: "PT", es: "ES", en: "EN" };

/**
 * Troca de idioma = troca de URL (a mesma pagina em /, /es ou /en).
 * `light`: sobre fundo claro (cabecalho). `dark`: sobre fundo escuro (rodape).
 */
export function LanguageSwitcher({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const { locale, t } = useLocale();
  const pathname = usePathname() ?? "/";
  const dark = tone === "dark";

  return (
    <nav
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
          <a
            key={code}
            href={switchLocalePath(pathname, code)}
            hrefLang={LOCALE_HTML_LANG[code]}
            lang={LOCALE_HTML_LANG[code]}
            title={LOCALE_LABELS[code]}
            aria-label={LOCALE_LABELS[code]}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              if (!active) track("language_change", { from: locale, to: code });
            }}
            className={cn(
              "rounded-full px-2.5 py-1.5 tracking-wide transition-colors",
              active && dark && "bg-cream text-olive-dark",
              active && !dark && "bg-olive-dark text-white",
              !active && dark && "text-cream hover:underline",
              !active && !dark && "text-ink hover:text-olive",
            )}
          >
            {SHORT_LABEL[code]}
          </a>
        );
      })}
    </nav>
  );
}
