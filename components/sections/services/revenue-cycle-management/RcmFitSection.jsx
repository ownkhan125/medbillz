import StatementPanel from "@/components/ui/StatementPanel";

export default function RcmFitSection() {
  return (
    <StatementPanel
      id="when-full-rcm-makes-sense"
      title={
        <>
          When full RCM <span className="heading-accent">makes sense</span>
        </>
      }
      text="Growing practices, practices with high denial rates, and practices that lost their in-house biller."
    />
  );
}
