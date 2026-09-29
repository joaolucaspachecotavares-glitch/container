import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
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

  const description = studio.description[0];
  const path = `/studios/${studio.id}`;
  return {
    title: studio.name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: studio.name,
      description,
      url: path,
      images: [{ url: studio.image, alt: studio.imageAlt }],
    },
    twitter: {
      title: studio.name,
      description,
      images: [studio.image],
    },
  };
}

export default async function StudioPage({ params }: StudioPageProps) {
  const studio = getStudio((await params).slug);
  if (!studio) notFound();

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-olive-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />
      <main id="conteudo">
        <span id="top" aria-hidden="true" />
        <StudioDetail studio={studio} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
