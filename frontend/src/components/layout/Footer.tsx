import { Instagram, Mail } from "lucide-react";
import { SiTiktok, SiWhatsapp } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-xl font-semibold text-foreground">
            ArtistryByFina
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a
              href="https://twitter.com/finafusion"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <FaXTwitter size={20} />
            </a>
            <a
              href="https://wa.me/2349064132585"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="WhatsApp"
            >
              <SiWhatsapp size={20} />
            </a>
            <a
              href="https://instagram.com/artistry_byfina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://tiktok.com/@artistrybyfina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="TikTok"
            >
              <SiTiktok size={20} />
            </a>
            <a
              href="mailto:finafusion6@gmail.com"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-muted-foreground text-[15px]">
            © {new Date().getFullYear()} ArtistryByFina. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
