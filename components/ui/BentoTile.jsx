import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  A linked cell of a bento mosaic: icon, title and one short line.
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
    <Link href={href} className={cn("bento-cell", className)} data-build="frame">
      <span className="bento-cell-icon" data-build="fill">
        <Icon aria-hidden="true" />
      </span>
      <ArrowUpRight className="bento-cell-arrow" aria-hidden="true" />
      <span className="heading-5 bento-cell-title" data-build="text">
        {title}
      </span>
      <span className="bento-cell-text" data-build="text">
        {children}
      </span>
    </Link>
  );
}
