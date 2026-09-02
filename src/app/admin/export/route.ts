import { getDb, ensureLeadsTable, isDbConfigured, type LeadRow } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvCell(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!isDbConfigured()) {
    return new Response("Banco de dados nao configurado.", { status: 503 });
  }

  const sql = getDb();
  try {
    if (!sql) return new Response("Conexao indisponivel.", { status: 503 });
    await ensureLeadsTable(sql);
    const leads = await sql<LeadRow[]>`
      SELECT id, name, phone, email, consent, source, user_agent, created_at
      FROM leads
      ORDER BY created_at DESC
    `;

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
