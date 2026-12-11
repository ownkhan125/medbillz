import AccordionItem from "@/components/ui/AccordionItem";
import FaqPanel from "@/components/ui/FaqPanel";

export default function CostContractsSection() {
  return (
    <FaqPanel
      id="cost-and-contracts"
      tone="light"
      title={
        <>
          Cost and <span className="heading-accent">contracts</span>
        </>
      }
    >
      <AccordionItem question="How much does outsourced medical billing cost?" defaultOpen>
        Most companies charge a percentage of collections, a per-claim fee or a flat monthly fee. The right model depends
        on your volume and specialty. We quote after a free audit so the price reflects your practice.
      </AccordionItem>
      <AccordionItem question="Is there a long-term contract?" defaultOpen>
        No long-term lock-in. Either party can end the agreement with 45 days’ written notice — the same 45-day notice
        applies to us and to you.
      </AccordionItem>
      <AccordionItem question="Are there setup fees?" defaultOpen>
        Only if you engage a full-time virtual assistant or front desk resource through us.
      </AccordionItem>
    </FaqPanel>
  );
}
