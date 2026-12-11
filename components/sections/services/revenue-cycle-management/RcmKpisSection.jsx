import AuditCheck from "@/components/ui/AuditCheck";
import ChecklistPanel from "@/components/ui/ChecklistPanel";

export default function RcmKpisSection() {
  return (
    <ChecklistPanel
      id="the-kpis-we-report-on"
      tone="surface"
      title={
        <>
          The KPIs we <span className="heading-accent">report on</span>
        </>
      }
    >
      <AuditCheck title="Days in A/R" />
      <AuditCheck title="First-pass clean claim rate" />
      <AuditCheck title="Denial rate by payer and reason" />
      <AuditCheck title="Net collection rate" />
      <AuditCheck title="A/R over 90 days" />
    </ChecklistPanel>
  );
}
