import { motion } from "framer-motion";
import heroimg from "../../assets/image/hero-makeup1.jpg"


const HeroSection = () => {
  return (
    <section className="min-h-[60vh] relative mt-6">
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src={heroimg}
            alt="Artistrybyfina Makeup Art"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </div>

      {/* Text Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-start md:pt-40 pt-40">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl space-y-6 text-left"
          >
            <motion.h1
              className="text-3xl md:text-7xl font-bold text-white leading-tight drop-shadow-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {"Artistrybyfina".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-[16px] md:text-2xl text-white drop-shadow-md"
            >
             Where Beauty Meets Artistry
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-white/90 md:text-[18px] text-[16px] leading-relaxed md:max-w-[600px] drop-shadow-md"
            >
              Transform your look for weddings, events, and special moments. Experience the Artistrybyfina touch — where every face tells a beautiful story.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
