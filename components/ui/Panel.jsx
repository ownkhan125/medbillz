import { cn } from "@/lib/cn";

/*
  A big rounded panel: one "card" of the home page deck (see <StackDeck />).

  Full width, rounded top corners, generous padding. Put a <Container /> inside
  for the page width. `tone` sets the background and maps the color roles
  (heading, foreground, muted, border) to fit it, so text, <Heading />, <Text />
  and Tailwind classes such as text-muted adapt by themselves.

  Tones: "light" (page background + paper texture), "surface" (white),
         "dark" (inverse navy), "accent" (lime, use once on the page).

  Usage:
    <Panel id="services" tone="light">
      <Container>...</Container>
    </Panel>
    <Panel as="div" tone="dark" className="pb-0">...</Panel>
*/
const toneClasses = {
  light: "panel-light",
  surface: "panel-surface",
  dark: "panel-dark",
  accent: "panel-accent",
};

export default function Panel({ as: Tag = "section", id, tone = "light", className, children, ...props }) {
  return (
    <Tag id={id} className={cn("panel", toneClasses[tone], className)} data-panel {...props}>
      {children}
      <span className="panel-shade" aria-hidden="true" />
    </Tag>
  );
}
