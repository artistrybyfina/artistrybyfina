import Layout from "@/components/layout/Layout";
import PortfolioImages from "@/components/portfolio/PortfolioImages";
import PortfolioVideos from "@/components/portfolio/PortfolioVideos";

const Portfolio = () => {
  return (
    <Layout>
      <div className="min-h-screen">
        <PortfolioImages />
        <PortfolioVideos />
      </div>
    </Layout>
  );
};

export default Portfolio;
