import { unstable_cache } from "next/cache";
import {
  DEFAULT_CONDOMINIUM,
  staticInventory,
  type Inventory,
  type InventoryUnit,
} from "@/data/inventory";
import { getDb } from "./db";
import { listInventory } from "./inventory-db";
import { log } from "./log";

/** O /admin revalida esta tag ao salvar: o site mostra a mudanca sem deploy. */
export const INVENTORY_TAG = "inventory";

/**
 * Monta o inventario a partir de uma leitura do banco. Sem banco, com erro ou
 * sem unidades, usa o inventario estatico (todas livres) e registra o motivo.
 */
export async function loadInventory(
  condominium: string,
  read: () => Promise<InventoryUnit[] | null>,
): Promise<Inventory> {
  try {
    const units = await read();
    if (units && units.length > 0) return { condominium, source: "db", units };
    if (units) log.warn("inventory.empty", { condominium });
  } catch (err) {
    log.error("inventory.read_failed", err);
  }
  return staticInventory(condominium);
}

// So a leitura que deu certo fica em cache: um erro lanca e nao e guardado,
// para o site nao mostrar "tudo livre" por varios minutos depois de uma falha.
const readCached = unstable_cache(
  async (condominium: string): Promise<InventoryUnit[] | null> => {
    const sql = getDb();
    return sql ? listInventory(sql, condominium) : null;
  },
  ["inventory-v1"],
  { tags: [INVENTORY_TAG], revalidate: 300 },
);

export function getInventory(condominium: string = DEFAULT_CONDOMINIUM): Promise<Inventory> {
  return loadInventory(condominium, () => readCached(condominium));
}
