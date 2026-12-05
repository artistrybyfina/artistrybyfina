import { motion } from "framer-motion";
import React, { useState } from "react";
import { useIsMobile } from "../../hooks/use-mobile";
import image1 from "../../assets/image/image1.jpg";
import image2 from "../../assets/image/image2.jpg";
import image3 from "../../assets/image/image3.jpg";
import image4 from "../../assets/image/image4.jpg";
import image5 from "../../assets/image/image5.jpg";
import image6 from "../../assets/image/image6.jpg";
import image8 from "../../assets/image/image8.jpg";
import image10 from "../../assets/image/image10.jpg";
import image11 from "../../assets/image/image03.jpg";
import image12 from "../../assets/image/image07.jpg";
import image13 from "../../assets/image/image08.jpg";
import image14 from "../../assets/image/image09.jpg";
import image15 from "../../assets/image/image0013.jpg";
import image16 from "../../assets/image/image0014.jpg";
import image17 from "../../assets/image/image0015.png";



const portfolioImages = [
  { src: image13, size: "large" },
  { src: image2, size: "medium" },
  { src: image3, size: "small" },
  { src: image4, size: "medium" },
  { src: image5, size: "medium" },
  { src: image8, size: "tall" },
  { src: image11, size: "square" },
  { src: image10, size: "large" },
  { src: image12, size: "medium" },
  { src: image6, size: "wide" },
  { src: image1, size: "tall" },
  { src: image14, size: "square" },
  { src: image15, size: "large" },
  { src: image16, size: "medium" },
  { src: image17, size: "small" },
];

const getSizeClasses = (size: string) => {
  switch (size) {
    case "large":
      return "col-span-2 row-span-2";
    case "tall":
      return "col-span-1 row-span-2";
    case "wide":
      return "col-span-2 row-span-1";
    case "medium":
      return "col-span-1 row-span-1";
    case "small":
      return "col-span-1 row-span-1";
    case "square":
      return "col-span-1 row-span-1";
    default:
      return "col-span-1 row-span-1";
  }
};

const PortfolioImages = () => {
  const isMobile = useIsMobile();
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  // Handler for clicking outside the modal image
  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setModalIndex(null);
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-5xl font-bold text-foreground mb-12"
        >
          Pictures
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {portfolioImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className={`${getSizeClasses(image.size)} rounded-xl overflow-hidden group cursor-pointer border border-white shadow-[0_0_14px_2px_rgba(156,163,175,0.48)] transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(156,163,175,0.58)]`}
              onClick={() => setModalIndex(index)}
            >
              <img
                src={image.src}
                alt="Portfolio work"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition-all"
          onClick={handleModalClick}
        >
          <img
            src={portfolioImages[modalIndex].src}
            alt="Portfolio large"
            className="w-11/12 max-w-xs md:max-w-2xl rounded-xl shadow-lg border-2 border-#FBF8F2"
            style={{ maxHeight: "80vh", objectFit: "contain" }}
          />
        </div>
      )}
    </section>
  );
};

export default PortfolioImages;
