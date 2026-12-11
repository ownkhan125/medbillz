import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import FaqSplit from "@/components/ui/FaqSplit";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

/*
  A panel of questions: the heading (and an optional `action`, such as a
  button) pinned on the left, the <AccordionItem />s on the right.

  Usage:
    <FaqPanel action={<Button href="/contact" data-build="fill">Book an appointment</Button>}>
      <AccordionItem question="How fast are claims submitted?" defaultOpen>Within 24-48 hours.</AccordionItem>
    </FaqPanel>
*/
export default function FaqPanel({ id = "faqs", tone = "surface", title = "FAQs", action, className, children }) {
  return (
    <Panel id={id} tone={tone} className={className}>
      <Container>
        <FaqSplit aside={<SectionHeader title={title}>{action}</SectionHeader>}>
          <BuildOnScroll className="accordion">{children}</BuildOnScroll>
        </FaqSplit>
      </Container>
    </Panel>
  );
}
