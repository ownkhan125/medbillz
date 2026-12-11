import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

/*
  A short block: the heading on the left and its paragraph (and optional
  children, such as a link or button) on the right on desktop. Without a
  paragraph it is a call-to-action band: the button sits at the right, level
  with the middle of the heading.

  Usage:
    <StatementPanel id="who-its-for" title={<>Who it’s <span className="heading-accent">for</span></>}
      text="New practices, practices adding providers..." />
*/
export default function StatementPanel({ id, tone = "accent", title, text, className, children }) {
  return (
    <Panel id={id} tone={tone} className={className}>
      <Container>
        <SectionHeader align="split" title={title} text={text} className={cn(!text && "section-header-cta")}>
          {children}
        </SectionHeader>
      </Container>
    </Panel>
  );
}
