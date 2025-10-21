import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { Button } from "@/components/ui/button";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                <span className="text-sm font-medium text-accent-foreground">What We Offer</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold">
                Our Services
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Premium beauty treatments tailored to enhance your unique features
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <Services />

        {/* Additional Services */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-serif text-3xl font-bold mb-8 text-center">
                Additional Treatments
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    name: "Brow Shaping",
                    price: "From R50",
                    duration: "30 min",
                  },
                  {
                    name: "Face Threading (Excl. Brow)",
                    price: "From R70",
                    duration: "30 min",
                  },
                  {
                    name: "Wax Nose",
                    price: "From R40",
                    duration: "15 min",
                  },
                  {
                    name: "Classic Lash Removal",
                    price: "R150",
                    duration: "45 min",
                  },
                  {
                    name: "Volume Lash Removal",
                    price: "R200",
                    duration: "60 min",
                  },
                  {
                    name: "Lash Bath & Maintenance",
                    price: "R100",
                    duration: "30 min",
                  },
                ].map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-6 bg-background rounded-lg border border-border hover:shadow-md transition-all"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">{service.name}</h3>
                      <p className="text-sm text-muted-foreground">{service.duration}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-primary">{service.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 bg-gradient-to-r from-primary/10 to-accent/10 p-12 rounded-2xl border border-border">
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground">
                Book your appointment today and experience the Goodies difference
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Schedule Your Appointment
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
