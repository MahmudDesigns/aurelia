import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import PressMarquee from "@/components/PressMarquee";
import Listings from "@/components/Listings";
import StoryScrub from "@/components/StoryScrub";
import MapSection from "@/components/MapSection";
import VirtualTour from "@/components/VirtualTour";
import BeforeAfter from "@/components/BeforeAfter";
import Calculator from "@/components/Calculator";
import Neighborhood from "@/components/Neighborhood";
import Counters from "@/components/Counters";
import Agents from "@/components/Agents";
import ViewingForm from "@/components/ViewingForm";
import Testimonials from "@/components/Testimonials";
import CompareSection from "@/components/CompareSection";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

/**
 * Aurelia Estates — a single catalogue, ordered like a printed plate:
 * cover, index of holdings, the standard, the atlas, the tour, the numbers,
 * the desk, the enquiry, the record, the comparison, the questions.
 */
export default function HomePage() {
  return (
    <Shell>
      <main>
        <Hero />
        <PressMarquee />
        <Listings />
        <StoryScrub />
        <MapSection />
        <VirtualTour />
        <BeforeAfter />
        <Calculator />
        <Neighborhood />
        <Counters />
        <Agents />
        <ViewingForm />
        <Testimonials />
        <CompareSection />
        <Faq />
      </main>
      <Footer />
    </Shell>
  );
}
