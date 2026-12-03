import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { StudioDetail } from "@/components/studio/StudioDetail";
import { getStudio, studios } from "@/data/studios";

interface StudioPageProps {
  params: Promise<{ slug: string }>;
}

/** Uma pagina estatica por studio cadastrado; slugs desconhecidos viram 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return studios.map((studio) => ({ slug: studio.id }));
}

export async function generateMetadata({ params }: StudioPageProps): Promise<Metadata> {
  const studio = getStudio((await params).slug);
  if (!studio) return {};

  // Metadata fica em portugues: le o valor pt dos campos traduziveis.
  const name = studio.name.pt;
  const description = studio.description[0].pt;
  const path = `/studios/${studio.id}`;
  return {
    title: name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: name,
      description,
      url: path,
      images: [{ url: studio.image, alt: studio.imageAlt.pt }],
    },
    twitter: {
      title: name,
      description,
      images: [studio.image],
    },
  };
}

export default async function StudioPage({ params }: StudioPageProps) {
  const studio = getStudio((await params).slug);
  if (!studio) notFound();

  return (
    <PageShell>
      <StudioDetail studio={studio} />
    </PageShell>
  );
}
