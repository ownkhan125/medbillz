import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function DenialWorkSection() {
  return (
    <Panel id="denial-management-and-initial-audit" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="09 · Denial Management & Initial Audit"
          title={
            <>
              Turning unresolved claims into <span className="heading-accent">prioritized, actionable work</span>
            </>
          }
          text="The audit brought together the A/R aging report, member ID checks, and claim-level reviews — identifying discrepancies requiring investigation, correction, payer follow-up, or additional documentation."
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <PointCard>
            <PointItem>Segment claims by aging, payer, and denial reason.</PointItem>
            <PointItem>Validate patient demographics and insurance information.</PointItem>
            <PointItem>Investigate payer responses and documentation gaps.</PointItem>
            <PointItem>Prioritize claims based on recoverability and filing deadlines.</PointItem>
            <PointItem>Track corrective action through resolution or appropriate closure.</PointItem>
          </PointCard>
          <CalloutCard eyebrow="Reported achievement" figure="$2.5M">
            in claims resolved over five months
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
