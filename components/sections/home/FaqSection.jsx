import BuildOnScroll from "@/components/animations/BuildOnScroll";
import FaqSplit from "@/components/sections/home/faq/FaqSplit";
import AccordionItem from "@/components/ui/AccordionItem";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FaqSection() {
  return (
    <Panel id="faq" tone="surface">
      <Container>
        <FaqSplit
          aside={
            <SectionHeader
              eyebrow="Questions"
              title={
                <>
                  Before you switch <span className="heading-accent">billing companies.</span>
                </>
              }
            />
          }
        >
          <BuildOnScroll className="accordion">
            <AccordionItem question="How fast do you start?" defaultOpen>
              Day-to-day billing starts the same day you sign, with a dedicated team. In parallel, our A/R team runs a
              full audit in about 2 business days, reviews the findings with you, and then starts working your backlog.
            </AccordionItem>
            <AccordionItem question="What’s in the weekly report?">
              Every denied, rejected or open claim: why it happened, what we did to get it reprocessed, its current
              status and anything we need from you. After five months we analyze all of it to show your top denial
              causes, which payers deny you most and what each code pays.
            </AccordionItem>
            <AccordionItem question="How quickly do you respond?">
              Within 1 hour during business hours, on every client message.
            </AccordionItem>
            <AccordionItem question="Will switching disrupt our cash flow?">
              No. New claims go out from day one and your existing A/R keeps being worked. In one recent case study,
              collections rose 123% in the first month.
            </AccordionItem>
            <AccordionItem question="Which software do you work in?">
              Tebra (Kareo), AdvancedMD, athenahealth, eClinicalWorks, NextGen, SimplePractice, Practice Fusion,
              DrChrono and more. We work inside your system, so your data stays yours.
            </AccordionItem>
            <AccordionItem question="How much does it cost?">
              We quote after the free audit, based on your specialty, volume and what you need. No setup surprises.
            </AccordionItem>
          </BuildOnScroll>
        </FaqSplit>
      </Container>
    </Panel>
  );
}
