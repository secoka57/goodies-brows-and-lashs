import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const AppointmentForm = () => {
  return (
    <section className="relative bg-cover bg-center py-16 my-16" style={{ backgroundImage: "url('/img/temp_image2.WEBP')" }}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-black/70 p-8 md:p-12 rounded">
            <h2 className="text-white text-center text-3xl font-bold mb-8">volume-full-set</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input 
                  placeholder="Your Name" 
                  className="bg-transparent border-white text-white placeholder:text-white/70 h-12"
                  required
                />
                <Input 
                  type="email"
                  placeholder="Your Email" 
                  className="bg-transparent border-white text-white placeholder:text-white/70 h-12"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input 
                  type="date"
                  placeholder="Select Date" 
                  className="bg-transparent border-white text-white placeholder:text-white/70 h-12"
                  required
                />
                <Input 
                  type="time"
                  placeholder="Select Time" 
                  className="bg-transparent border-white text-white placeholder:text-white/70 h-12"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Select>
                  <SelectTrigger className="bg-transparent border-white text-white h-12">
                    <SelectValue placeholder="Select A Service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="classic">Classic Full Set</SelectItem>
                    <SelectItem value="hybrid">Hybrid Full Set</SelectItem>
                    <SelectItem value="volume">Volume Full Set</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-primary hover:bg-primary/90 h-12 w-full">
                  Make Appointment
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;