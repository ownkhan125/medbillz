import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import CostContractsSection from "@/components/sections/faq/CostContractsSection";
import FaqHeroSection from "@/components/sections/faq/FaqHeroSection";
import ServicesComplianceSection from "@/components/sections/faq/ServicesComplianceSection";
import SwitchingSection from "@/components/sections/faq/SwitchingSection";

export const metadata = {
  title: "Medical Billing FAQ: Costs, Switching | Medbillz",
  description:
    "Answers to common questions about outsourcing medical billing: cost, switching companies, EHRs, credentialing timelines, HIPAA and contracts.",
};

export default function FaqPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <FaqHeroSection />
      <CostContractsSection />
      <SwitchingSection />
      <ServicesComplianceSection />
    </StackDeck>
  );
}
