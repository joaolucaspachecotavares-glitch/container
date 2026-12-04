import { SALE_PRICES, type InventoryUnit } from "@/data/inventory";
import type { L10n, Locale } from "@/i18n/locales";
import { adminFeePerOwner, unitOffer, type Offer, type OfferStatus } from "./offer";

/** O que a pessoa pode pedir pelo WhatsApp numa unidade. */
export type SaleOption = "whole" | "share" | "waitlist";

export const OFFER_STATUS_LABEL: Record<OfferStatus, L10n> = {
  available: { pt: "Disponível", es: "Disponible", en: "Available" },
  partial: { pt: "Cotas disponíveis", es: "Fracciones disponibles", en: "Shares available" },
  reserved: { pt: "Reservada", es: "Reservada", en: "Reserved" },
  sold: { pt: "Vendida", es: "Vendida", en: "Sold" },
};

/** Reais com o separador de milhar do idioma: "R$ 120.000" (pt/es), "R$ 120,000" (en). */
export function formatBRL(value: number, locale: Locale): string {
  return `R$ ${Math.round(value).toLocaleString(locale === "en" ? "en-US" : "pt-BR")}`;
}

/** Contagem por estado só das unidades que estão no mapa (e têm linha no inventário). */
export function legendCounts(mapCodes: readonly string[], units: readonly InventoryUnit[]): Record<OfferStatus, number> {
  const counts: Record<OfferStatus, number> = { available: 0, partial: 0, reserved: 0, sold: 0 };
  for (const code of mapCodes) {
    const unit = units.find((u) => u.code === code);
    if (unit) counts[unitOffer(unit.sale).status] += 1;
  }
  return counts;
}

/** Botões de compra conforme a regra do spec (seção 5). */
export function purchaseOptions(offer: Offer): SaleOption[] {
  const options: SaleOption[] = [];
  if (offer.canBuyWhole) options.push("whole");
  if (offer.canBuyShare) options.push("share");
  if (offer.waitlist) options.push("waitlist");
  return options;
}

/** Linha de preço do cartão do mapa. */
export function priceLine(unit: InventoryUnit, locale: Locale): string {
  const offer = unitOffer(unit.sale);
  const whole = formatBRL(unit.wholePrice, locale);
  const share = formatBRL(unit.sharePrice, locale);
  const total = unit.sale.sharesTotal;
  switch (offer.status) {
    case "available":
      return { pt: `${whole} ou cotas de ${share}`, es: `${whole} o fracciones de ${share}`, en: `${whole} or shares of ${share}` }[locale];
    case "partial":
      return {
        pt: `${offer.sharesFree} de ${total} cotas livres · ${share}`,
        es: `${offer.sharesFree} de ${total} fracciones libres · ${share}`,
        en: `${offer.sharesFree} of ${total} shares free · ${share}`,
      }[locale];
    default:
      return OFFER_STATUS_LABEL[offer.status][locale];
  }
}

/** Taxa de administração; com cotas à venda, mostra também a parte de cada cotista. */
export function feeLine(unit: InventoryUnit, locale: Locale): string {
  const total = unit.sale.sharesTotal;
  const fee = formatBRL(unit.adminFeeMonth, locale);
  const perUnit = { pt: `${fee}/mês por unidade`, es: `${fee}/mes por unidad`, en: `${fee}/month per unit` }[locale];
  if (!unitOffer(unit.sale).canBuyShare) return perUnit;
  const part = formatBRL(adminFeePerOwner(unit.adminFeeMonth, total), locale);
  return {
    pt: `${perUnit} · ${part}/mês por cotista, com ${total} cotistas`,
    es: `${perUnit} · ${part}/mes por copropietario, con ${total} copropietarios`,
    en: `${perUnit} · ${part}/month per shareholder, with ${total} shareholders`,
  }[locale];
}

/** Preços da primeira tela, de `SALE_PRICES`. */
export function salesSummary(locale: Locale): { from: string; whole: string; fee: string } {
  const share = formatBRL(SALE_PRICES.share, locale);
  const whole = formatBRL(SALE_PRICES.whole, locale);
  const fee = formatBRL(SALE_PRICES.adminFeeMonth, locale);
  switch (locale) {
    case "es":
      return {
        from: `Desde ${share} la fracción`,
        whole: `Unidad entera por ${whole}, hasta en 3 pagos`,
        fee: `Tasa de administración de ${fee}/mes por contenedor, dividida entre los copropietarios`,
      };
    case "en":
      return {
        from: `From ${share} a share`,
        whole: `Whole unit for ${whole}, in up to 3 instalments`,
        fee: `Management fee of ${fee}/month per container, split between the co-owners`,
      };
    default:
      return {
        from: `A partir de ${share} a cota`,
        whole: `Unidade inteira por ${whole}, em até 3x`,
        fee: `Taxa de administração de ${fee}/mês por container, dividida entre os cotistas`,
      };
  }
}
