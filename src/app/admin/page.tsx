import type { Metadata } from "next";
import { DEFAULT_CONDOMINIUM, type InventoryUnit } from "@/data/inventory";
import { getDb } from "@/lib/db";
import { isReadOnlyDeployment } from "@/lib/deployment";
import { listInventory } from "@/lib/inventory-db";
import { log } from "@/lib/log";
import { UnitRow } from "./UnitRow";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Unidades",
  robots: { index: false, follow: false },
};

const BLOCKS: Array<{ id: InventoryUnit["block"]; name: string }> = [
  { id: "frente", name: "Bloco da frente" },
  { id: "lado", name: "Bloco lateral" },
];

export default async function AdminUnitsPage() {
  const sql = getDb();
  if (!sql) {
    return (
      <Notice>
        Banco de dados não configurado. Defina <code>POSTGRES_URL</code> no ambiente.
      </Notice>
    );
  }

  let units: InventoryUnit[];
  try {
    units = await listInventory(sql, DEFAULT_CONDOMINIUM);
  } catch (err) {
    log.error("admin.inventory_failed", err);
    return <Notice>Erro ao consultar o banco: {err instanceof Error ? err.message : "desconhecido"}.</Notice>;
  }

  if (units.length === 0) {
    return (
      <Notice>
        As tabelas de venda ainda não existem neste banco. Elas são criadas sozinhas no site
        oficial depois da publicação.
      </Notice>
    );
  }

  const readOnly = isReadOnlyDeployment();

  return (
    <section>
      <h1 className="text-2xl font-bold">Unidades</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink-soft">
        Marque as cotas vendidas e reservadas, ou a venda e a reserva da unidade inteira. O site
        mostra a mudança em segundos. Cada gravação fica registrada no histórico.
      </p>
      {BLOCKS.map((block) => (
        <div key={block.id} className="mt-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-terracotta">{block.name}</h2>
          <ul className="flex flex-col gap-3">
            {units
              .filter((unit) => unit.block === block.id)
              .map((unit) => (
                <li key={unit.code}>
                  <UnitRow unit={unit} disabled={readOnly} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink">{children}</p>;
}
