const AboutHome = () => {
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

          {/* Content */}
          <div>
            <div className="inline-block bg-muted text-primary uppercase text-xs font-medium py-2 px-4 mb-4">
              About Us
            </div>
            <h2 className="text-4xl font-bold mb-4">Your Best Brow & Lash Studio</h2>
            <p className="text-muted-foreground border-l-4 border-primary pl-4 mb-6">
              Founded in 2006 by Goodie Buyie Dlomo in the heart of Alexandra Township, Gauteng, Goodies Brow & Lash Studio began with a simple passion — to help people look and feel their best. What started as a small local beauty spot has grown into a trusted name in brow and lash artistry, loved by clients across South Africa.
              <br /><br />
              Goodie's journey is one of dedication, creativity, and empowerment. With nearly two decades of experience, she has perfected the art of enhancing natural beauty through precision, care, and style.
              <br /><br />
              As we approach 2026, Goodie proudly celebrates a milestone — 20 years of excellence, growth, and gratitude. Her commitment to quality service and customer satisfaction continues to inspire confidence and beauty in every client who walks through the door.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted text-center p-6 rounded">
                <div className="text-5xl font-bold text-primary mb-2">99</div>
                <div className="text-sm uppercase text-muted-foreground">Brow & Lash Specialist</div>
              </div>
              <div className="bg-muted text-center p-6 rounded">
                <div className="text-5xl font-bold text-primary mb-2">999</div>
                <div className="text-sm uppercase text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHome;