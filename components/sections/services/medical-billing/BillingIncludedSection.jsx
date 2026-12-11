import AuditCheck from "@/components/ui/AuditCheck";
import ChecklistPanel from "@/components/ui/ChecklistPanel";

export default function BillingIncludedSection() {
  return (
    <ChecklistPanel
      id="whats-included"
      title={
        <>
          What’s <span className="heading-accent">included</span>
        </>
      }
    >
      <AuditCheck title="Charge entry and claim scrubbing before submission" />
      <AuditCheck title="Electronic claim submission to commercial, Medicare and Medicaid payers" />
      <AuditCheck title="Payment posting (ERA and manual EOBs)" />
      <AuditCheck title="Rejection and denial follow-up" />
      <AuditCheck title="Patient statements and balance follow-up" />
      <AuditCheck title="Weekly claims report and monthly KPI review" />
    </ChecklistPanel>
  );
}
