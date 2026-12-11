import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CaseStudyCtaSection() {
  return (
    <Panel id="want-this-visibility" tone="accent">
      <Container className="page-closing">
        <SectionHeader
          title={
            <>
              Want this level of visibility <span className="heading-accent">for your practice?</span>
            </>
          }
          text="We’ll audit your current A/R, show you what’s stuck and why, and walk you through a recovery plan — free, with no contract."
        />
        <BuildOnScroll className="page-closing-cta">
          <Button href="/free-billing-audit" variant="primary" className="w-full sm:w-auto" data-build="fill">
            Find My Missing Revenue
          </Button>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
