import AuditCheck from "@/components/ui/AuditCheck";
import AuditChecklist from "@/components/ui/AuditChecklist";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function OnboardingChecklistSection() {
  return (
    <Panel id="onboarding-checklist" tone="light">
      <Container>
        <SectionHeader
          title={
            <>
              Your onboarding <span className="heading-accent">checklist</span>
            </>
          }
        />

        <AuditChecklist className="audit-checks-wide mt-12 lg:mt-16">
          <AuditCheck title="Practice details: legal name, Tax ID, group NPI, service and billing addresses" />
          <AuditCheck title="Provider list with individual NPIs, taxonomy codes and credentialing status by payer" />
          <AuditCheck title="Payer list, contracts and fee schedules" />
          <AuditCheck title="Logins: EHR/practice management software, clearinghouse, payer portals (e.g. Availity)" />
          <AuditCheck title="ERA and EFT enrollment details" />
          <AuditCheck title="Current A/R aging report and the last 90 days of denials, if available" />
          <AuditCheck title="Main contact and escalation contact at the practice" />
        </AuditChecklist>
      </Container>
    </Panel>
  );
}
