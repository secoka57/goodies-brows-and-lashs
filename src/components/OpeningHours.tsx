import { Button } from "./ui/button";
import { FaCircle } from "react-icons/fa";

const OpeningHours = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative min-h-[500px]">
            <img 
              src="/img/IMG_0196 (1).jpg" 
              alt="Goodies Studio"
              className="absolute inset-0 w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Content */}
          <div className="flex items-center">
            <div className="bg-muted p-8 md:p-12 my-8">
              <div className="inline-block bg-primary text-white uppercase text-xs font-medium py-2 px-4 mb-4">
                Open Hours
              </div>
              <h2 className="text-4xl font-bold mb-4">Brow & Lash Time</h2>
              <p className="text-muted-foreground mb-6">
                At Goodies Brow & Lash Studio, we believe every face deserves to shine. Our expert stylists specialize in creating stunning lash extensions and perfectly shaped brows tailored to your features. Whether you want a soft, natural look or bold, dramatic results — we've got you covered. Relax, refresh, and leave feeling confident, beautiful, and picture-ready.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3">
                  <FaCircle className="w-3 h-3 text-primary flex-shrink-0" />
                  <span className="font-medium">Tuesday – Friday : 08:30 AM - 17:30 PM</span>
                </li>
                <li className="flex items-center gap-3">
                  <FaCircle className="w-3 h-3 text-primary flex-shrink-0" />
                  <span className="font-medium">Saturday : 08:30 AM - 17:00 PM</span>
                </li>
                <li className="flex items-center gap-3">
                  <FaCircle className="w-3 h-3 text-primary flex-shrink-0" />
                  <span className="font-medium">Sunday : Closed</span>
                </li>
              </ul>
              <Button className="bg-primary hover:bg-primary/90">Book Now</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpeningHours;