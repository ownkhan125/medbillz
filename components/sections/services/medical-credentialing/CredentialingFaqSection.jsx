import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function CredentialingFaqSection() {
  return (
    <FaqPanel
      tone="light"
      action={
        <Button href="/contact" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Book an appointment
        </Button>
      }
    >
      <AccordionItem question="How long does credentialing take?" defaultOpen>
        It varies by payer, often 60 to 120 days. Complete, accurate applications and weekly follow-up keep it at the
        shorter end.
      </AccordionItem>
      <AccordionItem question="Do you credential in every state?" defaultOpen>
        Yes, we enroll providers with payers nationwide.
      </AccordionItem>
      <AccordionItem question="Can I use credentialing only, without billing?" defaultOpen>
        Yes. Many clients start this way.
      </AccordionItem>
    </FaqPanel>
  );
}
