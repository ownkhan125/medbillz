import AccordionItem from "@/components/ui/AccordionItem";
import FaqPanel from "@/components/ui/FaqPanel";

export default function SwitchingSection() {
  return (
    <FaqPanel
      id="switching-and-getting-started"
      title={
        <>
          Switching and <span className="heading-accent">getting started</span>
        </>
      }
    >
      <AccordionItem question="How long does onboarding take?" defaultOpen>
        Billing starts the day you sign. Our A/R audit takes about 2 business days once we have your checklist and
        logins.
      </AccordionItem>
      <AccordionItem question="Will I lose revenue while switching?" defaultOpen>
        We plan the handoff so new claims keep going out and existing A/R keeps being worked.
      </AccordionItem>
      <AccordionItem question="Which EHR and practice management systems do you work with?" defaultOpen>
        Tebra (Kareo), AdvancedMD, athenahealth, eClinicalWorks, NextGen, Practice Fusion, SimplePractice, DrChrono,
        CareCloud, ModMed, Epic, Office Ally, CollaborateMD, TherapyNotes and WebPT.
      </AccordionItem>
      <AccordionItem question="Can you help a brand-new practice?" defaultOpen>
        Yes. We handle credentialing and payer enrollment, set up billing and start submitting claims once you’re
        enrolled.
      </AccordionItem>
    </FaqPanel>
  );
}
