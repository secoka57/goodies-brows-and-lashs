const TeamSection = () => {
  const team = [
    { name: "Buyie Dlomo", role: "Lash Expert", image: "/img/IMG_0196 (1).jpg" },
    { name: "Buyie Dlomo", role: "Volume Expert", image: "/img/IMG_0196 (1).jpg" },
    { name: "Buyie Dlomo", role: "Hybrid Expert", image: "/img/IMG_0196 (1).jpg" },
    { name: "Buyie Dlomo", role: "Classic Expert", image: "/img/IMG_0196 (1).jpg" }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-muted text-primary uppercase text-xs font-medium py-2 px-4 mb-4">
            Spa Specialist
          </div>
          <h2 className="text-4xl font-bold">Brow Specialist</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 inset-x-0">
                <div className="bg-primary text-white text-center py-4">
                  <h5 className="font-bold uppercase">{member.name}</h5>
                  <p className="text-sm">{member.role}</p>
                </div>
                <div className="bg-gray-900 text-center py-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex justify-center gap-2">
                    <a href="#" className="w-10 h-10 border border-white text-white flex items-center justify-center rounded hover:bg-white hover:text-gray-900 transition-colors">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white text-white flex items-center justify-center rounded hover:bg-white hover:text-gray-900 transition-colors">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white text-white flex items-center justify-center rounded hover:bg-white hover:text-gray-900 transition-colors">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="w-10 h-10 border border-white text-white flex items-center justify-center rounded hover:bg-white hover:text-gray-900 transition-colors">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;