import { NextResponse } from "next/server";
import { countRecentLeads, getDb, insertLead } from "@/lib/db";
import { isReadOnlyDeployment } from "@/lib/deployment";
import { validateLead, hasErrors, normalizeLead, parseLeadContext } from "@/lib/lead";
import { log } from "@/lib/log";
import { LEAD_RATE_LIMIT, clientIp, hashIp, isOverLeadLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/lead
 * Grava um lead do formulario da landing (painel da unidade ou formulario geral),
 * com a unidade e a opcao de compra quando vierem do painel.
 *
 * Respostas:
 *  201 { ok: true }                 -> gravado
 *  400 { ok: false, errors }        -> validacao falhou
 *  429 { ok: false, error: "rate_limited" } -> envios demais do mesmo visitante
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
    log.warn("lead.honeypot_triggered");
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

  // So leitura (previa, ou banco remoto fora da producao): responde como gravado, sem gravar.
  if (isReadOnlyDeployment()) {
    log.warn("lead.read_only_skipped");
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const sql = getDb();
  if (!sql) {
    log.error("lead.storage_unconfigured", "Defina POSTGRES_URL (Vercel > Storage > Create Database).");
    return NextResponse.json(
      { ok: false, error: "storage_unconfigured" },
      { status: 503 },
    );
  }

  const ip = clientIp(request.headers);
  const ipHash = ip ? hashIp(ip) : null;

  try {
    if (ipHash) {
      const recent = await countRecentLeads(sql, ipHash, LEAD_RATE_LIMIT.windowMinutes);
      if (isOverLeadLimit(recent)) {
        log.warn("lead.rate_limited", { recent });
        return NextResponse.json(
          { ok: false, error: "rate_limited" },
          { status: 429, headers: { "Retry-After": String(LEAD_RATE_LIMIT.windowMinutes * 60) } },
        );
      }
    }

    const source = String(body.source ?? "formulario").slice(0, 60);
    const context = parseLeadContext(body);
    await insertLead(sql, {
      ...normalizeLead(input),
      source,
      userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
      ipHash,
      ...context,
    });
    log.info("lead.created", { source, unit: context.unitCode, option: context.saleOption });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    log.error("lead.insert_failed", err);
    return NextResponse.json(
      { ok: false, error: "internal" },
      { status: 500 },
    );
  }
}
