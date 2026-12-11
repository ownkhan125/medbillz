import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import ContactHeroSection from "@/components/sections/contact/ContactHeroSection";

export const metadata = {
  title: "Contact Medbillz | Get a Medical Billing Quote",
  description:
    "Talk to a Medbillz billing specialist about your practice. Get a custom quote or a free billing audit. We reply within 1 hour.",
};

export default function ContactPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <ContactHeroSection />
    </StackDeck>
  );
}
