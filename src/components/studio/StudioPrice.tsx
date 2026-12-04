"use client";

import { cn } from "@/lib/cn";
import { SALE_PRICES } from "@/data/inventory";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n, Locale } from "@/i18n/locales";
import { formatBRL } from "@/lib/sales/present";

const COPY = {
  label: { pt: "Preço de venda", es: "Precio de venta", en: "Sale price" },
  whole: { pt: "a unidade inteira, em até 3x", es: "la unidad entera, hasta en 3 pagos", en: "for the whole unit, in up to 3 instalments" },
} satisfies Record<string, L10n>;

const shareLine = (locale: Locale) => {
  const share = formatBRL(SALE_PRICES.share, locale);
  const max = SALE_PRICES.sharesTotal;
  return {
    pt: `ou cota de ${share} à vista, até ${max} por unidade`,
    es: `o fracción de ${share} al contado, hasta ${max} por unidad`,
    en: `or a ${share} share paid in full, up to ${max} per unit`,
  }[locale];
};

const feeLine = (locale: Locale) => {
  const fee = formatBRL(SALE_PRICES.adminFeeMonth, locale);
  return {
    pt: `Taxa de administração de ${fee}/mês por container, dividida entre os cotistas`,
    es: `Tasa de administración de ${fee}/mes por contenedor, dividida entre los copropietarios`,
    en: `Management fee of ${fee}/month per container, split between the co-owners`,
  }[locale];
};

interface StudioPriceProps {
  /** "md" no card da home, "lg" no topo da pagina do studio. */
  size?: "md" | "lg";
}

/** Preço da unidade inteira, da cota e a taxa de administração (de `SALE_PRICES`). */
export function StudioPrice({ size = "md" }: StudioPriceProps) {
  const { locale, t } = useLocale();
  const large = size === "lg";

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-ink-soft">{t(COPY.label)}</p>
      <p className={cn("font-semibold text-ink", large ? "text-3xl" : "text-lg")}>
        {formatBRL(SALE_PRICES.whole, locale)}
        <span className={cn("font-medium text-ink-soft", large ? "text-base" : "text-sm")}> {t(COPY.whole)}</span>
      </p>
      <p className={cn("font-medium text-ink", large ? "text-base" : "text-sm")}>{shareLine(locale)}</p>
      <p className={cn("mt-1 font-medium text-olive", large ? "text-sm" : "text-xs")}>{feeLine(locale)}</p>
    </div>
  );
}
