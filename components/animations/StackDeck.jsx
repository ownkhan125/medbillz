"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  MOTION_OK,
  getHeaderHeight,
} from "@/lib/gsap";

/*
  Turns the <Panel />s inside it into a deck of cards.

  On big screens each new panel slides up over the previous one. The previous
  panel stops (pins) and gently scales down and darkens until it is fully
  covered. A tall panel is first scrolled through completely: it stops when
  its bottom reaches the bottom of the screen. A short panel stops below the
  fixed header.

  Pins inside a panel (timeline, horizontal track, split-screen headings) always
  finish first: the panel waits for them before it stops. Create inner pins
  directly in useGSAP (not later), so their spacing is measured first.

  Small screens and reduced motion: no pins, the panels simply overlap a little
  at the top (styles/panels.css).

  Usage (app/page.js):
    <StackDeck>
      <HeroSection />     // each section renders a <Panel> as its root
      <ResultsSection />
    </StackDeck>
*/

// How the covered panel looks at the end: a bit smaller and darker.
const COVERED_SCALE = 0.94;
const COVERED_SHADE = 0.35;

// Position of an element from the top of the scrolling content, in px.
// offsetTop ignores transforms, so pins and the smooth scroller do not change it.
function pageTop(element) {
  let top = 0;
  for (let node = element; node; node = node.offsetParent)
    top += node.offsetTop;
  return top;
}

export default function StackDeck({ className, children }) {
  const deckRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const panels = gsap.utils.toArray("[data-panel]", deckRef.current);

        panels.slice(0, -1).forEach((panel, index) => {
          const next = panels[index + 1];
          const visibleHeight = () => window.innerHeight - getHeaderHeight();

          // Scroll position where the panel stops.
          function stackStart() {
            const top = pageTop(panel);
            const height = panel.offsetHeight;
            let start =
              height > visibleHeight()
                ? top + height - window.innerHeight
                : top - getHeaderHeight();

            // Wait for every pin inside this panel to finish.
            ScrollTrigger.getAll().forEach((trigger) => {
              if (
                trigger.pin &&
                trigger.pin !== panel &&
                panel.contains(trigger.pin)
              ) {
                start = Math.max(start, trigger.end);
              }
            });
            return start;
          }

          // Scroll position where the next panel covers it (its top reaches the header).
          const stackEnd = () =>
            Math.max(stackStart() + 1, pageTop(next) - getHeaderHeight());

          const shade = panel.querySelector(":scope > .panel-shade");
          const cover = gsap
            .timeline()
            .fromTo(
              shade,
              { opacity: 0 },
              { opacity: COVERED_SHADE, ease: "none" },
              0,
            )
            .fromTo(
              panel,
              { scale: 1 },
              {
                scale: COVERED_SCALE,
                ease: "none",
                // Scale around the middle of the part that is on screen.
                transformOrigin: () => {
                  const height = panel.offsetHeight;
                  return `50% ${Math.max(height / 2, height - visibleHeight() / 2)}px`;
                },
              },
              0,
            );

          ScrollTrigger.create({
            trigger: panel,
            start: stackStart,
            end: stackEnd,
            pin: true,
            pinSpacing: false,
            animation: cover,
            scrub: true,
            // Only while it is covered: own GPU layer (no repaint per frame) and
            // the shade layer shown.
            onToggle: (self) =>
              panel.classList.toggle("is-stacking", self.isActive),
            invalidateOnRefresh: true,
            // Refresh after the pins inside the panels, so their spacing is known.
            refreshPriority: -1,
          });
        });
      });
    },
    { scope: deckRef },
  );

  return (
    <div ref={deckRef} className={cn("stack-deck", className)}>
      {children}
    </div>
  );
}
