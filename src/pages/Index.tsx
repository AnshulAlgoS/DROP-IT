import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import FindBinSection from "@/components/FindBinSection";
import AIDetectionSection from "@/components/AIDetectionSection";
import RewardsSection from "@/components/RewardsSection";
import DashboardPreview from "@/components/DashboardPreview";
import AccessibilitySection from "@/components/AccessibilitySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <FindBinSection />
      <AIDetectionSection />
      <RewardsSection />
      <DashboardPreview />
      <AccessibilitySection />
      <Footer />
    </div>
  );
};

export default Index;
