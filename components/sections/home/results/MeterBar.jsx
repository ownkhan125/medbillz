import { cn } from "@/lib/cn";

/*
  A labelled bar in an analytics card. The bar is `amount` compared to `max`
  and fills with the card's --fill while it scrolls in.

  Usage:
    <MeterBar label="Coverage/DX" value="17%" amount={17} max={27} />
*/
export default function MeterBar({ label, value, amount, max, className }) {
  return (
    <li className={cn("meter-bar", className)}>
      <span className="meter-bar-label">{label}</span>
      <span className="meter-bar-value">{value}</span>
      <span className="meter-bar-track" aria-hidden="true">
        <span className="meter-bar-fill" style={{ "--size": amount / max }} />
      </span>
    </li>
  );
}
