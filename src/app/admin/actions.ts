"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { DEFAULT_CONDOMINIUM } from "@/data/inventory";
import { getDb } from "@/lib/db";
import { isReadOnlyDeployment } from "@/lib/deployment";
import { INVENTORY_TAG } from "@/lib/inventory";
import { updateUnitSale } from "@/lib/inventory-db";
import { log } from "@/lib/log";
import { validateSaleState } from "@/lib/sales/offer";
import { parseSaleForm } from "@/lib/sale-form";
import { isSameOrigin } from "@/lib/same-origin";

export type SaveResult = { ok: true; code: string } | { ok: false; code?: string; error: string };

/** Grava o estado de venda de uma unidade (formulario da aba Unidades). */
export async function saveUnitSale(_prev: SaveResult | null, form: FormData): Promise<SaveResult> {
  if (isReadOnlyDeployment()) {
    return { ok: false, error: "Modo só leitura (prévia ou banco remoto fora da produção). Mude o status no site oficial." };
  }

  const h = await headers();
  if (!isSameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"))) {
    log.warn("admin.cross_origin_blocked", { origin: h.get("origin") ?? "" });
    return { ok: false, error: "Pedido recusado: origem inválida." };
  }

  const parsed = parseSaleForm(form);
  if ("error" in parsed) return { ok: false, error: parsed.error };
  const { code, state } = parsed;

  const errors = validateSaleState(state);
  if (errors.length > 0) return { ok: false, code, error: errors.join(" ") };

  const sql = getDb();
  if (!sql) return { ok: false, code, error: "Banco de dados não configurado." };

  try {
    const { before, after } = await updateUnitSale(sql, DEFAULT_CONDOMINIUM, code, state);
    log.info("admin.unit_updated", { code, before: JSON.stringify(before), after: JSON.stringify(after) });
  } catch (err) {
    log.error("admin.unit_update_failed", err, { code });
    return { ok: false, code, error: err instanceof Error ? err.message : "Erro ao salvar." };
  }

  revalidateTag(INVENTORY_TAG);
  revalidatePath("/admin");
  return { ok: true, code };
}
