import type { CondoBlock } from "@/data/aerial-map";
import type { InventoryUnit } from "@/data/inventory";
import { validateSaleState, validateTransition, type SaleState } from "@/lib/sales/offer";
import { canWrite, ensureSchema, type Sql } from "./db";

interface UnitRow {
  id: string;
  code: string;
  block: string;
  floor: number;
  slot: number;
  whole_price: number;
  share_price: number;
  shares_total: number;
  admin_fee_month: number;
  sold_whole: boolean;
  reserved_whole: boolean;
  shares_sold: number;
  shares_reserved: number;
}

function saleOf(row: UnitRow): SaleState {
  return {
    soldWhole: row.sold_whole,
    reservedWhole: row.reserved_whole,
    sharesSold: row.shares_sold,
    sharesReserved: row.shares_reserved,
    sharesTotal: row.shares_total,
  };
}

/** Unidades do condominio, na ordem do mapa: bloco, andar, posicao. */
export async function listInventory(sql: Sql, condominium: string): Promise<InventoryUnit[]> {
  await ensureSchema(sql);
  const rows = await sql<UnitRow[]>`
    SELECT u.id, u.code, b.slug AS block, u.floor, u.slot, u.whole_price, u.share_price,
           u.shares_total, u.admin_fee_month, u.sold_whole, u.reserved_whole,
           u.shares_sold, u.shares_reserved
    FROM units u
    JOIN blocks b ON b.id = u.block_id
    JOIN condominiums c ON c.id = b.condominium_id
    WHERE c.slug = ${condominium}
    ORDER BY b.sort, u.floor, u.slot
  `;
  return rows.map((row) => ({
    code: row.code,
    block: row.block as CondoBlock,
    floor: row.floor === 1 ? 1 : 0,
    slot: row.slot,
    wholePrice: row.whole_price,
    sharePrice: row.share_price,
    adminFeeMonth: row.admin_fee_month,
    sale: saleOf(row),
  }));
}

/**
 * Grava o novo estado de venda de uma unidade e registra a mudanca no historico.
 * Lanca erro se a unidade nao existe ou se o estado e invalido (nada e gravado).
 */
export async function updateUnitSale(
  sql: Sql,
  condominium: string,
  code: string,
  next: SaleState,
): Promise<{ before: SaleState; after: SaleState }> {
  if (!canWrite(sql)) throw new Error("Banco remoto fora da producao: so leitura.");
  await ensureSchema(sql);
  const result = await sql.begin(async (tx) => {
    const [row] = await tx<UnitRow[]>`
      SELECT u.id, u.code, b.slug AS block, u.floor, u.slot, u.whole_price, u.share_price,
             u.shares_total, u.admin_fee_month, u.sold_whole, u.reserved_whole,
             u.shares_sold, u.shares_reserved
      FROM units u
      JOIN blocks b ON b.id = u.block_id
      JOIN condominiums c ON c.id = b.condominium_id
      WHERE c.slug = ${condominium} AND u.code = ${code}
      FOR UPDATE OF u
    `;
    if (!row) throw new Error(`Unidade ${code} não encontrada.`);

    const before = saleOf(row);
    // O total de cotas vem do banco, nunca do formulario.
    const after: SaleState = { ...next, sharesTotal: row.shares_total };
    const errors = [...validateSaleState(after), ...validateTransition(before, after)];
    if (errors.length > 0) throw new Error(errors.join(" "));

    await tx`
      UPDATE units SET
        sold_whole = ${after.soldWhole},
        reserved_whole = ${after.reservedWhole},
        shares_sold = ${after.sharesSold},
        shares_reserved = ${after.sharesReserved},
        updated_at = now()
      WHERE id = ${row.id}
    `;
    await tx`
      INSERT INTO unit_status_history (unit_id, before_state, after_state)
      VALUES (${row.id}, ${JSON.stringify(before)}::jsonb, ${JSON.stringify(after)}::jsonb)
    `;
    return { before, after };
  });
  return result as { before: SaleState; after: SaleState };
}
