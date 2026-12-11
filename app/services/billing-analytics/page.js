import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AnalysesSection from "@/components/sections/services/billing-analytics/AnalysesSection";
import AnalysisExampleSection from "@/components/sections/services/billing-analytics/AnalysisExampleSection";
import AnalyticsHeroSection from "@/components/sections/services/billing-analytics/AnalyticsHeroSection";
import ReportInsightsSection from "@/components/sections/services/billing-analytics/ReportInsightsSection";

export const metadata = {
  title: "Medical Billing Analytics & Denial Analysis | Medbillz",
  description:
    "We analyze your claim data to find denial causes, payers that deny most and what each code pays, then give you steps to raise your clean claim rate.",
};

export default function BillingAnalyticsPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <AnalyticsHeroSection />
      <ReportInsightsSection />
      <AnalysesSection />
      <AnalysisExampleSection />
    </StackDeck>
  );
}
