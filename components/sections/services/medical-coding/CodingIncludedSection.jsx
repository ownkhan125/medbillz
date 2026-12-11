import AuditCheck from "@/components/ui/AuditCheck";
import ChecklistPanel from "@/components/ui/ChecklistPanel";

export default function CodingIncludedSection() {
  return (
    <ChecklistPanel
      id="whats-included"
      title={
        <>
          What’s <span className="heading-accent">included</span>
        </>
      }
    >
      <AuditCheck title="Professional fee coding (E/M, procedures, modifiers)" />
      <AuditCheck title="ICD-10-CM diagnosis coding to support medical necessity" />
      <AuditCheck title="HCPCS coding for supplies, drugs and injections" />
      <AuditCheck title="Coding audits and documentation feedback for providers" />
      <AuditCheck title="Payer-specific edits (NCCI, LCDs) checked before submission" />
    </ChecklistPanel>
  );
}
