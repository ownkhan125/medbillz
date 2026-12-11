import BuildOnScroll from "@/components/animations/BuildOnScroll";
import ParticleHeading from "@/components/animations/ParticleHeading";
import Container from "@/components/ui/Container";
import HoneycombGlow from "@/components/ui/HoneycombGlow";
import Panel from "@/components/ui/Panel";
import { cn } from "@/lib/cn";

/*
  The first panel of an inner page: the same navy mesh, honeycomb and glow as
  the home hero, with a particle page title (h1) that builds on load.
  End the title with <GlitchText className="heading-accent"> for the green,
  glitching words. `eyebrow` is a small label above the title. `children` (text, buttons) go under the title. `media`
  (a photo or video) is shown on the right on desktop, under the text on
  smaller screens. Add the page path to HeaderFrame, so the header is clear
  over it. Styles are in styles/hero.css and styles/pages.css.

  Usage:
    <PageHero
      title={<>Our <GlitchText className="heading-accent">Story</GlitchText></>}
      media={<figure data-build="frame">...</figure>}
    >
      <Text size="lg" className="hero-lead" data-build="text">...</Text>
    </PageHero>
*/
export default function PageHero({ eyebrow, title, media, className, children }) {
  return (
    <Panel id="hero" tone="dark" className={cn("hero-panel page-hero", className)}>
      <HoneycombGlow />
      <Container>
        <BuildOnScroll play="load">
          <div className={media ? "hero-grid" : "page-hero-single"}>
            <div className="hero-copy">
              {eyebrow && (
                <p className="eyebrow" data-build="fill">
                  {eyebrow}
                </p>
              )}
              <ParticleHeading level={1} play="load">
                {title}
              </ParticleHeading>
              {children}
            </div>
            {media && <div className="page-hero-media">{media}</div>}
          </div>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
