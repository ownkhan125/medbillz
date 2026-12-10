import { cn } from "@/lib/cn";

/*
  Paragraph text with sizes from styles/typography.css.

  Sizes: "lg" (intro text), "base" (default), "sm" (small notes).

  Usage:
    <Text>Normal paragraph</Text>
    <Text size="lg">Intro paragraph under a heading</Text>
    <Text data-build="text">Revealed line by line by <BuildOnScroll /></Text>
*/
const sizeClasses = {
  lg: "lead-text",
  base: "body-text",
  sm: "small-text",
};

export default function Text({ size = "base", className, children, ...props }) {
  return (
    <p className={cn(sizeClasses[size], className)} {...props}>
      {children}
    </p>
  );
}
