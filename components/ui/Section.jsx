import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";

/*
  A page section with standard vertical spacing.
  Content is already wrapped in <Container />.

  Usage:
    <Section id="hero">...</Section>
    <Section className="bg-surface">...</Section>
*/
export default function Section({ id, className, children }) {
  return (
    <section id={id} className={cn("section", className)}>
      <Container>{children}</Container>
    </section>
  );
}
