import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import CleanupSection from "@/components/sections/services/accounts-receivable/CleanupSection";
import RecoveryFaqSection from "@/components/sections/services/accounts-receivable/RecoveryFaqSection";
import RecoveryHeroSection from "@/components/sections/services/accounts-receivable/RecoveryHeroSection";
import RecoveryStepsSection from "@/components/sections/services/accounts-receivable/RecoveryStepsSection";

export const metadata = {
  title: "Denial Management & A/R Recovery Services | Medbillz",
  description:
    "Recover revenue stuck in denials and old A/R. We appeal denied claims, work aged balances and fix the causes so the same denials stop coming back.",
};

export default function AccountsReceivablePage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <RecoveryHeroSection />
      <RecoveryStepsSection />
      <CleanupSection />
      <RecoveryFaqSection />
    </StackDeck>
  );
}
