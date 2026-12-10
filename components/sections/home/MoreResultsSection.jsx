import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import HorizontalTrack from "@/components/ui/HorizontalTrack";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Stat from "@/components/ui/Stat";
import CaseStudyCard from "@/components/sections/home/more-results/CaseStudyCard";

export default function MoreResultsSection() {
  return (
    <Panel id="more-results" tone="dark">
      <Container>
        <SectionHeader
          eyebrow="More results"
          title={
            <>
              Different practices, <span className="heading-accent">same method.</span>
            </>
          }
        />
      </Container>

      <BuildOnScroll className="mt-12 lg:mt-16">
        <HorizontalTrack>
          <CaseStudyCard
            specialty="Physical therapy & mental health"
            title="From $5K a month to $150K a month"
            href="/resources"
            stats={
              <>
                <Stat value="98%" data-build="pop">
                  Prior A/R recovered
                </Stat>
                <Stat value="12×" data-build="pop">
                  First month jump
                </Stat>
                <Stat value="2.5–3×" data-build="pop">
                  Growth over baseline
                </Stat>
              </>
            }
          >
            A previous biller let clean-claim submission slide, and collections fell from $50–60K to about $5K a
            month. The practice couldn’t make payroll. Two full-time Medbillz specialists brought it back to $60K in
            the first month.
          </CaseStudyCard>
          <CaseStudyCard
            specialty="Orthopedic surgery"
            title="$2.3M in denied claims, cleared in 2 months"
            href="/resources"
            stats={
              <>
                <Stat value="100%" data-build="pop">
                  Open claims worked
                </Stat>
                <Stat value="60 Days" data-build="pop">
                  Backlog cleared
                </Stat>
                <Stat value="Claim-by-claim" data-build="pop">
                  Audit-ready tracking
                </Stat>
              </>
            }
          >
            An orthopedic surgeon brought us in for A/R management only. We tracked the reason for every denial,
            corrected each claim, resubmitted and posted the payments.
          </CaseStudyCard>
        </HorizontalTrack>
      </BuildOnScroll>
    </Panel>
  );
}
