import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import ReportContentsSection from "@/components/sections/weekly-reporting/ReportContentsSection";
import WeeklyReportingHeroSection from "@/components/sections/weekly-reporting/WeeklyReportingHeroSection";
import WhyWeeklySection from "@/components/sections/weekly-reporting/WhyWeeklySection";

export const metadata = {
  title: "Weekly Medical Billing Reports, Claim by Claim | Medbillz",
  description:
    "See every denied claim, why it happened, what we did and where it stands. Download a sample Medbillz weekly A/R report.",
};

export default function WeeklyReportingPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <WeeklyReportingHeroSection />
      <ReportContentsSection />
      <WhyWeeklySection />
    </StackDeck>
  );
}
