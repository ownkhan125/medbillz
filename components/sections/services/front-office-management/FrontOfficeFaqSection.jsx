import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function FrontOfficeFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="Are they full-time?" defaultOpen>
        Full-time or part-time, dedicated to your practice.
      </AccordionItem>
      <AccordionItem question="What hours do they work?" defaultOpen>
        Your practice hours, in US time zones.
      </AccordionItem>
      <AccordionItem question="How are they trained?" defaultOpen>
        We provide initial training in medical front office workflows and HIPAA before they join your practice. After
        onboarding, you guide them on your specific systems, preferences and protocols, with our supervision and support
        throughout.
      </AccordionItem>
    </FaqPanel>
  );
}
