import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import FeaturedCaseStudySection from "@/components/sections/resources/FeaturedCaseStudySection";
import GuidesSection from "@/components/sections/resources/GuidesSection";
import ResourcesHeroSection from "@/components/sections/resources/ResourcesHeroSection";

export const metadata = {
  title: "Resources & Billing Insights | MedBillz LLC",
  description:
    "Expert medical billing guides and insights from MedBillz LLC — credentialing checklists, denial-prevention tactics, and A/R best practices for Pennsylvania practices.",
};

export default function ResourcesPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <ResourcesHeroSection />
      <FeaturedCaseStudySection />
      <GuidesSection />
    </StackDeck>
  );
}
