import { toCsv } from "@/lib/csv";
import { getDb, listLeads } from "@/lib/db";
import { log } from "@/lib/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HEADER = [
  "id",
  "nome",
  "celular",
  "email",
  "unidade",
  "opcao",
  "consentimento",
  "origem",
  "user_agent",
  "criado_em",
];

export async function GET() {
  const sql = getDb();
  if (!sql) {
    return new Response("Banco de dados nao configurado.", { status: 503 });
  }

  try {
    const leads = await listLeads(sql);
    const rows = leads.map((l) => [
      l.id,
      l.name,
      l.phone,
      l.email ?? "",
      l.unit_code ?? "",
      l.sale_option ?? "",
      l.consent ? "sim" : "nao",
      l.source ?? "",
      l.user_agent ?? "",
      l.created_at,
    ]);
    const stamp = new Date().toISOString().slice(0, 10);
    log.info("admin.leads_exported", { count: leads.length });

    return new Response(toCsv(HEADER, rows), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-box-living-${stamp}.csv"`,
      },
    });
  } catch (err) {
    log.error("admin.export_failed", err);
    return new Response("Erro ao exportar os leads. Veja os logs da Vercel.", { status: 500 });
  }
}
