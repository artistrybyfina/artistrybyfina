import Layout from "@/components/layout/Layout";
import BookingForm from "@/components/booking/BookingForm";
import BookingPolicy from "@/components/booking/BookingPolicy";
import { motion } from "framer-motion";

const Book = () => {
  return (
    <Layout>
      <div className="min-h-screen pt-10 pb-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-2xl md:text-5xl font-bold text-foreground mb-4">
              Book Appointment
            </h1>
            <p className="text-muted-foreground md:text-lg text-[16px]">
              Reserve your session with Finafusion
            </p>
          </motion.div>
        </div>
        <BookingPolicy />
        <div className="max-w-5xl mx-auto px-4">
          <BookingForm />
        </div>
      </div>
    </Layout>
  );
};

export default Book;
