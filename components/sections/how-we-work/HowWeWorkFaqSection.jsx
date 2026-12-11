import BuildOnScroll from "@/components/animations/BuildOnScroll";
import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FaqSplit from "@/components/ui/FaqSplit";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function HowWeWorkFaqSection() {
  return (
    <Panel id="faqs" tone="surface">
      <Container>
        <FaqSplit
          aside={
            <SectionHeader title="FAQs">
              <Button href="/free-billing-audit" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
                Find My Missing Revenue
              </Button>
            </SectionHeader>
          }
        >
          <BuildOnScroll className="accordion">
            <AccordionItem question="Do I need to change software?" defaultOpen>
              No, we work in yours.
            </AccordionItem>
            <AccordionItem question="What if I’m missing something on the checklist?" defaultOpen>
              We start billing anyway and fill gaps together.
            </AccordionItem>
            <AccordionItem question="What does the audit cost?" defaultOpen>Nothing.</AccordionItem>
          </BuildOnScroll>
        </FaqSplit>
      </Container>
    </Panel>
  );
}
