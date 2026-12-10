import { cn } from "@/lib/cn";

/*
  Centers content and limits its width.

  Sizes: "default" (1600px), "narrow" (960px, for text pages).

  Usage:
    <Container>...</Container>
    <Container size="narrow">...</Container>
    <Container className="flex items-center">...</Container>
*/
const sizeClasses = {
  default: "",
  narrow: "site-container-narrow",
};

export default function Container({ size = "default", className, children }) {
  return (
    <div className={cn("site-container", sizeClasses[size], className)}>
      {children}
    </div>
  );
}
