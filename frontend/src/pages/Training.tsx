import Layout from "@/components/layout/Layout";
import TrainingInfo from "@/components/training/TrainingInfo";
import TrainingForm from "@/components/training/TrainingForm";
import { motion } from "framer-motion";

const Training = () => {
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
            <h1 className="text-xl md:text-5xl font-bold text-foreground mb-4">
              Training Classes
            </h1>
            <p className="text-muted-foreground text-[15px] md:text-lg">
              Master the art of makeup with professional training
            </p>
          </motion.div>
          <TrainingInfo />
          <TrainingForm />
        </div>
      </div>
    </Layout>
  );
};

export default Training;
