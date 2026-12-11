import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TopicCard from "@/components/ui/TopicCard";

export default function RecoveryPlanSection() {
  return (
    <Panel id="recovery-opportunity" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="07 · Recovery Opportunity"
          title={
            <>
              A structured plan to reduce <span className="heading-accent">preventable rejections</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <div className="topic-grid topic-grid-2">
            <TopicCard title="Eligibility & benefits">
              Verify coverage, member IDs, and patient details before claim creation.
            </TopicCard>
            <TopicCard title="Claim validation">
              Review coding, modifiers, DX/CPT, demographics, referring providers & taxonomy.
            </TopicCard>
            <TopicCard title="Rejection work queues">
              Correct and rework rejected claims rather than resubmitting unchanged.
            </TopicCard>
            <TopicCard title="Payer accountability">
              Track unresolved claims by payer, document follow-up, escalate recurring issues.
            </TopicCard>
          </div>
          <CalloutCard figure="~$3.1M">
            in unresolved claims — a significant recovery opportunity, subject to claim-level validation.
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
