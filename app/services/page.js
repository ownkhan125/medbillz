import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import ChooseScopeSection from "@/components/sections/services/ChooseScopeSection";
import ServiceListSection from "@/components/sections/services/ServiceListSection";
import ServicesHeroSection from "@/components/sections/services/ServicesHeroSection";

export const metadata = {
  title: "Medical Billing & RCM Services for Practices | Medbillz",
  description:
    "Medical billing, coding, credentialing, denial management, prior authorization and virtual front office services for independent practices.",
};

export default function ServicesPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <ServicesHeroSection />
      <ServiceListSection />
      <ChooseScopeSection />
    </StackDeck>
  );
}
