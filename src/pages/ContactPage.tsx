import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { MapPin } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                <span className="text-sm font-medium text-accent-foreground">Let's Connect</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold">
                Contact Us
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We'd love to hear from you and help you achieve your beauty goals
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <Contact />

        {/* Map Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-8">
                <MapPin className="w-6 h-6 text-primary" />
                <h2 className="font-serif text-3xl font-bold">Find Us</h2>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-border h-[450px] bg-muted/30 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold mb-2">29a Roxburghe Ave</p>
                  <p className="text-muted-foreground">Randburg, 2196, Gauteng, South Africa</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=29a+Roxburghe+Ave+Randburg+2196+South+Africa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-primary hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
