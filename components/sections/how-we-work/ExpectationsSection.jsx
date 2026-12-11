import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import InfoRow from "@/components/ui/InfoRow";
import InfoTable from "@/components/ui/InfoTable";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ExpectationsSection() {
  return (
    <Panel id="what-to-expect" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              What you can expect <span className="heading-accent">from us</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll>
          <InfoTable head={["Commitment", "Standard"]}>
            <InfoRow label="Billing start">The day you sign</InfoRow>
            <InfoRow label="Initial audit">About 2 business days after we receive the checklist</InfoRow>
            <InfoRow label="Response time">Within 1 hour during business hours</InfoRow>
            <InfoRow label="Reporting">Weekly claim-level A/R report</InfoRow>
            <InfoRow label="Analytics review">After 5 months, then quarterly</InfoRow>
            <InfoRow label="Your data">Stays in your system, under a signed BAA</InfoRow>
          </InfoTable>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
