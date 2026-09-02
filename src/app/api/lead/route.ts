import { NextResponse } from "next/server";
import { getDb, ensureLeadsTable } from "@/lib/db";
import { validateLead, hasErrors, normalizeLead } from "@/lib/lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/lead
 * Grava um lead capturado no modal de entrada da landing page.
 *
 * Respostas:
 *  201 { ok: true }                 -> gravado
 *  400 { ok: false, errors }        -> validacao falhou
 *  503 { ok: false, error: "storage_unconfigured" } -> banco nao configurado
 *  500 { ok: false, error: "internal" }
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  // Honeypot: campo que humanos nunca preenchem.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const input = {
    name: String(body.name ?? ""),
    phone: String(body.phone ?? ""),
    email: String(body.email ?? ""),
    consent: body.consent === true,
  };

  const errors = validateLead(input);
  if (hasErrors(errors)) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const sql = getDb();
  if (!sql) {
    console.error(
      "[/api/lead] Banco nao configurado. Defina POSTGRES_URL (Vercel > Storage > Create Database).",
    );
    return NextResponse.json(
      { ok: false, error: "storage_unconfigured" },
      { status: 503 },
    );
  }

  const lead = normalizeLead(input);
  const source = String(body.source ?? "modal-entrada").slice(0, 60);
  const userAgent = (request.headers.get("user-agent") ?? "").slice(0, 300);

  try {
    await ensureLeadsTable(sql);
    await sql`
      INSERT INTO leads (name, phone, email, consent, source, user_agent)
      VALUES (${lead.name}, ${lead.phone}, ${lead.email}, ${lead.consent}, ${source}, ${userAgent})
    `;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[/api/lead] Falha ao gravar lead:", err);
    return NextResponse.json(
      { ok: false, error: "internal" },
      { status: 500 },
    );
  }
}
