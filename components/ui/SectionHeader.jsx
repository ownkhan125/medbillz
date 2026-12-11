import BuildOnScroll from "@/components/animations/BuildOnScroll";
import ParticleHeading from "@/components/animations/ParticleHeading";
import Text from "@/components/ui/Text";
import { cn } from "@/lib/cn";

/*
  Eyebrow, section title and an optional intro paragraph at the start of a panel.

  The title is a particle heading (h2) that builds while it scrolls in; the
  eyebrow and text build with <BuildOnScroll />. Colors follow the tone of the
  surrounding <Panel />. `children` (for example a button or link) are shown
  below the text and may use data-build too.
  It has its own <BuildOnScroll>, so do not put it inside another one.

  Align: "left" (default), "center", or "split" (desktop: title on the
  left, text and children on the right, so a short block fills the width).

  Usage:
    <SectionHeader
      eyebrow="Services"
      title={<>One team for the whole <span className="heading-accent">revenue cycle.</span></>}
      text="Billing, recovery and the analysis that stops the same denials coming back."
    />
*/
export default function SectionHeader({ eyebrow, title, text, align = "left", className, children }) {
  return (
    <BuildOnScroll className={cn("section-header", align !== "left" && `section-header-${align}`, className)}>
      {eyebrow && (
        <p className="eyebrow section-header-eyebrow" data-build="fill">
          {eyebrow}
        </p>
      )}
      <ParticleHeading level={2}>{title}</ParticleHeading>
      {text && (
        <Text size="lg" className="section-header-text" data-build="text">
          {text}
        </Text>
      )}
      {children}
    </BuildOnScroll>
  );
}
