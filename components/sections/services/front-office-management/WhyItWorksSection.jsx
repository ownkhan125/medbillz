import StatementPanel from "@/components/ui/StatementPanel";

export default function WhyItWorksSection() {
  return (
    <StatementPanel
      id="why-it-works"
      title={
        <>
          Why it <span className="heading-accent">works</span>
        </>
      }
      text="Trained in medical front office workflows and HIPAA, supervised by Medbillz, and working alongside the billing team so front-end errors are caught early."
    />
  );
}
