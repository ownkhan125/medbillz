import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import CaseStudyPanel from "@/components/sections/home/results/CaseStudyPanel";
import DenialAnalyticsPanel from "@/components/sections/home/results/DenialAnalyticsPanel";
import ResultsChapters from "@/components/sections/home/results/ResultsChapters";
import WeeklyReportPanel from "@/components/sections/home/results/WeeklyReportPanel";

export default function ResultsSection() {
  return (
    <Panel id="results" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="Live clinical & financial proof"
          title={
            <>
              Real results, <span className="heading-accent">claim by claim.</span>
            </>
          }
        />

        <ResultsChapters
          className="mt-12 lg:mt-16"
          chapters={[
            { id: "case-study", label: "Client Case Study (6.1×)" },
            { id: "weekly-report", label: "Sample Weekly A/R Report" },
            { id: "denial-analytics", label: "Denial Root Analytics" },
          ]}
        >
          <div id="case-study" className="results-chapter" data-chapter>
            <CaseStudyPanel />
          </div>
          <div id="weekly-report" className="results-chapter" data-chapter>
            <WeeklyReportPanel />
          </div>
          <div id="denial-analytics" className="results-chapter" data-chapter>
            <DenialAnalyticsPanel />
          </div>
        </ResultsChapters>
      </Container>
    </Panel>
  );
}
