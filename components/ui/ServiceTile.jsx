import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/cn";

/*
  One tile of the services bento mosaic: icon, eyebrow (optional), title, text and a
  "Learn more" link (only with `href`), on a tilting glass card. Styles are in styles/services.css.

  size: "small" (1 cell), "tall" (2 rows), "large" (2 columns x 2 rows).
  tone: "surface" (white card), "muted" (soft fill), "primary" (navy).
  from: side the tile flies in from on scroll, read by <ServiceMosaic />:
        "left", "right" or "bottom".

  Usage:
    <ServiceTile icon={FileText} eyebrow="Daily submissions" title="Medical Billing"
      href="/services/medical-billing-management" size="tall" tone="muted" from="right">
      Clean claims out daily, every payer followed up, every payment posted.
    </ServiceTile>
*/
const sizeClasses = {
  small: "service-tile-small",
  tall: "service-tile-tall",
  large: "service-tile-large",
};

const toneClasses = {
  surface: "",
  muted: "service-tile-muted",
  primary: "service-tile-primary",
};

export default function ServiceTile({
  icon: Icon,
  eyebrow,
  title,
  href,
  size = "small",
  tone = "surface",
  from = "bottom",
  className,
  children,
}) {
  return (
    <article className={cn("service-tile", sizeClasses[size], toneClasses[tone], className)} data-fly={from}>
      <TiltCard className="service-tile-card">
        <div className="service-tile-top">
          <span className="service-tile-icon">
            <Icon aria-hidden="true" />
          </span>
          {eyebrow && <p className="eyebrow service-tile-eyebrow">{eyebrow}</p>}
        </div>

        <div className="service-tile-body">
          <h3 className={size === "large" ? "heading-3" : "heading-5"} data-tilt-lift>
            {title}
          </h3>
          <p className={cn("service-tile-text", size === "large" ? "body-text" : "small-text")}>{children}</p>
          {href && (
            <Link href={href} className="service-tile-link">
              Learn more
              <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </TiltCard>
    </article>
  );
}
