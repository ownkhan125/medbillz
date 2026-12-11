import AuditCheck from "@/components/ui/AuditCheck";
import ChecklistPanel from "@/components/ui/ChecklistPanel";

export default function CredentialingIncludedSection() {
  return (
    <ChecklistPanel
      id="whats-included"
      title={
        <>
          What’s <span className="heading-accent">included</span>
        </>
      }
    >
      <AuditCheck title="CAQH profile setup and quarterly re-attestation" />
      <AuditCheck title="NPI, PECOS (Medicare) and state Medicaid enrollment" />
      <AuditCheck title="Commercial payer applications and contracting follow-up" />
      <AuditCheck title="Group and individual enrollment, new locations and ownership changes" />
      <AuditCheck title="Revalidation and recredentialing reminders" />
      <AuditCheck title="A per-provider status tracker shared with you" />
    </ChecklistPanel>
  );
}
