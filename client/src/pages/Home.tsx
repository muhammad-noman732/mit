import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NewHeroSection } from "@/components/sections/NewHeroSection";
import { ClientsTrust } from "@/components/sections/ClientsTrust";
import { ServiceFeatures } from "@/components/sections/ServiceFeatures";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { TechnologiesShowcase } from "@/components/sections/TechnologiesShowcase";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { AdvancedTestimonials } from "@/components/sections/AdvancedTestimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CallToAction } from "@/components/sections/CallToAction";
import { Newsletter } from "@/components/sections/Newsletter";
import { CookieConsent } from "@/components/sections/CookieConsent";
import { LiveChatWidget } from "@/components/sections/LiveChatWidget";
import { FloatingActionButtons } from "@/components/sections/FloatingActionButtons";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <NewHeroSection />
        <ClientsTrust />
        <ServiceFeatures />
        <StatsCounter />
        <TechnologiesShowcase />
        <PortfolioGallery />
        <TeamPreview />
        <PricingPlans />
        <AdvancedTestimonials />
        <BlogPreview />
        <FAQ />
        <CallToAction />
        <Newsletter />
      </main>
      <Footer />
      <CookieConsent />
      <LiveChatWidget />
      <FloatingActionButtons />
    </div>
  );
}
