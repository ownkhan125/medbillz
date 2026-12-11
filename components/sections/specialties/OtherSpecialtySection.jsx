import Button from "@/components/ui/Button";
import StatementPanel from "@/components/ui/StatementPanel";

export default function OtherSpecialtySection() {
  return (
    <StatementPanel
      id="dont-see-your-specialty"
      title={
        <>
          Don’t see your <span className="heading-accent">specialty?</span>
        </>
      }
    >
      <Button href="/contact" variant="primary" className="w-full sm:w-auto" data-build="fill">
        Talk to a specialist
      </Button>
    </StatementPanel>
  );
}
