import { cn } from "@/lib/cn";

/*
  One month on the case study timeline: a label and a small wave of bars.
  The bars are as tall as the month's collections, compared to the best month.
  <CaseStudyPanel /> reads data-amount and data-label while you scroll.

  Usage:
    <TimelineMonth label="Mar" note="Medbillz" amount={201209} />
*/

// The best month (July). Every other month is drawn relative to it.
const PEAK_AMOUNT = 539454;
const BARS_PER_MONTH = 12;

export default function TimelineMonth({ label, note, amount, className }) {
  const isPrevious = note === "Previous";
  const height = amount / PEAK_AMOUNT;

  return (
    <div
      className={cn("timeline-month", isPrevious && "timeline-month-previous", className)}
      data-month
      data-amount={amount}
      data-label={`${label} (${note})`}
    >
      <span className="timeline-month-label">{label}</span>
      <span className="timeline-wave" aria-hidden="true">
        {Array.from({ length: BARS_PER_MONTH }, (_, index) => (
          <span key={index} style={{ height: `${waveHeight(index, amount) * height}%` }} />
        ))}
      </span>
    </div>
  );
}

// A fixed wave pattern, so the bars look like a sound wave but never change.
// Rounded, so the server and every browser give the exact same number.
function waveHeight(index, amount) {
  return Math.round((0.35 + 0.65 * Math.abs(Math.sin(index * 1.7 + amount))) * 100);
}
