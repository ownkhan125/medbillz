import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import StepFlow from "@/components/ui/StepFlow";
import StepItem from "@/components/ui/StepItem";

export default function HowWeWorkSection() {
  return (
    <Panel id="how-we-work" tone="surface">
      <Container>
        <StepFlow
          aside={
            <SectionHeader
              eyebrow="How we work"
              title={
                <>
                  Signed today, <span className="heading-accent">billing today.</span>
                </>
              }
              text="Day-to-day billing starts the day you sign, with its own team. A separate A/R team audits your backlog and works it down."
            >
              <Button href="/how-we-work" variant="outline" className="mt-2 w-full sm:w-auto" data-build="fill">
                See our full onboarding process & checklist
              </Button>
            </SectionHeader>
          }
        >
          <StepItem number="01" title="Sign up" label="Day 0">
            You sign and we send a short checklist: practice details, payer list, and logins for your billing
            software and clearinghouse.
          </StepItem>
          <StepItem number="02" title="Billing starts" label="Day 0">
            A dedicated team starts day-to-day billing the same day, so new claims keep moving from the first hour.
          </StepItem>
          <StepItem number="03" title="Initial audit" label="about 2 business days">
            The A/R team logs in and documents your starting point: current A/R, previous payments posted and
            estimated monthly collections. You and we work from the same numbers.
          </StepItem>
          <StepItem number="04" title="Findings & A/R plan">
            We walk you through what we found and agree the plan. Then A/R resolution starts, on aging and current
            claims.
          </StepItem>
          <StepItem number="05" title="Weekly reports" label="every week">
            Every denial, what we did and where it stands. After five months we analyze comments to show denial
            causes, payer patterns and what each code pays.
          </StepItem>
        </StepFlow>
      </Container>
    </Panel>
  );
}
