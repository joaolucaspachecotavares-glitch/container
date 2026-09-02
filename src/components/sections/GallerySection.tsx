import { Section, SectionHeader } from "@/components/ui/Section";
import { Gallery } from "@/components/gallery/Gallery";

export function GallerySection() {
  return (
    <Section id="galeria" tone="cream">
      <SectionHeader
        eyebrow="Galeria"
        title="Conheca cada detalhe da Box Living"
        description="Fachadas, interiores e o processo de construcao. Clique em qualquer foto para ampliar e navegar."
      />
      <div className="mt-10">
        <Gallery />
      </div>
    </Section>
  );
}
