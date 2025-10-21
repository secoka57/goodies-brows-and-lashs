import Topbar from "@/components/Topbar";
import NavbarNew from "@/components/NavbarNew";
import HeroCarousel from "@/components/HeroCarousel";
import AboutHome from "@/components/AboutHome";
import ServiceCarousel from "@/components/ServiceCarousel";
import AppointmentForm from "@/components/AppointmentForm";
import OpeningHours from "@/components/OpeningHours";
import PricingCarousel from "@/components/PricingCarousel";
import TeamSection from "@/components/TeamSection";
import TestimonialSection from "@/components/TestimonialSection";
import FooterNew from "@/components/FooterNew";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Topbar />
      <NavbarNew />
      <HeroCarousel />
      <AboutHome />
      
      {/* Service Section */}
      <section className="py-16 my-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-muted text-primary uppercase text-xs font-medium py-2 px-4 mb-4">
              Our Service
            </div>
            <h2 className="text-4xl font-bold">Goodies Brow & Lash Studio</h2>
          </div>
          <ServiceCarousel />
        </div>
      </section>

      <AppointmentForm />
      <OpeningHours />
      <PricingCarousel />
      <TeamSection />
      <TestimonialSection />
      <FooterNew />
      
      {/* Back to Top Button */}
      <a 
        href="#" 
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity shadow-lg z-50"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <i className="fas fa-angle-double-up"></i>
      </a>
    </div>
  );
};

export default Home;