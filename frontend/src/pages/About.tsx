import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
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
              <h1 className="text-2xl md:text-5xl font-bold text-foreground">
                About Finafusion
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
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Studio Location
            </h2>
            <div className="rounded-2xl overflow-hidden border border-border h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286738285!2d3.5406!3d6.4289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf5a7c6e4c36f%3A0x2c6cbbe8e6f7c8e5!2sIkota%20Villa%20Estate%2C%20Lekki%2C%20Lagos!5e0!3m2!1sen!2sng!4v1699876543210!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Finafusion Studio Location"
              />
            </div>
            <p className="text-muted-foreground mt-4 text-[15px]">
              Ikota Villa, Lekki, Lagos, Nigeria
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
