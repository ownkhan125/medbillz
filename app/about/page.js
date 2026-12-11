import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AboutHeroSection from "@/components/sections/about/AboutHeroSection";
import CommitmentSection from "@/components/sections/about/CommitmentSection";
import MissionVisionSection from "@/components/sections/about/MissionVisionSection";
import WhatSetsUsApartSection from "@/components/sections/about/WhatSetsUsApartSection";

export const metadata = {
  title: "About Us | Medbillz Medical Billing Company & Founders",
  description:
    "Our story, mission and vision: how Medbillz became a full-service revenue cycle management partner for independent practices across the United States.",
};

export default function AboutPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <AboutHeroSection />
      <MissionVisionSection />
      <WhatSetsUsApartSection />
      <CommitmentSection />
    </StackDeck>
  );
}
