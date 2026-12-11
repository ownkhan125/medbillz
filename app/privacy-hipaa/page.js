import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import PrivacyHipaaDetailsSection from "@/components/sections/privacy-hipaa/PrivacyHipaaDetailsSection";
import PrivacyHipaaHeroSection from "@/components/sections/privacy-hipaa/PrivacyHipaaHeroSection";

export const metadata = {
  title: "Privacy Policy & HIPAA Compliance | Medbillz",
  description:
    "How Medbillz protects patient and practice data: HIPAA safeguards, Business Associate Agreements and our website privacy policy.",
};

export default function PrivacyHipaaPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <PrivacyHipaaHeroSection />
      <PrivacyHipaaDetailsSection />
    </StackDeck>
  );
}
