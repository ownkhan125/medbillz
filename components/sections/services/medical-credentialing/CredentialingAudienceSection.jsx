import StatementPanel from "@/components/ui/StatementPanel";

export default function CredentialingAudienceSection() {
  return (
    <StatementPanel
      id="who-its-for"
      title={
        <>
          Who it’s <span className="heading-accent">for</span>
        </>
      }
      text="New practices, practices adding providers, providers moving states, and groups with lapsed enrollments."
    />
  );
}
