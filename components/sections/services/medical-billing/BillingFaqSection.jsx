import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function BillingFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="How fast are claims submitted?" defaultOpen>
        Within 24-48 hours of receiving charges, after a scrub for errors.
      </AccordionItem>
      <AccordionItem question="Do I keep access to my system and data?" defaultOpen>
        Always. Your EHR, data and payer accounts stay yours.
      </AccordionItem>
      <AccordionItem question="What happens to claims already in process?" defaultOpen>
        We pick them up during onboarding and work them to payment alongside new claims.
      </AccordionItem>
    </FaqPanel>
  );
}
