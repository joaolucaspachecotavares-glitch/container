import type { Metadata } from "next";
import { getDb, ensureLeadsTable, isDbConfigured, type LeadRow } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

const dateFmt = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export default async function AdminLeadsPage() {
  if (!isDbConfigured()) {
    return (
      <Shell count={null}>
        <p style={{ color: "#b91c1c" }}>
          Banco de dados nao configurado. Defina <code>POSTGRES_URL</code> no
          ambiente (Vercel &rarr; Storage &rarr; Create Database).
        </p>
      </Shell>
    );
  }

  const sql = getDb();
  let leads: LeadRow[] = [];
  let error: string | null = null;

  try {
    if (!sql) throw new Error("conexao indisponivel");
    await ensureLeadsTable(sql);
    const rows = await sql<LeadRow[]>`
      SELECT id, name, phone, email, consent, source, user_agent, created_at
      FROM leads
      ORDER BY created_at DESC
      LIMIT 1000
    `;
    leads = Array.from(rows);
  } catch (err) {
    error = err instanceof Error ? err.message : "Erro ao consultar o banco.";
  }

  if (error) {
    return (
      <Shell count={null}>
        <p style={{ color: "#b91c1c" }}>Erro ao consultar o banco: {error}</p>
      </Shell>
    );
  }

  return (
    <Shell count={leads.length}>
      {leads.length === 0 ? (
        <p style={{ color: "#5e6253" }}>Nenhum lead capturado ainda.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              fontSize: 14,
            }}
          >
            <thead>
              <tr>
                {["Data", "Nome", "Celular", "E-mail", "Consent.", "Origem"].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "8px 12px",
                        borderBottom: "2px solid #e6dfcd",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td style={cell}>{dateFmt.format(new Date(lead.created_at))}</td>
                  <td style={cell}>{lead.name}</td>
                  <td style={cell}>{lead.phone}</td>
                  <td style={cell}>{lead.email ?? "-"}</td>
                  <td style={cell}>{lead.consent ? "sim" : "nao"}</td>
                  <td style={cell}>{lead.source ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}

const cell: React.CSSProperties = {
  padding: "8px 12px",
  borderBottom: "1px solid #efe9da",
  whiteSpace: "nowrap",
};

function Shell({
  count,
  children,
}: {
  count: number | null;
  children: React.ReactNode;
}) {
  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "32px 20px 64px",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        color: "#20231d",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
          Leads &mdash; Box Living{" "}
          {count !== null && (
            <span style={{ color: "#5e6253", fontWeight: 500 }}>({count})</span>
          )}
        </h1>
        {count !== null && count > 0 && (
          <a
            href="/admin/export"
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#384a2c",
              textDecoration: "none",
              border: "1px solid #6d7c5f",
              borderRadius: 999,
              padding: "6px 14px",
            }}
          >
            Baixar CSV
          </a>
        )}
      </header>
      {children}
    </main>
  );
}
