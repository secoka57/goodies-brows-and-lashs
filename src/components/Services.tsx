import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Eye, Sparkles, Heart, Check } from "lucide-react";
import browService from "@/assets/brow-service.jpg";
import lashService from "@/assets/lash-service.jpg";

const Services = () => {
  const services = [
    {
      icon: Eye,
      title: "Classic Full Set",
      description: "Timeless elegance with natural-looking lashes",
      image: lashService,
      features: [
        "Classic full set - R550",
        "3-week fill - R380",
        "2-week fill - R350",
        "Natural, elegant look",
      ],
      price: "From R550",
    },
    {
      icon: Sparkles,
      title: "Hybrid Full Set",
      description: "The perfect blend of classic and volume",
      image: browService,
      features: [
        "Hybrid full set - R650",
        "3-week fill - R450",
        "Best of both worlds",
        "Enhanced natural beauty",
      ],
      price: "From R650",
    },
    {
      icon: Heart,
      title: "Volume Full Set",
      description: "Dramatic, full lashes for maximum impact",
      image: lashService,
      features: [
        "Volume full set - R750",
        "3-week fill - R550",
        "2-week fill - R500",
        "Bold, stunning results",
      ],
      price: "From R750",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
            <span className="text-sm font-medium text-accent-foreground">Our Services</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Signature Beauty Treatments
          </h2>
          <p className="text-lg text-muted-foreground">
            Expert care and artistry for your most beautiful features
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/90 text-accent-foreground">
                        {service.price}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-muted-foreground">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                  >
                    Book This Service
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
