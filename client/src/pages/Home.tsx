import { NewHeroSection } from "../components/sections/NewHeroSection";
import { PortfolioGallery } from "../components/sections/PortfolioGallery";
import { StatsSection } from "../components/sections/StatsSection";
import { TechnologyShowcase } from "../components/sections/TechnologyShowcase";
import { FAQSection } from "../components/sections/FAQSection";
import { CTASection } from "../components/sections/CTASection";

export function Home() {
  return (
    <div className="min-h-screen">
      <NewHeroSection />
      <StatsSection />
      <TechnologyShowcase />
      <PortfolioGallery />
      <FAQSection />
      <CTASection />
    </div>
  );
}