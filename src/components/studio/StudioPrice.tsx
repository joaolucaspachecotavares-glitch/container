"use client";

import { cn } from "@/lib/cn";
import { formatRentIncludes, formatStudioPrice, type Studio } from "@/data/studios";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n } from "@/i18n/locales";

const COPY = {
  monthlyValue: { pt: "Valor mensal", es: "Valor mensual", en: "Monthly rent" },
  condoFee: { pt: "de condomínio", es: "de condominio", en: "condo fee" },
} satisfies Record<string, L10n>;

interface StudioPriceProps {
  studio: Pick<Studio, "price" | "condoFee">;
  /** "md" no card da home, "lg" no topo da pagina do studio. */
  size?: "md" | "lg";
}

/** Valor mensal + condominio a parte + contas inclusas. */
export function StudioPrice({ studio, size = "md" }: StudioPriceProps) {
  const { locale, t } = useLocale();
  const large = size === "lg";
  const hasPrice = studio.price !== null;

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-ink-soft">{t(COPY.monthlyValue)}</p>
      <p className={cn("font-semibold text-ink", large ? "text-3xl" : "text-lg")}>
        {formatStudioPrice(studio.price, locale)}
        {hasPrice && studio.condoFee !== null && (
          <span className={cn("font-medium text-ink-soft", large ? "text-base" : "text-sm")}>
            {" "}+ {formatStudioPrice(studio.condoFee, locale)} {t(COPY.condoFee)}
          </span>
        )}
      </p>
      {hasPrice && (
        <p className={cn("mt-1 font-medium text-olive", large ? "text-sm" : "text-xs")}>
          {formatRentIncludes(locale)}
        </p>
      )}
    </div>
  );
}
