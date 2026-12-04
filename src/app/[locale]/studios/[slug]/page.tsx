import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { StudioDetail } from "@/components/studio/StudioDetail";
import { getStudio, studios } from "@/data/studios";
import { DEFAULT_LOCALE, isLocale, type L10n } from "@/i18n/locales";
import { STUDIO_SEO, pageMetadata } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";

interface StudioPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

const HOME_LABEL: L10n = { pt: "Início", es: "Inicio", en: "Home" };

/** Uma pagina estatica por studio cadastrado; slugs desconhecidos viram 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return studios.map((studio) => ({ slug: studio.id }));
}

export async function generateMetadata({ params }: StudioPageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const studio = getStudio(slug);
  if (!studio) return {};
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return pageMetadata(locale, `/studios/${studio.id}`, STUDIO_SEO[locale]);
}

export default async function StudioPage({ params }: StudioPageProps) {
  const { locale: raw, slug } = await params;
  const studio = getStudio(slug);
  if (!studio) notFound();
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  return (
    <PageShell>
      <StudioDetail studio={studio} />
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: HOME_LABEL[locale], path: "/" },
          { name: studio.name[locale], path: `/studios/${studio.id}` },
        ])}
      />
    </PageShell>
  );
}
