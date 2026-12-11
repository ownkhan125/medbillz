import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import BillingComparisonSection from "@/components/sections/services/medical-billing/BillingComparisonSection";
import BillingFaqSection from "@/components/sections/services/medical-billing/BillingFaqSection";
import BillingIncludedSection from "@/components/sections/services/medical-billing/BillingIncludedSection";
import BillingStepsSection from "@/components/sections/services/medical-billing/BillingStepsSection";
import MedicalBillingHeroSection from "@/components/sections/services/medical-billing/MedicalBillingHeroSection";

export const metadata = {
  title: "Outsource Medical Billing Services | Medbillz",
  description:
    "Outsource medical billing to a team that submits clean claims fast, follows up on every payer and sends you a weekly report. Free audit to start.",
};

export default function MedicalBillingPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <MedicalBillingHeroSection />
      <BillingIncludedSection />
      <BillingStepsSection />
      <BillingComparisonSection />
      <BillingFaqSection />
    </StackDeck>
  );
}
