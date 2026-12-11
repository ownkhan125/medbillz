import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import ThankYouHeroSection from "@/components/sections/thank-you/ThankYouHeroSection";

export const metadata = {
  title: "Thank You | Medbillz",
};

export default function ThankYouPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <ThankYouHeroSection />
    </StackDeck>
  );
}
