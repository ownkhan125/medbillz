import { ArrowUpRight, FileText } from "lucide-react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TiltCard from "@/components/ui/TiltCard";

export default function FeaturedCaseStudySection() {
  return (
    <Panel id="case-study" tone="light">
      <GlassBlobs />
      <Container className="case-feature">
        <SectionHeader
          eyebrow="Case Study"
          title={
            <>
              How MedBillz Recovered Stuck Revenue <span className="heading-accent">for a Multi-Specialty Group</span>
            </>
          }
          text="A real MedBillz engagement — the audit findings, the denial root causes we uncovered, and the structured recovery plan that resolved $2.5M in claims and grew reported revenue 6.98× from baseline to peak. Read the full breakdown to see exactly how we work a claim from denial to payment."
        >
          <div className="flex flex-col gap-3 sm:flex-row" data-build="fill">
            <Button href="/case-study" variant="primary">
              Read the Case Study
            </Button>
            <Button href="/free-billing-audit" variant="outline">
              Find My Missing Revenue
            </Button>
          </div>
        </SectionHeader>

        <BuildOnScroll>
          <TiltCard as="link" href="/case-study" className="case-feature-card" data-build="frame">
            <span className="case-feature-icon" data-build="fill">
              <FileText aria-hidden="true" />
            </span>
            <span className="case-feature-body">
              <span className="heading-4" data-build="text" data-tilt-lift>
                Multi-Specialty Group Case Study
              </span>
              <span className="small-text case-feature-meta" data-build="text">
                11 sections · Revenue, denials & recovery plan
              </span>
            </span>
            <span className="case-feature-cta" data-build="fill">
              Click to read
              <ArrowUpRight aria-hidden="true" />
            </span>
          </TiltCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
