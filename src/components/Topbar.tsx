import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaTiktok } from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="hidden lg:block bg-muted">
      <div className="container mx-auto py-2 px-4">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="w-3 h-3" />
              <span>069-158-6346</span>
            </div>
            <span>|</span>
            <div className="flex items-center gap-2">
              <FaEnvelope className="w-3 h-3" />
              <span>info.goodiesbrowsandlashsstudio@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a 
              href="https://wa.me/27691586346" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
            >
              <FaWhatsapp className="w-5 h-5" />
            </a>
            <a 
              href="https://www.tiktok.com/@goodies_lashsbrows?_t=ZS-90PWHA8jMVZ&_r=1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
            >
              <FaTiktok className="w-5 h-5" />
            </a>
            <a 
              href="mailto:info.goodiesbrowsandlashsstudio@gmail.com"
              className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded hover:opacity-90 transition-opacity"
            >
              <FaEnvelope className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;