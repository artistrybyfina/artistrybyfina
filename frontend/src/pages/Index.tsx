import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedImages from "@/components/home/FeaturedImages";
import FeaturedVideos from "@/components/home/FeaturedVideos";
import Testimonials from "@/components/home/Testimonials";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturedImages />
      <FeaturedVideos />
      <Testimonials />
    </Layout>
  );
};

export default Index;
