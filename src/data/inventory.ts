/**
 * ============================================================================
 *  INVENTARIO DE VENDA (fallback estatico)
 * ============================================================================
 *  O estado real de cada unidade (vendida, cotas vendidas e reservadas) fica
 *  no banco e e editado no /admin. Este arquivo so e usado quando o banco
 *  nao responde: mostra as 16 unidades livres, nos precos de venda.
 * ============================================================================
 */

import { FREE_STATE, type SaleState } from "@/lib/sales/offer";
import { condoUnits, type CondoBlock } from "./aerial-map";

export const SALE_PRICES = {
  whole: 120000,
  share: 40000,
  sharesTotal: 4,
  /** Por container, dividida entre os cotistas. */
  adminFeeMonth: 400,
} as const;

export const DEFAULT_CONDOMINIUM = "ingleses";

export interface InventoryUnit {
  /** Numero exibido no site, ex.: "101". */
  code: string;
  block: CondoBlock;
  floor: 0 | 1;
  slot: number;
  wholePrice: number;
  sharePrice: number;
  adminFeeMonth: number;
  sale: SaleState;
}

export interface Inventory {
  condominium: string;
  source: "db" | "static";
  units: InventoryUnit[];
}

export function staticInventory(condominium: string = DEFAULT_CONDOMINIUM): Inventory {
  return {
    condominium,
    source: "static",
    units: condoUnits.map((unit) => ({
      code: unit.id,
      block: unit.block,
      floor: unit.floor,
      slot: unit.slot,
      wholePrice: SALE_PRICES.whole,
      sharePrice: SALE_PRICES.share,
      adminFeeMonth: SALE_PRICES.adminFeeMonth,
      sale: FREE_STATE(SALE_PRICES.sharesTotal),
    })),
  };
}
