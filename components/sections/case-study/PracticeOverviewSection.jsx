import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TopicCard from "@/components/ui/TopicCard";

export default function PracticeOverviewSection() {
  return (
    <Panel id="practice-overview" tone="surface">
      <Container className="case-columns">
        <SectionHeader
          eyebrow="02 · Practice Overview"
          title={
            <>
              A multi-specialty group <span className="heading-accent">with complex billing workflows</span>
            </>
          }
          text="The group’s revenue cycle depends on accurate patient and insurance information, eligibility verification, clean claim creation, timely submission, and consistent payer follow-up. At engagement, MedBillz LLC focused on reviewing billing operations, identifying process gaps, and improving visibility across outstanding claims and denials."
        />
        <BuildOnScroll className="topic-stack">
          <TopicCard label="Organization" title="Multi-specialty medical group" />
          <TopicCard label="Engagement" title="Medical billing & RCM" />
          <TopicCard label="Initial priorities" title="Claim accuracy · A/R visibility · Denial resolution" />
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
