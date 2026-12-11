import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import InfoRow from "@/components/ui/InfoRow";
import InfoTable from "@/components/ui/InfoTable";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function BillingComparisonSection() {
  return (
    <Panel id="outsourced-vs-in-house" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              Outsourced vs <span className="heading-accent">in-house billing</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll>
          <InfoTable head={["", "In-house biller", "Medbillz"]}>
            <InfoRow label="Coverage during sick days and turnover" cells={["Gaps", "A team, no gaps"]} />
            <InfoRow
              label="Specialty coding knowledge"
              cells={["One person’s", "Specialty-assigned billers and coders"]}
            />
            <InfoRow label="Reporting" cells={["Varies", "Weekly claims report, monthly KPIs"]} />
            <InfoRow label="Cost" cells={["Salary, benefits, software, training", "One quote based on your volume"]} />
          </InfoTable>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
