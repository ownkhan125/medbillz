import { cn } from "@/lib/cn";

/*
  One legend line of a chart: a color swatch, the label and the value.
  `tone` (1 to 4) matches the chart part it belongs to (.chart-tone-1 ... 4).

  Usage:
    <ChartKey tone={1} label="Front desk & eligibility" value="39%" />
*/
export default function ChartKey({ tone, label, value, className }) {
  return (
    <li className={cn("chart-key", className)}>
      <span className={cn("chart-key-swatch", `chart-tone-${tone}`)} aria-hidden="true" />
      <span className="chart-key-label">{label}</span>
      <span className="chart-key-value">{value}</span>
    </li>
  );
}
