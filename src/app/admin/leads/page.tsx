import type { Metadata } from "next";
import { getDb, listLeads, type LeadRow } from "@/lib/db";
import { log } from "@/lib/log";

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
  const sql = getDb();
  if (!sql) {
    return (
      <Shell count={null}>
        <p className="text-red-700">
          Banco de dados não configurado. Defina <code>POSTGRES_URL</code> no ambiente (Vercel →
          Storage → Create Database).
        </p>
      </Shell>
    );
  }

  let leads: LeadRow[] = [];
  try {
    leads = await listLeads(sql, 1000);
  } catch (err) {
    log.error("admin.list_failed", err);
    const message = err instanceof Error ? err.message : "Erro ao consultar o banco.";
    return (
      <Shell count={null}>
        <p className="text-red-700">Erro ao consultar o banco: {message}</p>
      </Shell>
    );
  }

  return (
    <Shell count={leads.length}>
      {leads.length === 0 ? (
        <p className="text-ink-soft">Nenhum lead capturado ainda.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {["Data", "Nome", "Celular", "E-mail", "Unidade", "Opção", "Consent.", "Origem"].map((h) => (
                  <th key={h} className="whitespace-nowrap border-b-2 border-line px-3 py-2 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className={cell}>{dateFmt.format(new Date(lead.created_at))}</td>
                  <td className={cell}>{lead.name}</td>
                  <td className={cell}>{lead.phone}</td>
                  <td className={cell}>{lead.email ?? "-"}</td>
                  <td className={cell}>{lead.unit_code ?? "-"}</td>
                  <td className={cell}>{optionLabel(lead.sale_option)}</td>
                  <td className={cell}>{lead.consent ? "sim" : "não"}</td>
                  <td className={cell}>{lead.source ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}

const cell = "whitespace-nowrap border-b border-line px-3 py-2";

const OPTION_LABEL: Record<string, string> = {
  whole: "Inteira",
  share: "Cota",
  waitlist: "Lista de espera",
};

function optionLabel(option: string | null | undefined): string {
  return option ? (OPTION_LABEL[option] ?? option) : "-";
}

function Shell({ count, children }: { count: number | null; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-2xl font-bold">
          Leads {count !== null && <span className="font-medium text-ink-soft">({count})</span>}
        </h1>
        {count !== null && count > 0 && (
          // /admin/export é uma rota (route.ts) que baixa o CSV, não uma página: <Link> tentaria pré-carregá-la.
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a
            href="/admin/export"
            className="rounded-full border border-olive px-4 py-1.5 text-sm font-semibold text-olive-dark"
          >
            Baixar CSV
          </a>
        )}
      </div>
      {children}
    </section>
  );
}
