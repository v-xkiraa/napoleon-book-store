import HeroSection from "../components/home/HeroSection";
import BenefitsSection from "../components/home/BenefitsSection";
import CategorySection from "../components/home/CategorySection";
import "../styles/home.css";

function Home() {
  return (
    <main>
      <HeroSection />
      <BenefitsSection />
      <CategorySection />
    </main>
  );
}

export default Home;
