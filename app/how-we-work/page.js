import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import ExpectationsSection from "@/components/sections/how-we-work/ExpectationsSection";
import HowWeWorkFaqSection from "@/components/sections/how-we-work/HowWeWorkFaqSection";
import HowWeWorkHeroSection from "@/components/sections/how-we-work/HowWeWorkHeroSection";
import OnboardingChecklistSection from "@/components/sections/how-we-work/OnboardingChecklistSection";
import OnboardingProcessSection from "@/components/sections/how-we-work/OnboardingProcessSection";

export const metadata = {
  title: "How We Work: Medical Billing Onboarding | Medbillz",
  description:
    "Billing starts the day you sign. See our onboarding checklist, 2-day A/R audit, A/R recovery plan and weekly claim-level reporting.",
};

export default function HowWeWorkPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <HowWeWorkHeroSection />
      <OnboardingProcessSection />
      <OnboardingChecklistSection />
      <ExpectationsSection />
      <HowWeWorkFaqSection />
    </StackDeck>
  );
}
