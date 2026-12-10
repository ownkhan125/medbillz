import { cn } from "@/lib/cn";

/*
  A 10 x 10 grid of squares: one square per percent. `parts` are the shares
  in order, each with a tone (1 to 4, see .chart-tone-*); the remaining
  squares stay dim. The squares light up one by one with the card's --fill.

  Usage:
    <WaffleChart parts={[{ amount: 62, tone: 1 }, { amount: 13, tone: 2 }]} />
*/
const SQUARES = 100;

export default function WaffleChart({ parts, className }) {
  const tones = parts.flatMap((part) => Array.from({ length: part.amount }, () => part.tone));

  return (
    <div className={cn("waffle-chart", className)} aria-hidden="true">
      {Array.from({ length: SQUARES }, (_, index) => (
        <span
          key={index}
          className={cn("waffle-square", tones[index] && `chart-tone-${tones[index]}`)}
          style={{ "--i": index }}
        />
      ))}
    </div>
  );
}
