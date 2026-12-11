import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AnalysisExampleSection() {
  return (
    <Panel id="an-example-of-what-wed-tell-you" tone="accent">
      <Container className="page-closing">
        <SectionHeader
          title={
            <>
              An example of what <span className="heading-accent">we’d tell you</span>
            </>
          }
        />
        <BuildOnScroll className="page-closing-cta">
          <blockquote className="page-quote" data-build="text">
            “Almost 4 in 10 of your denials start at the front desk. A two-minute eligibility and referral check before
            each visit would prevent most of them. Another 27% come from one taxonomy problem that we can fix with the
            payer this week.”
          </blockquote>
          <Button href="/contact" variant="primary" className="w-full sm:w-auto" data-build="fill">
            Book an appointment
          </Button>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
