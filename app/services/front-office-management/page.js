import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AssistantTasksSection from "@/components/sections/services/front-office-management/AssistantTasksSection";
import FrontOfficeFaqSection from "@/components/sections/services/front-office-management/FrontOfficeFaqSection";
import FrontOfficeHeroSection from "@/components/sections/services/front-office-management/FrontOfficeHeroSection";
import WhyItWorksSection from "@/components/sections/services/front-office-management/WhyItWorksSection";

export const metadata = {
  title: "Medical Virtual Assistants & Front Office | Medbillz",
  description:
    "Trained medical virtual assistants for scheduling, phones, patient intake, insurance checks and reminders. Full-time remote staff for your practice.",
};

export default function FrontOfficeManagementPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <FrontOfficeHeroSection />
      <AssistantTasksSection />
      <WhyItWorksSection />
      <FrontOfficeFaqSection />
    </StackDeck>
  );
}
