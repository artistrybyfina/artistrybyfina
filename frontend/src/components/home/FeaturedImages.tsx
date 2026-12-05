
import { motion } from "framer-motion";
import React, { useState } from "react";
import { useIsMobile } from "../../hooks/use-mobile";
import image1 from "../../assets/image/image1.jpg";
import image2 from "../../assets/image/image2.jpg";
import image3 from "../../assets/image/image03.jpg";
import image4 from "../../assets/image/image10.jpg";
import image5 from "../../assets/image/image5.jpg";
import image6 from "../../assets/image/image6.jpg";

import image7 from "../../assets/image/testimg.jpg";
const images = [
  { src: image1, className: "h-[240px] lg:h-[400px]" },
  { src: image2, className: "h-[240px] lg:h-[400px]" },
  { src: image3, className: "h-[240px] lg:h-[400px]" },
  { src: image4, className: "h-[240px] lg:h-[400px]" },
  { src: image5, className: "h-[240px] lg:h-[400px]" },
  { src: image6, className: "h-[240px] lg:h-[400px]" },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.4,
      delayChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.7, ease: "easeOut" as any },
  },
};

const FeaturedImages = () => {
  const isMobile = useIsMobile();
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  // Handler for clicking outside the modal image
  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setModalIndex(null);
    }
  };

  return (
    <section className="py-20 bg-[#FBF8F2]">
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-foreground"
        >
          Images
        </motion.h2>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${image.className} rounded-2xl md:rounded-3xl overflow-hidden border border-white shadow-[0_0_14px_2px_rgba(156,163,175,0.48)] transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(156,163,175,0.58)]`}
              onClick={() => {
                if (isMobile) setModalIndex(index);
              }}
              style={{ cursor: isMobile ? "pointer" : undefined }}
            >
              <img
                src={image.src}
                alt="Makeup work"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal for mobile only */}
      {isMobile && modalIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition-all"
          onClick={handleModalClick}
        >
          <img
            src={images[modalIndex].src}
            alt="Featured large"
            className="w-11/12 max-w-xs rounded-xl shadow-lg border-2 border-#FBF8F2"
            style={{ maxHeight: "80vh", objectFit: "contain" }}
          />
        </div>
      )}
    </section>
  );
};

export default FeaturedImages;
