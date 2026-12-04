import type { InventoryUnit } from "@/data/inventory";
import type { L10n, Locale } from "@/i18n/locales";
import { unitOffer } from "./offer";
import { formatBRL, type SaleOption } from "./present";

// En español, "cuota" también es "parcela": la parte de la unidad se llama "fracción".

const BLOCK = {
  frente: { pt: "bloco da frente", es: "bloque del frente", en: "front block" },
  lado: { pt: "bloco lateral", es: "bloque lateral", en: "side block" },
} as const;

const FLOOR = {
  0: { pt: "térreo", es: "planta baja", en: "ground floor" },
  1: { pt: "superior", es: "planta alta", en: "upper floor" },
} as const;

/** Mensagem pronta do WhatsApp para uma unidade e uma opção, no idioma ativo. */
export function unitWhatsAppMessage(unit: InventoryUnit, option: SaleOption, locale: Locale): string {
  const where = `${unit.code} (${BLOCK[unit.block][locale]}, ${FLOOR[unit.floor][locale]})`;
  const whole = formatBRL(unit.wholePrice, locale);
  const share = formatBRL(unit.sharePrice, locale);
  const left = unitOffer(unit.sale).sharesFree;

  if (option === "whole") {
    return {
      pt: `Olá! Tenho interesse em comprar a unidade ${where} da Box Living INTEIRA, por ${whole}.`,
      es: `¡Hola! Me interesa comprar la unidad ${where} de Box Living ENTERA, por ${whole}.`,
      en: `Hi! I'm interested in buying unit ${where} at Box Living as a WHOLE unit, for ${whole}.`,
    }[locale];
  }

  if (option === "share") {
    const remaining = {
      pt: left === 1 ? "Vi que resta 1 cota." : `Vi que restam ${left} cotas.`,
      es: left === 1 ? "Vi que queda 1 fracción." : `Vi que quedan ${left} fracciones.`,
      en: left === 1 ? "I saw there is 1 share left." : `I saw there are ${left} shares left.`,
    }[locale];
    return {
      pt: `Olá! Tenho interesse em comprar 1 cota da unidade ${where} da Box Living, por ${share}. ${remaining}`,
      es: `¡Hola! Me interesa comprar 1 fracción de la unidad ${where} de Box Living, por ${share}. ${remaining}`,
      en: `Hi! I'm interested in buying 1 share of unit ${where} at Box Living, for ${share}. ${remaining}`,
    }[locale];
  }

  return {
    pt: `Olá! A unidade ${where} da Box Living está reservada. Quero entrar na lista de espera.`,
    es: `¡Hola! La unidad ${where} de Box Living está reservada. Quiero entrar en la lista de espera.`,
    en: `Hi! Unit ${where} at Box Living is reserved. I'd like to join the waiting list.`,
  }[locale];
}

/** Mensagem do botão da primeira tela (sem unidade escolhida). */
export const generalSaleMessage: L10n = {
  pt: "Olá! Vi no site os studios à venda da Box Living em Ingleses e quero saber das unidades e cotas disponíveis.",
  es: "¡Hola! Vi en el sitio los studios en venta de Box Living en Ingleses y quiero saber qué unidades y fracciones hay disponibles.",
  en: "Hi! I saw the Box Living studios for sale in Ingleses on the website and would like to know which units and shares are available.",
};
