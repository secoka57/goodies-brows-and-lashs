import { Button } from "./ui/button";
import { Clock, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import studioInterior from "@/assets/studio-interior.jpg";

const OpenHours = () => {
  const schedule = [
    { day: "Tuesday - Friday", hours: "08:30 AM - 17:30 PM", available: true },
    { day: "Saturday", hours: "08:30 AM - 17:00 PM", available: true },
    { day: "Sunday", hours: "Closed", available: false },
    { day: "Monday", hours: "Closed", available: false },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative h-[500px] lg:h-[600px]">
            <img
              src={studioInterior}
              alt="Goodies Studio - Open Hours"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
              <span className="text-sm font-medium text-accent-foreground flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Open Hours
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Brow & Lash Time
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              At Goodies Brow & Lash Studio, we believe every face deserves to shine. Our expert 
              stylists specialize in creating stunning lash extensions and perfectly shaped brows 
              tailored to your features. Whether you want a soft, natural look or bold, dramatic 
              results — we've got you covered.
            </p>

            <Card className="p-6 space-y-4 border-border/50">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                    item.available
                      ? "bg-primary/10 hover:bg-primary/15"
                      : "bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Calendar className={`w-5 h-5 ${item.available ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-medium">{item.day}</span>
                  </div>
                  <span className={`font-semibold ${item.available ? "text-primary" : "text-muted-foreground"}`}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </Card>

            <div className="flex gap-4 pt-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Book Now
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2"
              >
                View Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenHours;
