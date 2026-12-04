import { jsonLdHtml } from "@/lib/structured-data";

/** Bloco de dados estruturados (schema.org). O JSON sai com `<` escapado. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />;
}
