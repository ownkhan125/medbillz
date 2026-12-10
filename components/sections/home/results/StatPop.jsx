import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/cn";

/*
  A result card that lights up when the case study timeline reaches its month.
  Until then it is shown dimmed. The card itself is a tilting glass card.
  `popAt` is the month number on the timeline, starting at 0 (January).

  Usage:
    <StatPop value="+123%" popAt={2}>First-month jump ($90,250 → $201,209)</StatPop>
*/
export default function StatPop({ value, popAt, className, children }) {
  return (
    <div className={cn("stat-pop", className)} data-pop-at={popAt}>
      <TiltCard className="stat-pop-card">
        <span className="stat-pop-value" data-tilt-lift>
          {value}
        </span>
        <span className="stat-pop-label">{children}</span>
      </TiltCard>
    </div>
  );
}
