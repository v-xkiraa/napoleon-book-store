import HeroSection from "../components/home/HeroSection";
import BenefitsSection from "../components/home/BenefitsSection";
import CategorySection from "../components/home/CategorySection";
import BestSellerSection from "../components/home/BestSellerSection";
import NewArrivalSection from "../components/home/NewArrivalSection";
import PromoBanner from "../components/home/PromoBanner";
import "../styles/home.css";

function Home() {
  return (
    <main>
      <HeroSection />
      <BenefitsSection />
      <CategorySection />
      <BestSellerSection />
      <NewArrivalSection />
      <PromoBanner />
    </main>
  );
}

export default Home;
