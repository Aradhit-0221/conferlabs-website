import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductShowcase from "@/components/ProductShowcase";
import TargetAudience from "@/components/TargetAudience";
import BenefitsSection from "@/components/BenefitsSection";
import IntegrationSection from "@/components/IntegrationSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SEOContentSection from "@/components/SEOContentSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import RegionSelector, { Region } from "@/components/RegionSelector";
import ABHASection from "@/components/ABHASection";
import InternationalCompliance from "@/components/InternationalCompliance";
import CloudBusinessBenefits from "@/components/CloudBusinessBenefits";

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<Region>("india");

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        
        <CloudBusinessBenefits />
        
        <div className="py-8 bg-muted/30">
          <RegionSelector 
            selectedRegion={selectedRegion} 
            onRegionChange={setSelectedRegion}
          />
        </div>

        {selectedRegion === "india" ? <ABHASection /> : <InternationalCompliance />}
        
        <FeaturesSection />
        <ProductShowcase />
        <TargetAudience />
        <BenefitsSection />
        <IntegrationSection />
        <TestimonialsSection />
        <SEOContentSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
