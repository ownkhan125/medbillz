import Button from "@/components/ui/Button";
import StatementPanel from "@/components/ui/StatementPanel";

export default function ChooseScopeSection() {
  return (
    <StatementPanel
      id="use-one-service-or-all"
      title={
        <>
          Use one service or <span className="heading-accent">all of them</span>
        </>
      }
      text="Some clients start with credentialing or an A/R cleanup and add full billing later. You choose the scope."
    >
      <Button href="/contact" variant="primary" className="w-full sm:w-auto" data-build="fill">
        Book an appointment
      </Button>
    </StatementPanel>
  );
}
