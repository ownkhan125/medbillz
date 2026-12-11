import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import InfoRow from "@/components/ui/InfoRow";
import InfoTable from "@/components/ui/InfoTable";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AnalysesSection() {
  return (
    <Panel id="analyses-we-run-on-your-data" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          title={
            <>
              12 analyses we run <span className="heading-accent">on your data</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll>
          <InfoTable head={["#", "Analysis", "What it leads to"]}>
            <InfoRow
              label="1"
              cells={[
                "Denial causes grouped by who can fix them",
                "Front desk training, coding feedback or credentialing fixes",
              ]}
            />
            <InfoRow
              label="2"
              cells={["Denial rate by payer", "Which insurers to watch, and where credentialing needs an amendment"]}
            />
            <InfoRow
              label="3"
              cells={[
                "What each payer pays for each CPT code",
                "Highest- and lowest-paying payers per service; contract renegotiation",
              ]}
            />
            <InfoRow label="4" cells={["Payments vs. your fee schedule", "Underpayments flagged and appealed"]} />
            <InfoRow
              label="5"
              cells={["Denial rate by CPT code", "Services that need better documentation or prior auth"]}
            />
            <InfoRow label="6" cells={["Denial rate by provider", "Targeted documentation feedback, without blame"]} />
            <InfoRow label="7" cells={["Days to payment by payer", "Cash flow forecasting and follow-up timing"]} />
            <InfoRow label="8" cells={["Timely-filing risk list", "Claims near their deadline worked first"]} />
            <InfoRow label="9" cells={["Write-off review", "Revenue written off that could have been collected"]} />
            <InfoRow
              label="10"
              cells={["Secondary insurance capture", "Intake fixes so balances don’t fall to patients"]}
            />
            <InfoRow
              label="11"
              cells={["Resubmission success rate", "Proof that corrections work, and where they don’t"]}
            />
            <InfoRow label="12" cells={["Practice response time", "Claims waiting on your input, and how long"]} />
          </InfoTable>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
