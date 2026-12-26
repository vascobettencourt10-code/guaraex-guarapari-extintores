import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { QuickGuideStrip } from "@/components/QuickGuideStrip";
import { AISuiteSection } from "@/components/AISuiteSection";
import { InteractiveAnatomy } from "@/components/InteractiveAnatomy";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { OffshoreShowcase } from "@/components/OffshoreShowcase";
import { ContactLocationSection } from "@/components/ContactLocationSection";
import { Footer } from "@/components/Footer";
import { QuoteCartDrawer } from "@/components/QuoteCartDrawer";
import { FloatingAICopilot } from "@/components/FloatingAICopilot";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <Navbar />
      <main>
        <HeroSection />
        <QuickGuideStrip />
        <AISuiteSection />
        <InteractiveAnatomy />
        <ServicesCatalog />
        <OffshoreShowcase />
        <ContactLocationSection />
      </main>
      <Footer />
      <QuoteCartDrawer />
      <FloatingAICopilot />
    </div>
  );
}
