import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import StepFlow from "@/components/ui/StepFlow";
import StepItem from "@/components/ui/StepItem";

export default function RecoveryStepsSection() {
  return (
    <Panel id="how-we-recover-revenue" tone="surface">
      <Container>
        <StepFlow
          aside={
            <SectionHeader
              title={
                <>
                  How we recover <span className="heading-accent">revenue</span>
                </>
              }
            />
          }
        >
          <StepItem number="01" title="Triage">
            Sort open A/R by payer, age, amount and filing deadline.
          </StepItem>
          <StepItem number="02" title="Correct and resubmit">
            Fix coding, eligibility and demographic errors.
          </StepItem>
          <StepItem number="03" title="Appeal">
            Written appeals with supporting documentation.
          </StepItem>
          <StepItem number="04" title="Prevent">
            Report denial causes and fix them at the source.
          </StepItem>
        </StepFlow>
      </Container>
    </Panel>
  );
}
