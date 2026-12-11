import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import GetStartedHeroSection from "@/components/sections/get-started/GetStartedHeroSection";
import PracticeDetailsSection from "@/components/sections/get-started/PracticeDetailsSection";

export const metadata = {
  title: "Get Started | Free Practice Billing Audit — MedBillz LLC",
  description:
    "Request a free medical billing audit and revenue analysis from MedBillz LLC. Find out how to collect 7% more and get paid 36% faster.",
};

export default function GetStartedPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <GetStartedHeroSection />
      <PracticeDetailsSection />
    </StackDeck>
  );
}
