import { cn } from "@/lib/cn";

/*
  A big number with a short label under it.
  Styles are in styles/track.css. Other attributes (data-build) are passed on.

  Usage:
    <Stat value="98%">Prior A/R recovered</Stat>
    <Stat value="12×" data-build="pop">First month jump</Stat>
*/
export default function Stat({ value, className, children, ...props }) {
  return (
    <div className={cn("stat", className)} {...props}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{children}</span>
    </div>
  );
}
