import { cn } from "@/lib/cn";

/*
  Three soft, blurred brand-color shapes behind a glass section, so the
  glass blur has something to show. Put it as the first child of a <Panel />.
  Styles are in styles/glass.css.

  Usage:
    <Panel id="services">
      <GlassBlobs />
      <Container>...</Container>
    </Panel>
*/
export default function GlassBlobs({ className }) {
  return (
    <div className={cn("glass-blobs", className)} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
