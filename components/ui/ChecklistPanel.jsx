import AuditChecklist from "@/components/ui/AuditChecklist";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

/*
  A panel with a heading and the navy check board: every <AuditCheck />
  ticks in while it scrolls in, in two columns on desktop.

  Usage:
    <ChecklistPanel id="whats-included" title={<>What’s <span className="heading-accent">included</span></>}>
      <AuditCheck title="Payment posting (ERA and manual EOBs)" />
    </ChecklistPanel>
*/
export default function ChecklistPanel({ id, tone = "light", title, text, className, children }) {
  return (
    <Panel id={id} tone={tone} className={className}>
      <Container>
        <SectionHeader title={title} text={text} />
        <AuditChecklist className="audit-checks-wide mt-12 lg:mt-16">{children}</AuditChecklist>
      </Container>
    </Panel>
  );
}
