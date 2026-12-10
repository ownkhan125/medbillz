import { cn } from "@/lib/cn";

/*
  A result card that lights up when the case study timeline reaches its month.
  Until then it is shown dimmed. `popAt` is the month number on the timeline,
  starting at 0 (January).

  Usage:
    <StatPop value="+123%" popAt={2}>First-month jump ($90,250 → $201,209)</StatPop>
*/
export default function StatPop({ value, popAt, className, children }) {
  return (
    <div className={cn("stat-pop", className)} data-pop-at={popAt}>
      <span className="stat-pop-value">{value}</span>
      <span className="stat-pop-label">{children}</span>
    </div>
  );
}
