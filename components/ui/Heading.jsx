import { cn } from "@/lib/cn";

/*
  Heading with responsive size from styles/typography.css.

  `level` sets the size and the tag (1 -> <h1>, 2 -> <h2> ...).
  `as` changes only the tag when the look and the HTML tag must differ.

  Usage:
    <Heading level={1}>Page title</Heading>
    <Heading level={2} as="h3">Looks like h2, is an h3</Heading>
*/
export default function Heading({ level = 2, as, className, children }) {
  const Tag = as || `h${level}`;

  return <Tag className={cn(`heading-${level}`, className)}>{children}</Tag>;
}
