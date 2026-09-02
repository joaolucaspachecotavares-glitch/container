import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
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

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-olive-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteudo
      </a>

      <Header />

      <main id="conteudo">
        <span id="top" aria-hidden="true" />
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
