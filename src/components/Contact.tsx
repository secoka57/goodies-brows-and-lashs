import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["29a Roxburghe Ave", "Randburg, 2196, Gauteng, ZA"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["069-158-6346", "Tuesday-Saturday"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info.goodiesbrowsandlashsstudio@gmail.com", "We reply within 24 hours"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Tue-Fri: 08:30 AM - 17:30 PM", "Sat: 08:30 AM - 17:00 PM", "Sun: Closed"],
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
            <span className="text-sm font-medium text-accent-foreground">Get in Touch</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Book Your Transformation
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to enhance your natural beauty? Reach out and let's create something beautiful together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all border-border/50"
              >
                <div className="inline-flex p-3 rounded-full bg-primary/20 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                {item.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground text-sm">
                    {detail}
                  </p>
                ))}
              </Card>
            );
          })}
        </div>

        <Card className="max-w-2xl mx-auto p-8 border-border/50">
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input placeholder="Jane" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input placeholder="Doe" className="bg-background" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="jane@example.com" className="bg-background" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input type="tel" placeholder="(555) 123-4567" className="bg-background" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Service Interest</label>
              <Input placeholder="e.g., Lash Extensions, Brow Sculpting" className="bg-background" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea
                placeholder="Tell us about your beauty goals..."
                rows={5}
                className="bg-background resize-none"
              />
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            >
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
