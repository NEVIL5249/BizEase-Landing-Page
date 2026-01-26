import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { TrustedBySection } from "@/components/landing/TrustedBySection";
import { ProblemSolutionSection } from "@/components/landing/ProblemSolutionSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { AIInsightsSection } from "@/components/landing/AIInsightsSection";
import { ReportsSection } from "@/components/landing/ReportsSection";
import { WhyBizEaseSection } from "@/components/landing/WhyBizEaseSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";
import { useState } from "react";
import { DemoRequestModal } from "@/components/ui/DemoRequestModal";
const Index = () => {
    const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background ">
      <Navbar onDemoRequest={() => setOpen(true)} />
      <HeroSection onDemoRequest={() => setOpen(true)} />
      <TrustedBySection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <AIInsightsSection />
      <ReportsSection />
      <WhyBizEaseSection />
      <CTASection onDemoRequest={() => setOpen(true)} />
      <Footer />
      <DemoRequestModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default Index;
