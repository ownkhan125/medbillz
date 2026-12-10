import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import TiltCard from "@/components/ui/TiltCard";

/*
  One wide glass case study card (tilts toward the mouse) for the more results track: specialty and title on
  the left, the short story and link on the right, the result numbers in a
  strip along the bottom. Put the numbers in `stats` with <Stat data-build="pop" />.
  Builds with the <BuildOnScroll> around the track. Styles are in styles/track.css.

  Usage:
    <CaseStudyCard specialty="Orthopedic surgery" title="$2.3M in denied claims" href="/resources"
      stats={<Stat value="100%" data-build="pop">Open claims worked</Stat>}>
      An orthopedic surgeon brought us in for A/R management only.
    </CaseStudyCard>
*/
export default function CaseStudyCard({ specialty, title, href, stats, className, children }) {
  return (
    <TiltCard as="article" className={cn("result-card", className)} data-build="frame">
      <div className="result-card-head">
        <p className="eyebrow result-card-specialty" data-build="fill">
          {specialty}
        </p>
        <h3 className="result-card-title" data-build="text" data-tilt-lift>
          {title}
        </h3>
      </div>
      <div className="result-card-story">
        <p className="body-text" data-build="text">
          {children}
        </p>
        <Link href={href} className="result-card-link" data-build="fill">
          Read the case study
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="result-card-stats">{stats}</div>
    </TiltCard>
  );
}
