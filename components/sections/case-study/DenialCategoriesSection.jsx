import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TopicCard from "@/components/ui/TopicCard";

export default function DenialCategoriesSection() {
  return (
    <Panel id="top-five-denial-categories" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="10 · Top Five Denial Categories & Game Plan"
          title={
            <>
              A five-month <span className="heading-accent">denial-management approach</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="topic-grid topic-grid-3">
          <TopicCard label="01" title="Member ID and insurance information">
            Validate member identifiers and coverage details before claim submission or resubmission.
          </TopicCard>
          <TopicCard label="02" title="Coding and modifier discrepancies">
            Review diagnosis codes, CPT usage, and required modifiers against documentation and payer rules.
          </TopicCard>
          <TopicCard label="03" title="Eligibility and demographic mismatches">
            Confirm eligibility for the date of service and correct patient information before claim creation.
          </TopicCard>
          <TopicCard label="04" title="Provider and taxonomy information">
            Verify referring-provider details and ensure provider taxonomy is registered and attached correctly.
          </TopicCard>
          <TopicCard label="05" title="Unworked or repeatedly rejected claims">
            Use a controlled work queue to correct, resubmit, appeal, and track claims to resolution.
          </TopicCard>
          <CalloutCard eyebrow="Game plan">
            Weekly reports · insurance accountability · timely action · follow-up tracking · resolution monitoring.
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
