import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TopicCard from "@/components/ui/TopicCard";

export default function RcmCycleSection() {
  return (
    <Panel id="the-revenue-cycle-we-manage" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              The revenue cycle <span className="heading-accent">we manage</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll as="ol" className="topic-grid topic-grid-3 topic-flow">
          <li>
            <TopicCard label="01" title="Scheduling and eligibility" />
          </li>
          <li>
            <TopicCard label="02" title="Prior authorization" />
          </li>
          <li>
            <TopicCard label="03" title="Coding and charge entry" />
          </li>
          <li>
            <TopicCard label="04" title="Claim submission" />
          </li>
          <li>
            <TopicCard label="05" title="Payment posting" />
          </li>
          <li>
            <TopicCard label="06" title="Denial management" />
          </li>
          <li>
            <TopicCard label="07" title="A/R follow-up" />
          </li>
          <li>
            <TopicCard label="08" title="Patient collections" />
          </li>
          <li>
            <TopicCard label="09" title="Reporting" />
          </li>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
