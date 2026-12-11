import StatementPanel from "@/components/ui/StatementPanel";

export default function CodingAuditsSection() {
  return (
    <StatementPanel
      id="coding-audits"
      title={
        <>
          Coding <span className="heading-accent">audits</span>
        </>
      }
      text="We review a sample of your recent claims against the documentation and show you where you’re under- or over-coding, with the dollar impact."
    />
  );
}
