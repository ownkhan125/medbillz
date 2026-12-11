import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ConclusionSection() {
  return (
    <Panel id="conclusion" tone="surface">
      <Container>
        <SectionHeader
          eyebrow="11 · Conclusion"
          title={
            <>
              From correction <span className="heading-accent">to control</span>
            </>
          }
          text="Following the audit and implementation of a more structured workflow, the focus shifted toward consistent claim review, denial management, payment activity monitoring, and accounts receivable follow-up."
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <PointCard>
            <PointItem>Monitor denials and outstanding claims through defined work queues.</PointItem>
            <PointItem>Maintain accurate patient and insurance information.</PointItem>
            <PointItem>Follow up on payer discrepancies promptly and document each action.</PointItem>
            <PointItem>Review weekly performance and aging reports.</PointItem>
          </PointCard>
          <CalloutCard eyebrow="MedBillz LLC · Medical Billing & Revenue Cycle Management">
            “MedBillz LLC brought structure, visibility, and accountability to a challenging billing operation —
            supporting more disciplined denial management and smoother day-to-day revenue cycle workflows.”
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
