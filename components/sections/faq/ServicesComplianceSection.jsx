import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import FaqPanel from "@/components/ui/FaqPanel";

export default function ServicesComplianceSection() {
  return (
    <FaqPanel
      id="services-and-compliance"
      tone="light"
      title={
        <>
          Services and <span className="heading-accent">compliance</span>
        </>
      }
      action={
        <Button href="/free-billing-audit" variant="primary" className="mt-2 w-full sm:w-auto" data-build="fill">
          Find My Missing Revenue
        </Button>
      }
    >
      <AccordionItem question="How long does credentialing take?" defaultOpen>
        It varies by payer, often 60 to 120 days. We submit complete applications and follow up weekly to avoid delays.
      </AccordionItem>
      <AccordionItem question="Will you work my old A/R?" defaultOpen>
        Yes. We review aging balances, prioritize by recoverable value and work them alongside new claims.
      </AccordionItem>
      <AccordionItem question="How will I know what’s happening?" defaultOpen>
        A weekly claim-by-claim report, a 1-hour response to every message, and direct access to our founders.
      </AccordionItem>
      <AccordionItem question="Are you HIPAA compliant?" defaultOpen>
        Yes. We sign a Business Associate Agreement with every client and limit access to patient data to the staff who
        need it.
      </AccordionItem>
      <AccordionItem question="Which specialties and states do you serve?" defaultOpen>
        Independent practices in all 50 states, in 26+ specialties.{" "}
        <Link href="/specialties" className="text-link">
          See all specialties
          <ArrowRight aria-hidden="true" />
        </Link>
      </AccordionItem>
    </FaqPanel>
  );
}
