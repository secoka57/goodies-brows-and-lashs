import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

const PricingCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const pricing = [
    {
      price: "550",
      title: "Classic classic-full-set",
      features: [
        "classic-3week-fill R380",
        "classic-2week-fill R350"
      ]
    },
    {
      price: "650",
      title: "hybrid-full-set",
      features: [
        "hybrid-3week-fill R450"
      ]
    },
    {
      price: "750",
      title: "volume-full-set",
      features: [
        "volume-3week-fill R550",
        "volume-2week-fill R500"
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pricing.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [pricing.length]);

  return (
    <section className="relative py-16 my-16 bg-cover bg-center" style={{ backgroundImage: "url('/img/IMG_0196 (1).jpg')" }}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Empty space for balance */}
          <div className="hidden lg:block" />

          {/* Pricing Carousel */}
          <div className="flex items-center">
            <div className="bg-muted p-8 md:p-12 my-8 w-full">
              <div className="relative overflow-hidden">
                {pricing.map((item, index) => (
                  <div
                    key={index}
                    className={`transition-opacity duration-500 ${
                      currentIndex === index ? "opacity-100" : "opacity-0 absolute inset-0"
                    }`}
                  >
                    <div className="bg-white rounded-lg overflow-hidden">
                      <div className="flex items-center justify-between border-b-4 border-primary p-6">
                        <div className="text-5xl font-bold">
                          <span className="text-2xl text-muted-foreground align-top">R</span>
                          {item.price}
                          <span className="text-base text-muted-foreground align-bottom">/Mo</span>
                        </div>
                        <h3 className="text-primary text-xl uppercase font-medium text-right">
                          {item.title}
                        </h3>
                      </div>
                      <div className="p-6 space-y-4">
                        {item.features.map((feature, idx) => (
                          <p key={idx} className="flex items-center gap-2">
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </p>
                        ))}
                        <Button className="w-full bg-primary hover:bg-primary/90 mt-4">
                          Order Now
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {pricing.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      currentIndex === index ? "bg-primary" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCarousel;