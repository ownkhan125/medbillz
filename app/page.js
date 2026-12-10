import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AuditSection from "@/components/sections/home/AuditSection";
import FaqSection from "@/components/sections/home/FaqSection";
import HeroSection from "@/components/sections/home/HeroSection";
import HowWeWorkSection from "@/components/sections/home/HowWeWorkSection";
import MoreResultsSection from "@/components/sections/home/MoreResultsSection";
import ResultsSection from "@/components/sections/home/ResultsSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import TeamSection from "@/components/sections/home/TeamSection";

export const metadata = {
  title: "Medical Billing Services & A/R Recovery | Medbillz",
  description:
    "Medical billing, A/R recovery and analytics for practices in all 50 states. Weekly claim-level reports, 1-hour response and a free billing audit.",
};

// Every section renders a <Panel>; the deck stacks them while scrolling.
export default function HomePage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <HeroSection />
      <ResultsSection />
      <ServicesSection />
      <HowWeWorkSection />
      <MoreResultsSection />
      <TeamSection />
      <AuditSection />
      <FaqSection />
    </StackDeck>
  );
}
