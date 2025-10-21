import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ServiceCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
    {
      image: "/img/goodies1.JPG",
      title: "Classic",
      description: "Classic Full Set"
    },
    {
      image: "/img/goodies2.JPG",
      title: "Brow",
      description: "Transform your look with precision and care at Goodies Brow & Lash Studio. From perfectly shaped brows to luscious lashes, every service is designed to enhance your natural beauty and leave you feeling confident and radiant."
    },
    {
      image: "/img/goodies3.JPG",
      title: "Volume",
      description: "Bring out your natural beauty with expertly crafted brows and lashes. At Goodies Brow & Lash Studio, every detail is tailored to enhance your features and boost your confidence"
    },
    {
      image: "/img/2d7891dd-e7e0-4549-b9ca-1e32281b51c5.JPG",
      title: "Lash",
      description: "Elevate your beauty with precision and care. At Goodies Brow & Lash Studio, we create flawless brows and stunning lashes that highlight your natural glow and confidence."
    },
    {
      image: "/img/2fdddc62-4933-4eba-992a-0483920c23df.JPG",
      title: "Brow",
      description: "Enhance your natural beauty with perfectly shaped brows and luscious lashes. Every service is designed to make you feel confident, radiant, and effortlessly beautiful."
    },
    {
      image: "/img/de524d65-c051-434d-a0ba-7aaf8422b120.jpg",
      title: "Hybrid",
      description: "Discover the art of beauty with expertly crafted brows and lashes, designed to enhance your natural features and boost your confidence."
    }
  ];

  const itemsPerView = 3;
  const maxIndex = Math.max(0, services.length - itemsPerView);

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-out gap-4"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {services.map((service, index) => (
            <div key={index} className="min-w-[calc(33.333%-1rem)] flex-shrink-0">
              <div className="relative group">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                  <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                  <p className="text-sm mb-4 line-clamp-3">{service.description}</p>
                  <div className="bg-white p-4 -mx-6 -mb-6">
                    <Button className="w-full bg-primary hover:bg-primary/90">Make Order</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

export default ServiceCarousel;