import { cn } from "@/lib/cn";

/*
  A navy glass card that stands out next to a list: an optional lime `eyebrow`, an
  optional big `figure` (a number that pops in) and the text.
  It builds on its own inside <BuildOnScroll />. Styles are in styles/pages.css.

  Usage:
    <CalloutCard eyebrow="Reported achievement" figure="$2.5M">in claims resolved over five months</CalloutCard>
*/
export default function CalloutCard({ eyebrow, figure, className, children }) {
  return (
    <div className={cn("side-card side-card-dark glass callout-card", className)} data-build="frame">
      {eyebrow && (
        <p className="eyebrow side-card-eyebrow" data-build="fill">
          {eyebrow}
        </p>
      )}
      {figure && (
        <p className="callout-figure" data-build="pop">
          {figure}
        </p>
      )}
      <p className="body-text side-card-text" data-build="text">
        {children}
      </p>
    </div>
  );
}
