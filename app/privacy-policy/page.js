import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import PolicySectionsSection from "@/components/sections/privacy-policy/PolicySectionsSection";
import PrivacyPolicyHeroSection from "@/components/sections/privacy-policy/PrivacyPolicyHeroSection";

export const metadata = {
  title: "Privacy Policy | MedBillz LLC — Secure Medical Billing",
  description: "Learn about MedBillz LLC HIPAA-compliant privacy and data security policies.",
};

export default function PrivacyPolicyPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <PrivacyPolicyHeroSection />
      <PolicySectionsSection />
    </StackDeck>
  );
}
