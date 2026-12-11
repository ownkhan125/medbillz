import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhyWeeklySection() {
  return (
    <Panel id="why-weekly-matters" tone="accent">
      <Container>
        <SectionHeader
          align="split"
          title={
            <>
              Why weekly <span className="heading-accent">matters</span>
            </>
          }
          text="Denials have filing and appeal deadlines. A weekly cycle means every denial is seen, fixed and resubmitted while there’s still time to collect. It also builds trust: most clients move from weekly calls to just the report after about 4 months."
        >
          <Button href="/free-billing-audit" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
            Find My Missing Revenue
          </Button>
        </SectionHeader>
      </Container>
    </Panel>
  );
}
