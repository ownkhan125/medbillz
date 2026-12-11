import BuildOnScroll from "@/components/animations/BuildOnScroll";
import AuditCheck from "@/components/sections/home/audit/AuditCheck";
import AuditChecklist from "@/components/sections/home/audit/AuditChecklist";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AuditSection() {
  return (
    <Panel id="free-audit" tone="accent">
      <Container className="audit-layout">
        <div className="audit-intro">
          <SectionHeader
            eyebrow="Free billing audit"
            title={
              <>
                Think your billing is fine? <span className="heading-accent">Let us check.</span>
              </>
            }
            text="Many of our clients thought so too. Give us read access and in about 2 business days you get your current A/R, what’s stuck and why, and what your collections should look like."
          />

          <BuildOnScroll className="audit-cta">
            <Button href="/free-billing-audit" variant="primary" className="w-full sm:w-auto" data-build="fill">
              Request your free audit
            </Button>
            <p className="audit-note" data-build="fill">
              No contract · Signed BAA before touching patient data
            </p>
          </BuildOnScroll>
        </div>

        <AuditChecklist className="audit-board">
          <AuditCheck title="Member ID verification">Claims rejected for wrong or outdated insurance IDs</AuditCheck>
          <AuditCheck title="Coding & modifier checks">Missing modifiers, invalid diagnosis codes, wrong CPTs</AuditCheck>
          <AuditCheck title="Taxonomy registry">Providers not registered correctly with payers</AuditCheck>
          <AuditCheck title="Duplicate claim audits">The same claim resubmitted without a fix, denied again</AuditCheck>
          <AuditCheck title="Unworked backlog tally">Rejections nobody corrected, inflating your A/R</AuditCheck>
          <AuditCheck title="1-hour response SLA" />
        </AuditChecklist>
      </Container>
    </Panel>
  );
}
