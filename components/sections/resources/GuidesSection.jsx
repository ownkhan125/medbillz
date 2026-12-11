import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TopicCard from "@/components/ui/TopicCard";

export default function GuidesSection() {
  return (
    <Panel id="billing-guides-and-insights" tone="surface">
      <Container>
        <SectionHeader
          title={
            <>
              Billing Guides <span className="heading-accent">& Insights</span>
            </>
          }
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="topic-grid topic-grid-3">
          <TopicCard label="01" title="5 Common Billing Mistakes Causing Denial Backlogs">
            Discover the top registration and modifier errors that trigger clearinghouse rejections and how to fix them
            before they age.
          </TopicCard>
          <TopicCard label="02" title="The 2026 Medical Credentialing Checklist">
            A step-by-step timeline for enrolling new providers with Aetna, BCBS, Medicare PECOS, and Medicaid without
            delays.
          </TopicCard>
          <TopicCard label="03" title="How to Reduce Days in A/R Below 30 Days">
            Proven tactics for aggressive clearinghouse follow-ups and secondary balance collections that protect your
            revenue.
          </TopicCard>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
