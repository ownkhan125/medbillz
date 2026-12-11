import StatementPanel from "@/components/ui/StatementPanel";
import Text from "@/components/ui/Text";

export default function CleanupSection() {
  return (
    <StatementPanel
      id="cleanup-or-ongoing"
      title={
        <>
          A one-time cleanup <span className="heading-accent">or ongoing</span>
        </>
      }
      text="Bring us in for an A/R cleanup project, or have us work denials every week as part of full billing."
    >
      <Text size="lg" className="section-header-text font-semibold" data-build="text">
        One orthopedic surgeon brought us in for A/R only: $2.3M in denied claims, cleared in 2 months.
      </Text>
    </StatementPanel>
  );
}
