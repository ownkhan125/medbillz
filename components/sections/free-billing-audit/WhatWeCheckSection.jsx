import AuditCheck from "@/components/ui/AuditCheck";
import AuditChecklist from "@/components/ui/AuditChecklist";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhatWeCheckSection() {
  return (
    <Panel id="what-we-check" tone="light">
      <Container>
        <SectionHeader
          title={
            <>
              What we <span className="heading-accent">check</span>
            </>
          }
        />

        <AuditChecklist className="audit-checks-wide mt-12 lg:mt-16">
          <AuditCheck title="A/R aging and what’s collectable" />
          <AuditCheck title="Rejections and denials by reason" />
          <AuditCheck title="Member IDs and eligibility" />
          <AuditCheck title="Coding (modifiers, diagnosis, CPT)" />
          <AuditCheck title="Duplicate submissions" />
          <AuditCheck title="Referring provider and taxonomy setup" />
          <AuditCheck title="Rejections nobody reworked" />
        </AuditChecklist>
      </Container>
    </Panel>
  );
}
