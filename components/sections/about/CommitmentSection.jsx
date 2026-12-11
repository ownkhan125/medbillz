import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Text from "@/components/ui/Text";

export default function CommitmentSection() {
  return (
    <Panel id="our-commitment" tone="accent">
      <Container className="page-closing">
        <SectionHeader
          title={
            <>
              Our <span className="heading-accent">Commitment</span>
            </>
          }
          text="At Medbillz, we see ourselves as an extension of your practice, not just a vendor. Your success is how we measure ours. When providers are paid fairly and on time, they can keep doing what they do best, and that is the work we are proud to support."
        />
        <BuildOnScroll className="page-closing-cta">
          <Text size="lg" className="page-closing-line" data-build="text">
            Medbillz. Because the people who care for us deserve to be cared for too.
          </Text>
          <Button href="/free-billing-audit" variant="primary" className="w-full sm:w-auto" data-build="fill">
            Find My Missing Revenue
          </Button>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
