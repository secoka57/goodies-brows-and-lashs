import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury beauty salon ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30">
            <span className="text-sm font-medium text-accent-foreground">✨ Goodies Brow & Lash Studio</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
            Elevate Your
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Natural Beauty
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            At Goodies Brow & Lash Studio, beauty begins with detail. We specialize in enhancing 
            your natural look through expertly crafted lashes and beautifully shaped brows — 
            bringing confidence, elegance, and glow to every client.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all text-base px-8 py-6 group"
            >
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 hover:bg-accent/10 text-base px-8 py-6"
            >
              View Services
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
            <div>
              <div className="text-3xl font-serif font-bold text-primary">999+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary">19+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-primary">99+</div>
              <div className="text-sm text-muted-foreground">Brow & Lash Specialists</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
