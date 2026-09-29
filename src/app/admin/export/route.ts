import { getDb, listLeads } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvCell(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET() {
  const sql = getDb();
  if (!sql) {
    return new Response("Banco de dados nao configurado.", { status: 503 });
  }

  try {
    const leads = await listLeads(sql);

    const header = [
      "id",
      "nome",
      "celular",
      "email",
      "consentimento",
      "origem",
      "user_agent",
      "criado_em",
    ];
    const rows = leads.map((l) =>
      [
        l.id,
        l.name,
        l.phone,
        l.email ?? "",
        l.consent ? "sim" : "nao",
        l.source ?? "",
        l.user_agent ?? "",
        l.created_at,
      ]
        .map(csvCell)
        .join(","),
    );

    const csv = "﻿" + [header.map(csvCell).join(","), ...rows].join("\r\n");
    const stamp = new Date().toISOString().slice(0, 10);

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-box-living-${stamp}.csv"`,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "erro desconhecido";
    return new Response(`Erro ao exportar: ${message}`, { status: 500 });
  }
}
