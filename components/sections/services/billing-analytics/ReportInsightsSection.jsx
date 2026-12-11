import { ChartPie, CircleDollarSign, Route, Target } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import FeatureCard from "@/components/ui/FeatureCard";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ReportInsightsSection() {
  return (
    <Panel id="what-one-weekly-report-already-shows" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              What one weekly report <span className="heading-accent">already shows</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="feature-grid">
          <FeatureCard icon={ChartPie} title="Where denials come from:">
            front desk & eligibility 39% (member ID, referral, authorization), coding 30% (diagnosis, modifiers,
            bundling), credentialing 27% (taxonomy, payer enrollment), documentation & other 4%.
          </FeatureCard>
          <FeatureCard icon={Target} title="The single biggest cause:">
            provider taxonomy not on file or not enrolled with the payer, 27% of denials. Fixed once at the payer, it
            disappears from every future claim.
          </FeatureCard>
          <FeatureCard icon={CircleDollarSign} title="What each code pays:">
            e.g. 99204 averages $334, 99214 $209, 11721 $70 per paid claim.
          </FeatureCard>
          <FeatureCard icon={Route} title="Where claims end up:">
            62% paid and posted, 13% written off on the office’s instruction, 11% sent to secondary.
          </FeatureCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
