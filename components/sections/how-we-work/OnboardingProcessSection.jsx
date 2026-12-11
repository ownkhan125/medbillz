import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import StepFlow from "@/components/ui/StepFlow";
import StepItem from "@/components/ui/StepItem";

export default function OnboardingProcessSection() {
  return (
    <Panel id="onboarding-process" tone="surface">
      <Container>
        <StepFlow
          aside={
            <SectionHeader
              title={
                <>
                  Our onboarding <span className="heading-accent">process</span>
                </>
              }
            />
          }
        >
          <StepItem number="01" title="Sign up" label="Day 0">
            You sign the agreement and a Business Associate Agreement. We send a short onboarding checklist the same
            day.
          </StepItem>
          <StepItem number="02" title="Day-to-day billing starts" label="Day 0">
            A dedicated billing team starts on new claims the day you sign, so nothing waits on the audit.
          </StepItem>
          <StepItem number="03" title="Initial audit" label="about 2 business days">
            Once we have your checklist and logins, our A/R team logs in and records your starting point: current A/R,
            payments previously posted, claims stuck and why, and estimated monthly collections. You and we work from
            the same numbers from day one.
          </StepItem>
          <StepItem number="04" title="Findings call">
            We walk you through what we found and agree the A/R plan.
          </StepItem>
          <StepItem number="05" title="A/R resolution starts">
            Team members are assigned to your practice to work aging and current claims, oldest filing deadlines first.
          </StepItem>
          <StepItem number="06" title="Weekly reporting" label="every week">
            Every denied or open claim: why, what we did, where it stands. Weekly calls at first; most clients scale
            them back after about 4 months once the reports speak for themselves.
          </StepItem>
          <StepItem number="07" title="Analytics" label="at 5 months">
            We analyze five months of report comments to show your top denial causes, payers that deny most,
            credentialing gaps and what each insurer pays per code, with steps to raise your clean claim rate.
          </StepItem>
        </StepFlow>
      </Container>
    </Panel>
  );
}
