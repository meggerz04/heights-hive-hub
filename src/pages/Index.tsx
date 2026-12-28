import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HeightsAwardsPromoSection from "@/components/HeightsAwardsPromoSection";
import OpenShopSection from "@/components/OpenShopSection";
import OpenShopFrontDoorSection from "@/components/OpenShopFrontDoorSection";
import SmallBusinessSurveySection from "@/components/SmallBusinessSurveySection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HeightsAwardsPromoSection />
      <SmallBusinessSurveySection />
      <OpenShopSection />
      <OpenShopFrontDoorSection />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;
