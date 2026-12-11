import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import CodingAuditsSection from "@/components/sections/services/medical-coding/CodingAuditsSection";
import CodingFaqSection from "@/components/sections/services/medical-coding/CodingFaqSection";
import CodingHeroSection from "@/components/sections/services/medical-coding/CodingHeroSection";
import CodingIncludedSection from "@/components/sections/services/medical-coding/CodingIncludedSection";

export const metadata = {
  title: "Medical Coding Services: CPT & ICD-10 | Medbillz",
  description:
    "Accurate CPT, ICD-10 and HCPCS coding by specialty-trained coders. Fewer denials, no undercoding, audit-ready documentation. Free coding review.",
};

export default function MedicalCodingPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <CodingHeroSection />
      <CodingIncludedSection />
      <CodingAuditsSection />
      <CodingFaqSection />
    </StackDeck>
  );
}
