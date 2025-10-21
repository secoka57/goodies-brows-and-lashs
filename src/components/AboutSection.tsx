import { Button } from "./ui/button";
import { Award, Users, Heart, Star } from "lucide-react";
import studioInterior from "@/assets/studio-interior.jpg";

const AboutSection = () => {
  const highlights = [
    {
      icon: Award,
      title: "19 Years Excellence",
      description: "Nearly two decades of beauty artistry since 2006",
    },
    {
      icon: Users,
      title: "999+ Clients",
      description: "Trusted by clients across South Africa",
    },
    {
      icon: Heart,
      title: "Premium Care",
      description: "Only the finest products & techniques",
    },
    {
      icon: Star,
      title: "Expert Team",
      description: "99+ certified brow & lash specialists",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={studioInterior}
                alt="Goodies Studio Interior"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl border border-border max-w-xs">
              <div className="flex items-center gap-4">
                <div className="text-4xl">✨</div>
                <div>
                  <div className="font-serif text-2xl font-bold text-primary">19+</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
              <span className="text-sm font-medium text-accent-foreground">About Us</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
              Where Beauty Meets
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Precision & Passion
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2006 by Goodie Buyie Dlomo in the heart of Alexandra Township, Gauteng, 
              Goodies Brow & Lash Studio began with a simple passion — to help people look and 
              feel their best. What started as a small local beauty spot has grown into a trusted 
              name in brow and lash artistry, loved by clients across South Africa.
            </p>

            <p className="text-muted-foreground">
              Goodie's journey is one of dedication, creativity, and empowerment. With nearly two 
              decades of experience, she has perfected the art of enhancing natural beauty through 
              precision, care, and style. As we approach 2026, Goodie proudly celebrates a milestone 
              — 20 years of excellence, growth, and gratitude.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="p-2 rounded-full bg-primary/20">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity mt-4"
            >
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
