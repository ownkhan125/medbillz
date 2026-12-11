import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/cn";

/*
  A small glass card: an optional small label (a number or a word), a title
  and a short text, for a
  grid of points (specialties, guides, findings). It tilts toward the mouse
  and builds on its own inside <BuildOnScroll />. Put the cards in a
  .topic-grid. Styles are in styles/pages.css.

  Usage:
    <TopicCard title="Nephrology">ESRD capitation, dialysis & CKD care</TopicCard>
    <TopicCard label="01" title="Member ID and insurance information">Validate member identifiers...</TopicCard>
*/
export default function TopicCard({ label, title, className, children }) {
  return (
    <TiltCard as="article" className={cn("topic-card", className)} data-build="frame">
      {label && (
        <span className="topic-card-label" data-build="fill">
          {label}
        </span>
      )}
      <h3 className="heading-5" data-build="text" data-tilt-lift>
        {title}
      </h3>
      {children && (
        <p className="small-text topic-card-text" data-build="text">
          {children}
        </p>
      )}
    </TiltCard>
  );
}
