import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { CondoAerialSection } from "@/components/aerial/CondoAerialSection";
import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Benefits } from "@/components/sections/Benefits";
import { Studios } from "@/components/sections/Studios";
import { GallerySection } from "@/components/sections/GallerySection";
import { InteriorTour } from "@/components/sections/InteriorTour";
import { Process } from "@/components/sections/Process";
import { Amenities } from "@/components/sections/Amenities";
import { Sustainability } from "@/components/sections/Sustainability";
import { Location } from "@/components/sections/Location";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { LeadGateModal } from "@/components/lead/LeadGateModal";
import { SkipLink } from "@/components/layout/SkipLink";
import { getInventory } from "@/lib/inventory";

// O estado das unidades vem do banco (cache de 5 min, renovado na hora pelo /admin).
// Uma pagina montada com o inventario reserva (banco fora) nao fica congelada.
export const revalidate = 300;

export default async function HomePage() {
  const inventory = await getInventory();
  return (
    <>
      <SkipLink />

      <Header />

      <main id="conteudo">
        <span id="top" aria-hidden="true" />
        <CondoAerialSection inventory={inventory} />
        <Hero />
        <Concept />
        <Benefits />
        <Studios />
        <GallerySection />
        <InteriorTour />
        <Process />
        <Amenities />
        <Sustainability />
        <Location />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <WhatsAppFloat />
      <LeadGateModal />
    </>
  );
}
