import { cn } from "@/lib/cn";

/*
  One column in the "what each code pays" chart: the payment on top, a bar as
  high as `amount` compared to `max`, and the CPT code below. The bar grows
  with the card's --fill while it scrolls in.

  Usage:
    <CodeColumn code="99204" pay="$334" amount={334} max={334} />
*/
export default function CodeColumn({ code, pay, amount, max, className }) {
  return (
    <li className={cn("code-column", className)}>
      <span className="code-column-pay">{pay}</span>
      <span className="code-column-track" aria-hidden="true">
        <span className="code-column-bar" style={{ "--size": amount / max }} />
      </span>
      <span className="code-column-code">{code}</span>
    </li>
  );
}
