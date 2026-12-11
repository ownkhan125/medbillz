import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function CodingFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="Do you code from our documentation or our superbill?" defaultOpen>
        Either. We recommend coding from documentation where possible.
      </AccordionItem>
      <AccordionItem question="Can you help our providers document better?" defaultOpen>
        Yes. We share short feedback reports showing which documentation gaps cost the most.
      </AccordionItem>
    </FaqPanel>
  );
}
