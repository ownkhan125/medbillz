import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import RcmCycleSection from "@/components/sections/services/revenue-cycle-management/RcmCycleSection";
import RcmFaqSection from "@/components/sections/services/revenue-cycle-management/RcmFaqSection";
import RcmFitSection from "@/components/sections/services/revenue-cycle-management/RcmFitSection";
import RcmHeroSection from "@/components/sections/services/revenue-cycle-management/RcmHeroSection";
import RcmKpisSection from "@/components/sections/services/revenue-cycle-management/RcmKpisSection";

export const metadata = {
  title: "Revenue Cycle Management Services | Medbillz",
  description:
    "End-to-end revenue cycle management for independent practices: eligibility, coding, claims, denials, A/R and reporting, managed by one team.",
};

export default function RevenueCycleManagementPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <RcmHeroSection />
      <RcmCycleSection />
      <RcmKpisSection />
      <RcmFitSection />
      <RcmFaqSection />
    </StackDeck>
  );
}
