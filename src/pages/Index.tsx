import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AboutSection from "@/components/AboutSection";
import OpenHours from "@/components/OpenHours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <AboutSection />
        <OpenHours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
