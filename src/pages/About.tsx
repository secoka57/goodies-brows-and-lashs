import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Award, Heart, Users, Sparkles } from "lucide-react";
import studioInterior from "@/assets/studio-interior.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/20 border border-accent/30">
                <span className="text-sm font-medium text-accent-foreground">Our Story</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold">
                About Goodies Studio
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nearly 20 years of dedication to enhancing natural beauty with precision, care, and artistry
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src={studioInterior}
                  alt="Goodies Studio Interior"
                  className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold">
                  Our Journey to Excellence
                </h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2006 by Goodie Buyie Dlomo in the heart of Alexandra Township, Gauteng, 
              Goodies Brow & Lash Studio began with a simple passion — to help people look and 
              feel their best. What started as a small local beauty spot has grown into a trusted 
              name in brow and lash artistry, loved by clients across South Africa.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Goodie's journey is one of dedication, creativity, and empowerment. With nearly two 
              decades of experience, she has perfected the art of enhancing natural beauty through 
              precision, care, and style.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              As we approach 2026, Goodie proudly celebrates a milestone — 20 years of excellence, 
              growth, and gratitude. Her commitment to quality service and customer satisfaction 
              continues to inspire confidence and beauty in every client who walks through the door.
            </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-bold mb-4">Our Core Values</h2>
              <p className="text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Award,
                  title: "Excellence",
                  description: "Committed to the highest standards in every service",
                },
                {
                  icon: Heart,
                  title: "Care",
                  description: "Treating every client with genuine warmth and attention",
                },
                {
                  icon: Users,
                  title: "Community",
                  description: "Building lasting relationships with our clients",
                },
                {
                  icon: Sparkles,
                  title: "Innovation",
                  description: "Staying current with the latest beauty techniques",
                },
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="p-6 text-center hover:shadow-lg transition-all">
                    <div className="inline-flex p-4 rounded-full bg-primary/20 mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-serif text-4xl font-bold mb-4">Meet Our Expert Team</h2>
              <p className="text-muted-foreground mb-12">
                Certified beauty artists dedicated to bringing out your best
              </p>
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 rounded-2xl border border-border">
                <p className="text-lg leading-relaxed">
                  Our team consists of internationally certified professionals with specialized 
                  training in advanced brow and lash techniques. Each artist brings their unique 
                  expertise while sharing our commitment to exceptional results and client satisfaction.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
