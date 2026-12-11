import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function RcmFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="What’s the difference between medical billing and RCM?" defaultOpen>
        Billing covers claims and payments. RCM also covers the steps before and after: eligibility, authorizations,
        coding, A/R and patient collections.
      </AccordionItem>
      <AccordionItem question="Can you take over only part of the cycle?" defaultOpen>
        Yes. Many clients start with billing or A/R and add the rest later.
      </AccordionItem>
      <AccordionItem question="How do you measure success?" defaultOpen>
        Against your starting KPIs from the free audit, reviewed with you every month.
      </AccordionItem>
    </FaqPanel>
  );
}
