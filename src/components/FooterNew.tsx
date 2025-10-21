import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaTiktok, FaAngleRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const FooterNew = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 pb-12">
          {/* Left Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-3xl font-bold">
                <span className="text-primary">Goodies Brow</span> & Lash Studio
              </h2>
            </Link>
            <p className="text-gray-400 mb-4">
              Experience the art of beauty at Goodies Brow & Lash Studio. Our expert touch transforms your brows and lashes with precision, care, and creativity — giving you a look that's naturally flawless and full of confidence.
            </p>
            <div className="space-y-3 mb-6">
              <p className="flex items-start gap-2">
                <FaMapMarkerAlt className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>29a Roxburghe Ave, Randburg, 2196, Gauteng, ZA</span>
              </p>
              <p className="flex items-center gap-2">
                <FaPhoneAlt className="w-4 h-4 flex-shrink-0" />
                <span>069-158-6346</span>
              </p>
              <p className="flex items-center gap-2">
                <FaEnvelope className="w-4 h-4 flex-shrink-0" />
                <span>info.goodiesbrowsandlashsstudio@gmail.com</span>
              </p>
            </div>
            <div className="flex gap-2">
              <a 
                href="https://wa.me/27691586346" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
              >
                <FaWhatsapp className="w-6 h-6" />
              </a>
              <a 
                href="https://www.tiktok.com/@goodies_lashsbrows?_t=ZS-90PWHA8jMVZ&_r=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
              >
                <FaTiktok className="w-6 h-6" />
              </a>
              <a 
                href="mailto:info.goodiesbrowsandlashsstudio@gmail.com"
                className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
              >
                <FaEnvelope className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h5 className="text-white uppercase font-bold mb-4">Quick Links</h5>
              <div className="space-y-2">
                <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Home</span>
                </Link>
                <Link to="/about" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>About Us</span>
                </Link>
                <Link to="/services" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Our Services</span>
                </Link>
                <Link to="/pricing" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Pricing Plan</span>
                </Link>
                <Link to="/contact" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>

            <div>
              <h5 className="text-white uppercase font-bold mb-4">Our Services</h5>
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Classic Full Set</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Hybrid Full Set</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Volume Full Set</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Brow Shaping</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Face Threading (Excl. Brow)</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <FaAngleRight />
                  <span>Wax Nose</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 py-8">
          <div className="max-w-2xl">
            <h5 className="text-white uppercase font-bold mb-4">Newsletter</h5>
            <div className="flex gap-2">
              <Input 
                type="email"
                placeholder="Your Email Address"
                className="bg-white border-white h-14"
              />
              <Button className="bg-primary hover:bg-primary/90 h-14 px-8">Sign Up</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
            <p className="text-gray-400">
              &copy; <Link to="/" className="text-white hover:text-primary transition-colors">Goodies Brow & Lash Studio</Link>. All Rights Reserved.
            </p>
            <p className="text-gray-400">
              Designed by <a href="https://htmlCokaSir.com" className="text-white hover:text-primary transition-colors">Mr_Coka_Sir</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;