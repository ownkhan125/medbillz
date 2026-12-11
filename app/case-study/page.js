import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AuditFindingsSection from "@/components/sections/case-study/AuditFindingsSection";
import BeforeAfterSection from "@/components/sections/case-study/BeforeAfterSection";
import CaseStudyCtaSection from "@/components/sections/case-study/CaseStudyCtaSection";
import CaseStudyHeroSection from "@/components/sections/case-study/CaseStudyHeroSection";
import CaseSummarySection from "@/components/sections/case-study/CaseSummarySection";
import CaseTeamSection from "@/components/sections/case-study/CaseTeamSection";
import ConclusionSection from "@/components/sections/case-study/ConclusionSection";
import DenialCategoriesSection from "@/components/sections/case-study/DenialCategoriesSection";
import DenialWorkSection from "@/components/sections/case-study/DenialWorkSection";
import InitialAuditSection from "@/components/sections/case-study/InitialAuditSection";
import PracticeOverviewSection from "@/components/sections/case-study/PracticeOverviewSection";
import RecoveryPlanSection from "@/components/sections/case-study/RecoveryPlanSection";

export const metadata = {
  title: "Multi-Specialty Group Case Study | MedBillz LLC",
  description:
    "How MedBillz LLC strengthened billing operations for a multi-specialty group — recovering $2.5M in claims, reducing denials, and growing reported revenue 6.98× from baseline to peak.",
};

export default function CaseStudyPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <CaseStudyHeroSection />
      <PracticeOverviewSection />
      <CaseSummarySection />
      <InitialAuditSection />
      <BeforeAfterSection />
      <AuditFindingsSection />
      <RecoveryPlanSection />
      <CaseTeamSection />
      <DenialWorkSection />
      <DenialCategoriesSection />
      <ConclusionSection />
      <CaseStudyCtaSection />
    </StackDeck>
  );
}
