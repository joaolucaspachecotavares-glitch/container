import { cn } from "@/lib/cn";
import { formatRentIncludes, formatStudioPrice, type Studio } from "@/data/studios";

interface StudioPriceProps {
  studio: Pick<Studio, "price" | "condoFee">;
  /** "md" no card da home, "lg" no topo da pagina do studio. */
  size?: "md" | "lg";
}

/** Valor mensal + condominio a parte + contas inclusas. */
export function StudioPrice({ studio, size = "md" }: StudioPriceProps) {
  const large = size === "lg";
  const hasPrice = studio.price !== null;

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-ink-soft">Valor mensal</p>
      <p className={cn("font-semibold text-ink", large ? "text-3xl" : "text-lg")}>
        {formatStudioPrice(studio.price)}
        {hasPrice && studio.condoFee !== null && (
          <span className={cn("font-medium text-ink-soft", large ? "text-base" : "text-sm")}>
            {" "}+ {formatStudioPrice(studio.condoFee)} de condomínio
          </span>
        )}
      </p>
      {hasPrice && (
        <p className={cn("mt-1 font-medium text-olive", large ? "text-sm" : "text-xs")}>
          {formatRentIncludes()}
        </p>
      )}
    </div>
  );
}
