import { useState, useEffect } from "react";
import { Quote } from "lucide-react";

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Zoliswa Mkabile",
      profession: "Profession",
      image: "/img/testimonial-1.jpg",
      text: "Every lash and brow tells a story — and at Goodies Brow & Lash Studio, we make sure yours shines with confidence and style. With expert techniques, premium products, and a passion for perfection, we deliver results that enhance your natural beauty and leave you feeling effortlessly radiant."
    },
    {
      name: "Happiness Dlomo",
      profession: "Profession",
      image: "/img/testimonial-2.jpg",
      text: "At Goodies Brow & Lash Studio, we believe beauty is in the details. Our goal is to provide every client with a personalized experience that enhances their natural features. With care, precision, and passion, we create stunning lash and brow designs that leave you feeling refreshed, confident, and effortlessly beautiful"
    },
    {
      name: "Lindelo M",
      profession: "Profession",
      image: "/img/testimonial-3.jpg",
      text: "Experience the art of beauty at Goodies Brow & Lash Studio. Our expert touch transforms your brows and lashes with precision, care, and creativity — giving you a look that's naturally flawless and full of confidence"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div>
            <img 
              src="/img/goodies logo.jpg" 
              alt="Goodies Logo"
              className="w-full rounded-lg"
            />
          </div>

          {/* Testimonials */}
          <div>
            <div className="inline-block bg-muted text-primary uppercase text-xs font-medium py-2 px-4 mb-4">
              Testimonial
            </div>
            <h2 className="text-4xl font-bold mb-8">What Our Clients Say!</h2>

            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 ${
                    currentIndex === index ? "opacity-100" : "opacity-0 absolute inset-0"
                  }`}
                >
                  <div className="relative">
                    <Quote className="absolute top-0 right-0 w-12 h-12 text-primary opacity-50 -mt-2" />
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h6 className="font-bold uppercase">{testimonial.name}</h6>
                        <span className="text-sm text-muted-foreground">{testimonial.profession}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {testimonial.text}
                    </p>
                  </div>
                </div>
              ))}

              {/* Indicators */}
              <div className="flex gap-2 mt-6">
                {testimonials.map((_, index) => (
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

export default TestimonialSection;