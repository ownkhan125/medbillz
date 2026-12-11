import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import StepFlow from "@/components/ui/StepFlow";
import StepItem from "@/components/ui/StepItem";

export default function BillingStepsSection() {
  return (
    <Panel id="how-it-works" tone="surface">
      <Container>
        <StepFlow
          aside={
            <SectionHeader
              title={
                <>
                  How it <span className="heading-accent">works</span>
                </>
              }
            />
          }
        >
          <StepItem number="01" title="We connect to your EHR or practice management system." />
          <StepItem number="02" title="Charges are entered and scrubbed within 24-48 hours." />
          <StepItem number="03" title="Claims are submitted and tracked to payment." />
          <StepItem number="04" title="Denials are corrected and resubmitted or appealed." />
          <StepItem number="05" title="You get a weekly report and a monthly review call." />
        </StepFlow>
      </Container>
    </Panel>
  );
}
