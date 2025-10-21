import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone } from "lucide-react";
import { SiTiktok, SiWhatsapp } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="font-serif text-2xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Goodies
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Experience the art of beauty at Goodies Brow & Lash Studio. Founded in 2006 by Goodie Buyie Dlomo, 
              celebrating nearly 20 years of excellence in Alexandra Township, Gauteng.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/27691586346"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
                aria-label="WhatsApp"
              >
                <SiWhatsapp className="w-5 h-5 text-primary" />
              </a>
              <a
                href="https://www.tiktok.com/@goodies_lashsbrows?_t=ZS-90PWHA8jMVZ&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
                aria-label="TikTok"
              >
                <SiTiktok className="w-5 h-5 text-primary" />
              </a>
              <a
                href="mailto:info.goodiesbrowsandlashsstudio@gmail.com"
                className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-primary" />
              </a>
              <a
                href="tel:+27691586346"
                className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Classic Full Set</li>
              <li>Hybrid Full Set</li>
              <li>Volume Full Set</li>
              <li>Brow Shaping</li>
              <li>Face Threading</li>
              <li>Wax Nose</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>29a Roxburghe Ave</li>
              <li>Randburg, 2196</li>
              <li>Gauteng, South Africa</li>
              <li className="pt-2">069-158-6346</li>
              <li className="break-all">info.goodiesbrowsandlashsstudio@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Goodies Brow & Lash Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
