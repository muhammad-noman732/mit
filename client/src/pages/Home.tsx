import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsTrust } from "@/components/sections/ClientsTrust";
import { ServiceFeatures } from "@/components/sections/ServiceFeatures";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Newsletter } from "@/components/sections/Newsletter";
import { CookieConsent } from "@/components/sections/CookieConsent";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ClientsTrust />
        <ServiceFeatures />
        <TeamPreview />
        <PricingPlans />
        <Testimonials />
        <BlogPreview />
        <Newsletter />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
