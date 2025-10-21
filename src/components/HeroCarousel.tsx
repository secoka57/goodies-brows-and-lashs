import { useState, useEffect } from "react";
import { Button } from "./ui/button";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "/img/temp_image1.WEBP",
      title: "hybrid-full-set",
      description: "At Goodies Brow & Lash Studio, beauty begins with detail. We specialize in enhancing your natural look through expertly crafted lashes and beautifully shaped brows — bringing confidence, elegance, and glow to every client."
    },
    {
      image: "/img/temp_image2.WEBP",
      title: "volume-full-set",
      description: "Enhance your beauty with precision and care at Goodies Brow & Lash Studio. From elegant lash extensions to perfectly shaped brows, our services are designed to highlight your natural features and boost your confidence. Step into a space where beauty meets artistry — and leave looking as radiant as you feel."
    },
    {
      image: "/img/temp_image3.WEBP",
      title: "classic-full-set",
      description: "At Goodies Brow & Lash Studio, beauty is more than a look — it's a feeling. Our expert team specializes in creating flawless lashes and perfectly shaped brows that enhance your natural features. Step into our studio, relax, and let us bring out the confidence and glow you deserve."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="relative h-full flex items-center justify-center">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center text-white space-y-6 animate-in fade-in slide-in-from-bottom duration-1000">
                <h6 className="text-sm tracking-widest uppercase mb-3">
                  Goodies Brow & Lash Studio
                </h6>
                <h3 className="text-4xl md:text-6xl capitalize font-bold mb-3">
                  {slide.title}
                </h3>
                <p className="text-base md:text-lg mx-auto max-w-3xl px-4 md:px-12">
                  {slide.description}
                </p>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="mt-6 border-2 border-white text-white hover:bg-white hover:text-foreground"
                >
                  Make Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === index ? "bg-primary" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;