import { cn } from "@/lib/cn";

/*
  An endless row of items that slides to the left (logos, badges).
  The items are shown twice so the loop never has a gap.
  Hovering pauses it. Styles are in styles/animations.css.

  Usage:
    <Marquee label="Software we work in">
      <span>Item one</span>
      <span>Item two</span>
    </Marquee>
*/
export default function Marquee({ label, className, children }) {
  return (
    <div className={cn("marquee", className)} role="region" aria-label={label}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
