import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/cn";

/*
  A glass card with an icon, a short title and a paragraph, for a grid of
  points (for example "What Sets Us Apart"). It tilts toward the mouse and
  builds on its own inside <BuildOnScroll />. Styles are in styles/pages.css.

  Usage:
    <FeatureCard icon={FileText} title="Transparency by design">
      Every client gets a detailed weekly claims report.
    </FeatureCard>
*/
export default function FeatureCard({ icon: Icon, title, className, children }) {
  return (
    <TiltCard as="article" className={cn("feature-card", className)} data-build="frame">
      <span className="feature-card-icon" data-build="fill">
        <Icon aria-hidden="true" />
      </span>
      <h3 className="heading-5" data-build="text" data-tilt-lift>
        {title}
      </h3>
      <p className="body-text feature-card-text" data-build="text">
        {children}
      </p>
    </TiltCard>
  );
}
