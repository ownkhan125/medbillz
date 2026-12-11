import AuditCheck from "@/components/ui/AuditCheck";
import ChecklistPanel from "@/components/ui/ChecklistPanel";

export default function AssistantTasksSection() {
  return (
    <ChecklistPanel
      id="what-our-virtual-assistants-handle"
      title={
        <>
          What our virtual assistants <span className="heading-accent">handle</span>
        </>
      }
    >
      <AuditCheck title="Answering calls and scheduling appointments" />
      <AuditCheck title="Patient intake and demographic entry" />
      <AuditCheck title="Insurance verification and authorization requests" />
      <AuditCheck title="Appointment reminders and recall lists" />
      <AuditCheck title="Inbox, fax and referral management" />
    </ChecklistPanel>
  );
}
