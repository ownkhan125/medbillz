import { cn } from "@/lib/cn";

/*
  A glass card with an optional title and a list of <PointItem />s.
  tone: "light" (white glass) or "dark" (navy glass).
  It builds on its own inside <BuildOnScroll />. Styles are in styles/pages.css.

  Usage:
    <PointCard title="Before">
      <PointItem icon={Minus}>Inconsistent billing workflows</PointItem>
    </PointCard>
*/
export default function PointCard({ title, tone = "light", className, children }) {
  return (
    <div className={cn("side-card glass", tone === "dark" && "side-card-dark", className)} data-build="frame">
      {title && (
        <h3 className="heading-4" data-build="text">
          {title}
        </h3>
      )}
      <ul className="side-list">{children}</ul>
    </div>
  );
}
