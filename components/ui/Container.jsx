import { cn } from "@/lib/cn";

/*
  Centers content and limits its width.

  Usage:
    <Container>...</Container>
    <Container className="flex items-center">...</Container>
*/
export default function Container({ className, children }) {
  return <div className={cn("site-container", className)}>{children}</div>;
}
