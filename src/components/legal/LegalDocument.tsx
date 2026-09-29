import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

/** Layout das paginas legais (politica de privacidade, termos de uso). */
export function LegalDocument({ title, children }: { title: string; children: ReactNode }) {
  return (
    <PageShell>
      <section className="bg-cream pt-28 pb-10 sm:pt-32">
        <Container className="max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para o início
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-ink-soft">
            Última atualização: {siteConfig.legal.lastUpdated}
          </p>
        </Container>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <Container className="max-w-3xl space-y-10 leading-relaxed text-ink-soft">
          {children}
        </Container>
      </section>
    </PageShell>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}
