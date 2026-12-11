import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import CredentialingAudienceSection from "@/components/sections/services/medical-credentialing/CredentialingAudienceSection";
import CredentialingFaqSection from "@/components/sections/services/medical-credentialing/CredentialingFaqSection";
import CredentialingHeroSection from "@/components/sections/services/medical-credentialing/CredentialingHeroSection";
import CredentialingIncludedSection from "@/components/sections/services/medical-credentialing/CredentialingIncludedSection";

export const metadata = {
  title: "Medical Credentialing & Payer Enrollment | Medbillz",
  description:
    "Provider credentialing and insurance enrollment with Medicare, Medicaid and commercial payers. CAQH setup, applications, follow-up and revalidation.",
};

export default function MedicalCredentialingPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <CredentialingHeroSection />
      <CredentialingIncludedSection />
      <CredentialingAudienceSection />
      <CredentialingFaqSection />
    </StackDeck>
  );
}
