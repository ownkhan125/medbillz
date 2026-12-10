import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/cn";

/*
  One finding in the denial analytics bento, on a tilting glass card:
  label, big figure, a small chart (children) and what we would tell the
  practice.
  The chart parts fill with --fill (0 to 1), set by <DenialAnalyticsPanel />
  while the card scrolls in.

  Usage:
    <AnalyticsCard label="What causes denials" value="39%" caption="Front Desk"
      insight="4 in 10 denials started before a claim was ever built.">
      <MeterBar label="Coding" value="30%" amount={30} max={39} />
    </AnalyticsCard>
*/
export default function AnalyticsCard({ label, value, caption, insight, className, children }) {
  return (
    <TiltCard as="article" className={cn("analytics-tile", className)} data-build="frame" data-fill>
      <p className="eyebrow" data-build="fill">
        {label}
      </p>
      <p className="analytics-figure" data-build="pop" data-tilt-lift>
        {value} <span className="analytics-figure-caption">{caption}</span>
      </p>
      <div className="analytics-chart">{children}</div>
      <p className="analytics-note" data-build="text">
        <strong>What we’d tell you:</strong> {insight}
      </p>
    </TiltCard>
  );
}
