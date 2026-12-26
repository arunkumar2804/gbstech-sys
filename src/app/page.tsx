import { HeroSection } from "@/components/home/HeroSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { ParallaxShowcaseBand } from "@/components/home/ParallaxShowcaseBand";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { WhyGbsSection } from "@/components/home/WhyGbsSection";
import { BentoShowcase } from "@/components/home/BentoShowcase";
import { TechExpertiseSection } from "@/components/home/TechExpertiseSection";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreServicesSection />
      <ParallaxShowcaseBand />
      <WhoWeAreSection />
      <WhyGbsSection />
      <BentoShowcase />
      <TechExpertiseSection />
      <FinalCtaBanner />
    </>
  );
}
