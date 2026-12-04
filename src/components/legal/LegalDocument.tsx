"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { L10n, Locale } from "@/i18n/locales";

const COPY = {
  backHome: {
    pt: "Voltar para o início",
    es: "Volver al inicio",
    en: "Back to home",
  },
  lastUpdated: {
    pt: "Última atualização:",
    es: "Última actualización:",
    en: "Last updated:",
  },
  /** Mostrado apenas em espanhol e ingles (ver LegalDocument). */
  translationNote: {
    pt: "Esta tradução serve para facilitar a leitura. Em caso de divergência, prevalece a versão em português.",
    es: "Esta traducción es para facilitar la lectura. En caso de divergencia, prevalece la versión en portugués.",
    en: "This translation is provided for reading convenience. In case of any divergence, the Portuguese version prevails.",
  },
} satisfies Record<string, L10n>;

const MONTHS: Array<{ pt: string; es: string; en: string }> = [
  { pt: "janeiro", es: "enero", en: "January" },
  { pt: "fevereiro", es: "febrero", en: "February" },
  { pt: "março", es: "marzo", en: "March" },
  { pt: "abril", es: "abril", en: "April" },
  { pt: "maio", es: "mayo", en: "May" },
  { pt: "junho", es: "junio", en: "June" },
  { pt: "julho", es: "julio", en: "July" },
  { pt: "agosto", es: "agosto", en: "August" },
  { pt: "setembro", es: "septiembre", en: "September" },
  { pt: "outubro", es: "octubre", en: "October" },
  { pt: "novembro", es: "noviembre", en: "November" },
  { pt: "dezembro", es: "diciembre", en: "December" },
];

const LAST_UPDATED_PATTERN = /^(\d{1,2}) de (\S+) de (\d{4})$/;

/**
 * Converte "29 de setembro de 2026" para o idioma pedido: es "29 de septiembre de 2026",
 * en "September 29, 2026". Texto fora do padrao (ou mes desconhecido) volta sem mudanca.
 */
export function localizeLastUpdated(value: string, locale: Locale): string {
  if (locale === "pt") return value;

  const match = LAST_UPDATED_PATTERN.exec(value);
  if (!match) return value;

  const [, day, monthPt, year] = match;
  const month = MONTHS.find((entry) => entry.pt === monthPt.toLowerCase());
  if (!month) return value;

  if (locale === "es") return `${day} de ${month.es} de ${year}`;
  return `${month.en} ${day}, ${year}`;
}

/** Layout das paginas legais (politica de privacidade, termos de uso). */
export function LegalDocument({ title, children }: { title: string; children: ReactNode }) {
  const { locale, t, href } = useLocale();

  return (
    <PageShell>
      <section className="bg-cream pt-28 pb-10 sm:pt-32">
        <Container className="max-w-3xl">
          <Link
            href={href("/")}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-olive"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t(COPY.backHome)}
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-ink-soft">
            {t(COPY.lastUpdated)} {localizeLastUpdated(siteConfig.legal.lastUpdated, locale)}
          </p>
          {locale !== "pt" && (
            <p className="mt-2 text-sm text-ink-soft">{t(COPY.translationNote)}</p>
          )}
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
