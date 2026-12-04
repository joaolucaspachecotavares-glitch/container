import { SALE_PRICES } from "@/data/inventory";
import type { SaleState } from "@/lib/sales/offer";

export type WholeChoice = "free" | "sold" | "reserved";

function count(value: FormDataEntryValue | null): number | null {
  const text = String(value ?? "").trim();
  return /^\d+$/.test(text) ? Number(text) : null;
}

/**
 * Le o formulario de uma unidade no /admin. Nao valida as regras de venda
 * (isso e validateSaleState); so converte e recusa valores que nem sao numeros.
 */
export function parseSaleForm(form: FormData): { code: string; state: SaleState } | { error: string } {
  const code = String(form.get("code") ?? "").trim();
  if (!code) return { error: "Unidade não informada." };

  const whole = String(form.get("whole") ?? "");
  if (whole !== "free" && whole !== "sold" && whole !== "reserved") {
    return { error: "Escolha se a unidade inteira está livre, vendida ou reservada." };
  }

  const sharesSold = count(form.get("sharesSold"));
  const sharesReserved = count(form.get("sharesReserved"));
  if (sharesSold === null || sharesReserved === null) {
    return { error: "Cotas vendidas e reservadas precisam ser números inteiros." };
  }

  const isWhole = whole !== "free";
  return {
    code,
    state: {
      soldWhole: whole === "sold",
      reservedWhole: whole === "reserved",
      sharesSold: isWhole ? 0 : sharesSold,
      sharesReserved: isWhole ? 0 : sharesReserved,
      sharesTotal: SALE_PRICES.sharesTotal,
    },
  };
}
