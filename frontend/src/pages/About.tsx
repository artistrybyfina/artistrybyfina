import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import ceo from '../assets/image/ceo1.jpg';


const About = () => {
  return (
    <Layout>
      <div className="min-h-screen py-20 bg-[#FBF8F2]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                About ArtistryByFina
              </h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-foreground md:text-lg text-[14.5px] leading-relaxed"
              >
                Hi there, and welcome! We’re thrilled you stopped by. At FinaFusion, makeup isn’t just a routine—it’s a form of self-expression. Every face is a canvas, and every look is carefully crafted to highlight your natural beauty while bringing your unique personality to life. From soft, everyday elegance to bold, statement-making glam, we create styles that are as individual as you are.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-foreground md:text-lg text-[14.5px] leading-relaxed"
              >
                Our approach blends creativity, precision, and passion. Using high-quality products and professional techniques, we ensure every brushstroke enhances your features and leaves a lasting impression. Whether it’s a wedding, photoshoot, special event, or personal transformation, FinaFusion delivers flawless results tailored to you.


              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-foreground md:text-lg text-[14.5px] leading-relaxed"
              >
                More than makeup, FinaFusion is about confidence and empowerment. We believe that when you look good, you feel unstoppable. Step into our world, and let your beauty shine through artistry that fuses sophistication, creativity, and your true self.
              </motion.p>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex items-center gap-4 pt-4"
              >
                <a
                  href="https://twitter.com/finafusion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-colors"
                  aria-label="Twitter"
                >
                  <FaXTwitter size={24} />
                </a>
                <a
                  href="https://instagram.com/finafusion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted  ">
                <img
                  src={ceo}
                  alt="Finafusion Makeup Artist"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
           
           
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20"
          >
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-primary">
                  Find your way to us
                </p>
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                  Studio Location
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Ikota Villa, Lekki, Lagos, Nigeria
              </p>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-primary/60 via-border to-primary/20 p-[1px] shadow-[0_24px_70px_-35px_rgba(80,54,39,0.55)]">
              <div className="relative isolate h-[340px] overflow-hidden rounded-[calc(2rem-1px)] bg-[#f7f4ee] sm:h-[430px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286738285!2d3.5406!3d6.4289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf5a7c6e4c36f%3A0x2c6cbbe8e6f7c8e5!2sIkota%20Villa%20Estate%2C%20Lekki%2C%20Lagos!5e0!3m2!1sen!2sng!4v1699876543210!5m2!1sen!2sng"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ArtistryByFina Studio Location"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fffaf3]/20 via-transparent to-primary/10" />

                <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-md sm:left-6 sm:top-6">
                  <motion.span
                    className="h-2 w-2 rounded-full bg-emerald-500"
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1c1c1c]">
                    Ikota Villa · Lekki
                  </span>
                </div>

                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  {[0, 0.75].map((delay) => (
                    <motion.span
                      key={delay}
                      className="absolute inset-0 h-12 w-12 rounded-full border border-primary/70 bg-primary/20"
                      animate={{ scale: [0.7, 2.7], opacity: [0.7, 0] }}
                      transition={{
                        duration: 2.4,
                        delay,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                  <motion.span
                    className="relative flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-primary text-white shadow-xl"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <MapPin size={21} fill="currentColor" />
                  </motion.span>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Ikota+Villa+Estate%2C+Lekki%2C+Lagos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#1c1c1c] px-4 py-3 text-sm font-medium text-white shadow-xl transition hover:bg-primary sm:bottom-6 sm:right-6"
                >
                  Get directions
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
