"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import type { InventoryUnit } from "@/data/inventory";
import { cn } from "@/lib/cn";
import { unitOffer, validateSaleState, validateTransition, type OfferStatus, type SaleState, type ShareSlot } from "@/lib/sales/offer";
import type { WholeChoice } from "@/lib/sale-form";
import { saveUnitSale, type SaveResult } from "./actions";

const STATUS_LABEL: Record<OfferStatus, string> = {
  available: "Disponível",
  partial: "Cotas disponíveis",
  reserved: "Reservada",
  sold: "Vendida",
};

const STATUS_CLASS: Record<OfferStatus, string> = {
  available: "bg-emerald-100 text-emerald-900",
  partial: "bg-amber-100 text-amber-900",
  reserved: "bg-sky-100 text-sky-900",
  sold: "bg-stone-200 text-stone-700",
};

const SLOT_CLASS: Record<ShareSlot, string> = {
  free: "border-emerald-500 bg-emerald-50",
  reserved: "border-sky-500 bg-sky-200",
  sold: "border-stone-500 bg-stone-500",
};

const SLOT_LABEL: Record<ShareSlot, string> = { free: "livre", reserved: "reservada", sold: "vendida" };

function wholeOf(sale: SaleState): WholeChoice {
  if (sale.soldWhole) return "sold";
  if (sale.reservedWhole) return "reserved";
  return "free";
}

export function UnitRow({ unit, disabled }: { unit: InventoryUnit; disabled: boolean }) {
  const [result, formAction, pending] = useActionState<SaveResult | null, FormData>(saveUnitSale, null);
  const [whole, setWhole] = useState<WholeChoice>(wholeOf(unit.sale));
  const [sold, setSold] = useState(unit.sale.sharesSold);
  const [reserved, setReserved] = useState(unit.sale.sharesReserved);

  const total = unit.sale.sharesTotal;
  const preview: SaleState = {
    soldWhole: whole === "sold",
    reservedWhole: whole === "reserved",
    sharesSold: whole === "free" ? sold : 0,
    sharesReserved: whole === "free" ? reserved : 0,
    sharesTotal: total,
  };
  const offer = unitOffer(preview);
  const errors = [...validateSaleState(preview), ...validateTransition(unit.sale, preview)];
  const floor = unit.floor === 0 ? "Térreo" : "Superior";
  const options = Array.from({ length: total + 1 }, (_, n) => n);
  const fieldClass = "rounded-lg border border-line bg-cream px-2 py-1.5 text-sm disabled:opacity-50";

  // Envia por onSubmit, nao por action={...}: o React 19 limpa o formulario depois de uma
  // action, e os selects voltariam a mostrar 0 enquanto o estado guarda o valor salvo.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 md:flex-row md:items-center md:gap-5"
    >
      <input type="hidden" name="code" value={unit.code} />

      <div className="flex min-w-[9rem] items-baseline gap-2">
        <span className="text-xl font-bold">{unit.code}</span>
        <span className="text-sm text-ink-soft">{floor}</span>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-xs font-medium text-ink-soft">
          Unidade inteira
          <select
            name="whole"
            value={whole}
            onChange={(e) => setWhole(e.target.value as WholeChoice)}
            disabled={disabled}
            className={fieldClass}
          >
            <option value="free">Livre</option>
            <option value="sold">Vendida inteira</option>
            <option value="reserved">Reservada inteira</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-ink-soft">
          Cotas vendidas
          <select
            name="sharesSold"
            value={whole === "free" ? sold : 0}
            onChange={(e) => setSold(Number(e.target.value))}
            disabled={disabled || whole !== "free"}
            className={fieldClass}
          >
            {options.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-ink-soft">
          Cotas reservadas
          <select
            name="sharesReserved"
            value={whole === "free" ? reserved : 0}
            onChange={(e) => setReserved(Number(e.target.value))}
            disabled={disabled || whole !== "free"}
            className={fieldClass}
          >
            {options.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        {/* Campos desabilitados nao vao no formulario: manda zero quando a unidade e inteira. */}
        {whole !== "free" && (
          <>
            <input type="hidden" name="sharesSold" value="0" />
            <input type="hidden" name="sharesReserved" value="0" />
          </>
        )}
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-3">
        <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", STATUS_CLASS[offer.status])}>
          {STATUS_LABEL[offer.status]}
        </span>
        <span className="flex gap-1" aria-label={`Cotas: ${offer.slots.map((s) => SLOT_LABEL[s]).join(", ")}`}>
          {offer.slots.map((slot, i) => (
            <span key={i} title={SLOT_LABEL[slot]} className={cn("h-4 w-4 rounded border-2", SLOT_CLASS[slot])} />
          ))}
        </span>
        <span className="text-xs text-ink-soft">
          {offer.sharesFree} de {total} cotas livres
        </span>
      </div>

      <div className="flex flex-col items-start gap-1 md:items-end">
        <button
          type="submit"
          disabled={disabled || pending || errors.length > 0}
          className="rounded-full bg-olive px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-olive-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Salvando…" : "Salvar"}
        </button>
        <p aria-live="polite" className="min-h-[1rem] text-xs">
          {errors.length > 0 ? (
            <span className="text-red-700">{errors.join(" ")}</span>
          ) : result?.ok ? (
            <span className="text-emerald-700">Salvo.</span>
          ) : result && !result.ok ? (
            <span className="text-red-700">{result.error}</span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
