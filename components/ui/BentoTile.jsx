import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import TiltCard from "@/components/ui/TiltCard";

/*
  A linked glass cell of a bento mosaic that tilts toward the mouse: icon,
  title and one short line.
  The title sits at the bottom, so tall and wide cells look balanced.
  The mosaic places it with className. Built with <BuildOnScroll /> around it.
  Styles are in styles/hero.css.

  Usage:
    <BentoTile icon={ChartColumn} title="Billing Analytics" href="/services/billing-analytics">
      Denial causes & code pay turned into fixes.
    </BentoTile>
*/
export default function BentoTile({ icon: Icon, title, href, className, children }) {
  return (
    <TiltCard as="link" href={href} className={cn("bento-cell", className)} data-build="frame">
      <span className="bento-cell-icon" data-build="fill">
        <Icon aria-hidden="true" />
      </span>
      <ArrowUpRight className="bento-cell-arrow" aria-hidden="true" />
      <span className="heading-5 bento-cell-title" data-build="text" data-tilt-lift>
        {title}
      </span>
      <span className="bento-cell-text" data-build="text">
        {children}
      </span>
    </TiltCard>
  );
}
