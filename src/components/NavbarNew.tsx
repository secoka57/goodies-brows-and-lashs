import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

const NavbarNew = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            <span className="text-foreground">Goodies Brow</span>
            <span className="text-primary"> & Lash Studio</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link 
              to="/" 
              className={`transition-colors ${isActive("/") ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`transition-colors ${isActive("/about") ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              About
            </Link>
            <Link 
              to="/services" 
              className={`transition-colors ${isActive("/services") ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Services
            </Link>
            <Link 
              to="/pricing" 
              className={`transition-colors ${isActive("/pricing") ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Pricing
            </Link>
            <Link 
              to="/contact" 
              className={`transition-colors ${isActive("/contact") ? "text-primary" : "text-foreground hover:text-primary"}`}
            >
              Contact
            </Link>
            <Button className="bg-primary hover:bg-primary/90">Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-4">
            <Link 
              to="/" 
              className={`block py-2 ${isActive("/") ? "text-primary" : "text-foreground"}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`block py-2 ${isActive("/about") ? "text-primary" : "text-foreground"}`}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/services" 
              className={`block py-2 ${isActive("/services") ? "text-primary" : "text-foreground"}`}
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link 
              to="/pricing" 
              className={`block py-2 ${isActive("/pricing") ? "text-primary" : "text-foreground"}`}
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link 
              to="/contact" 
              className={`block py-2 ${isActive("/contact") ? "text-primary" : "text-foreground"}`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Button className="w-full bg-primary hover:bg-primary/90">Book Now</Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavbarNew;