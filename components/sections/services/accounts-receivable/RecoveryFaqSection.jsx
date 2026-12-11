import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function RecoveryFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="How old is too old?" defaultOpen>
        It depends on each payer’s timely filing and appeal limits. We prioritize claims closest to their deadlines.
      </AccordionItem>
      <AccordionItem question="How do you charge for A/R cleanup?" defaultOpen>
        Usually a percentage of what we recover.
      </AccordionItem>
      <AccordionItem question="What are the most common denial reasons?" defaultOpen>
        Eligibility, missing authorizations, coding and modifier errors, and missing documentation.
      </AccordionItem>
    </FaqPanel>
  );
}
