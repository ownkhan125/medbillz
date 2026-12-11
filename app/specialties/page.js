import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import OtherSpecialtySection from "@/components/sections/specialties/OtherSpecialtySection";
import SpecialtiesHeroSection from "@/components/sections/specialties/SpecialtiesHeroSection";
import SpecialtyListSection from "@/components/sections/specialties/SpecialtyListSection";

export const metadata = {
  title: "Specialty Medical Billing Services | Medbillz",
  description:
    "Specialty medical billing for 26+ specialties, from mental health and nephrology to cardiology, orthopedics, dentistry, home health, auto no-fault, endocrinology, rheumatology, ENT, infectious disease, labs and telehealth. Billers who know your codes.",
};

export default function SpecialtiesPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <SpecialtiesHeroSection />
      <SpecialtyListSection />
      <OtherSpecialtySection />
    </StackDeck>
  );
}
