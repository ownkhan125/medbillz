import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import InfoRow from "@/components/ui/InfoRow";
import InfoTable from "@/components/ui/InfoTable";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ReportContentsSection() {
  return (
    <Panel id="whats-in-every-report" tone="light">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              What’s in <span className="heading-accent">every report</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll>
          <InfoTable head={["Column", "What it tells you"]}>
            <InfoRow label="Payer, claim, CPT, date of service">Which claim we’re talking about</InfoRow>
            <InfoRow label="Balance">The money at stake</InfoRow>
            <InfoRow label="What happened & what we did">
              The denial reason from the ERA or payer portal, and our fix, e.g. “Denied as bundled. Appended modifier 58
              and resubmitted.”
            </InfoRow>
            <InfoRow label="Status">
              Paid & posted, resubmitted, sent to secondary, billed to patient, or needs your input
            </InfoRow>
            <InfoRow label="Practice response">Where you answer our questions, so nothing stalls</InfoRow>
          </InfoTable>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
