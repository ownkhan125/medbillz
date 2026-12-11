import BuildOnScroll from "@/components/animations/BuildOnScroll";
import CalloutCard from "@/components/ui/CalloutCard";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import PointCard from "@/components/ui/PointCard";
import PointItem from "@/components/ui/PointItem";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CaseTeamSection() {
  return (
    <Panel id="the-team-behind-the-improvement" tone="surface">
      <Container>
        <SectionHeader
          eyebrow="08 · The Team Behind the Improvement"
          title={
            <>
              12 individuals. <span className="heading-accent">One coordinated billing operation.</span>
            </>
          }
          text="A dedicated team streamlined billing, investigated discrepancies, monitored payments, and strengthened claim follow-up."
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns">
          <PointCard>
            <PointItem>Defined responsibilities for claim review and payer follow-up.</PointItem>
            <PointItem>Consistent execution of standardized billing processes.</PointItem>
            <PointItem>Active monitoring of aging reports, outstanding claims, and payment updates.</PointItem>
            <PointItem>Escalation of unresolved discrepancies and tracking of corrective actions.</PointItem>
          </PointCard>
          <CalloutCard eyebrow="Our approach">
            Combine focused manpower with disciplined processes, regular reporting, and clear accountability to support
            more reliable revenue cycle operations.
          </CalloutCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
