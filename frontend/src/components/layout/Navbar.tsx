import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Instagram, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Book Appointment", path: "/book" },
  { name: "Training", path: "/training" },
  { name: "About", path: "/about" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4 transition-all duration-300 ${
        isScrolled ? "top-2" : "top-5"
      }`}
    >
      <div
        className={`flex items-center justify-between px-6 py-3 rounded-full border border-border backdrop-blur-md bg-[#FBFAF9]`}
      >
        {/* Left - Logo (Desktop) / Menu + Logo (Mobile) */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground p-1"
            aria-label="Toggle menu"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </button>

          {/* Logo */}
          <Link to="/" className="font-serif text-xl font-semibold tracking-wide text-foreground">
            Finafusion
          </Link>
        </div>

        {/* Center - Nav Links (Desktop) */}
        <div className="hidden md:flex items-center gap-1 px-4 py-2 rounded-full border border-border">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 text-[13px] rounded-full transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right - Icons */}
        <div className="flex items-center gap-3">
          <a
            href="tel:08061791997"
            className="text-foreground hover:text-primary transition-colors p-2"
            aria-label="Call us"
          >
            <Phone size={20} />
          </a>
          <a
            href="https://instagram.com/finafusion"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors p-2"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden absolute top-full mt-2 right-4 w-64 rounded-2xl border border-border bg-white backdrop-blur-md overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 text-[15px] rounded-lg transition-all duration-300 ${
                      location.pathname === link.path
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
