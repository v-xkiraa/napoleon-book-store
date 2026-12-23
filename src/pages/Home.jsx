import HeroSection from "../components/home/HeroSection";
import BenefitsSection from "../components/home/BenefitsSection";
import CategorySection from "../components/home/CategorySection";
import BestSellerSection from "../components/home/BestSellerSection";
import "../styles/home.css";

function Home() {
  return (
    <main>
      <HeroSection />
      <BenefitsSection />
      <CategorySection />
      <BestSellerSection />
    </main>
  );
}

export default Home;
