import type { Metadata } from "next";
import { isReadOnlyDeployment } from "@/lib/deployment";
import { AdminTabs } from "./AdminTabs";

export const metadata: Metadata = {
  title: "Painel",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-8 text-ink sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg font-bold">Box Living · Painel</p>
        <AdminTabs />
      </header>
      {isReadOnlyDeployment() && (
        <p role="status" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Modo só leitura (prévia, ou banco remoto fora da produção): o painel só mostra os dados
          e não grava nada. Para mudar o status das unidades, use o painel do site oficial.
        </p>
      )}
      {children}
    </main>
  );
}
