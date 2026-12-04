/**
 * Regra de venda de uma unidade: inteira ou em cotas, com reservas.
 * Mapa, painel, WhatsApp, admin e dados estruturados usam so esta funcao.
 *
 * - Cota vendida ou reservada bloqueia a compra inteira.
 * - Inteira vendida ou reservada exclui cotas.
 * - "reserved": inteira reservada, ou nenhuma cota livre com ao menos uma reservada.
 * - "sold": inteira vendida, ou todas as cotas vendidas.
 */

export interface SaleState {
  soldWhole: boolean;
  reservedWhole: boolean;
  sharesSold: number;
  sharesReserved: number;
  sharesTotal: number;
}

export type OfferStatus = "available" | "partial" | "reserved" | "sold";
export type ShareSlot = "sold" | "reserved" | "free";

export interface Offer {
  status: OfferStatus;
  canBuyWhole: boolean;
  canBuyShare: boolean;
  /** Sem cota livre, mas ainda pode voltar: oferece lista de espera. */
  waitlist: boolean;
  sharesFree: number;
  slots: ShareSlot[];
}

export const FREE_STATE = (sharesTotal = 4): SaleState => ({
  soldWhole: false,
  reservedWhole: false,
  sharesSold: 0,
  sharesReserved: 0,
  sharesTotal,
});

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.floor(n)));
}

function offer(status: OfferStatus, slots: ShareSlot[]): Offer {
  const sharesFree = slots.filter((s) => s === "free").length;
  return {
    status,
    canBuyWhole: status === "available",
    canBuyShare: sharesFree > 0 && (status === "available" || status === "partial"),
    waitlist: status === "reserved",
    sharesFree,
    slots,
  };
}

export function unitOffer(state: SaleState): Offer {
  const total = Math.max(1, clamp(state.sharesTotal, 1, Number.MAX_SAFE_INTEGER));
  const fill = (slot: ShareSlot) => Array.from({ length: total }, () => slot);

  if (state.soldWhole) return offer("sold", fill("sold"));
  if (state.reservedWhole) return offer("reserved", fill("reserved"));

  const sold = clamp(state.sharesSold, 0, total);
  const reserved = clamp(state.sharesReserved, 0, total - sold);
  const free = total - sold - reserved;
  const slots: ShareSlot[] = [
    ...Array.from({ length: sold }, () => "sold" as const),
    ...Array.from({ length: reserved }, () => "reserved" as const),
    ...Array.from({ length: free }, () => "free" as const),
  ];

  if (sold === total) return offer("sold", slots);
  if (free === 0) return offer("reserved", slots);
  if (sold + reserved === 0) return offer("available", slots);
  return offer("partial", slots);
}

/** Erros do estado, em portugues. Vazio = valido. */
export function validateSaleState(state: SaleState): string[] {
  const errors: string[] = [];
  const { soldWhole, reservedWhole, sharesSold, sharesReserved, sharesTotal } = state;
  const whole = (n: number) => Number.isInteger(n);

  if (!whole(sharesTotal) || sharesTotal < 1) errors.push("Total de cotas inválido.");
  if (!whole(sharesSold) || !whole(sharesReserved)) {
    errors.push("Cotas precisam ser números inteiros.");
  }
  if (sharesSold < 0 || sharesReserved < 0) errors.push("Cotas não podem ser negativas.");
  if (sharesSold + sharesReserved > sharesTotal) {
    errors.push(`Cotas vendidas e reservadas passam de ${sharesTotal}.`);
  }
  if (soldWhole && reservedWhole) errors.push("A unidade não pode estar vendida e reservada inteira.");
  if ((soldWhole || reservedWhole) && (sharesSold > 0 || sharesReserved > 0)) {
    errors.push("Unidade vendida ou reservada inteira não pode ter cotas.");
  }
  return errors;
}

/** Parte da taxa mensal de cada dono. Sem cotistas, o dono unico paga tudo. */
/**
 * Regras da mudanca de estado: a unidade inteira so pode ser vendida ou reservada
 * se nenhuma cota ja foi vendida ou reservada (as cotas tem dono). Para corrigir um
 * erro, zere as cotas primeiro e grave; depois marque a unidade inteira.
 */
export function validateTransition(before: SaleState, after: SaleState): string[] {
  const takingWhole = after.soldWhole || after.reservedWhole;
  const hadShares = before.sharesSold > 0 || before.sharesReserved > 0;
  if (takingWhole && hadShares) {
    return ["Esta unidade já tem cotas vendidas ou reservadas. Zere as cotas e salve antes de marcar a unidade inteira."];
  }
  return [];
}

export function adminFeePerOwner(feeMonth: number, owners: number): number {
  return owners > 1 ? feeMonth / owners : feeMonth;
}
