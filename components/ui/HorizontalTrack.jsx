"use client";

import { Children, useRef } from "react";
import { gsap, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  A row of wide cards that moves from right to left while the visitor scrolls.
  On big screens the track stops (pins), centred below the fixed header, until
  the last card is in view. A thin bar under the cards shows how far along it is.
  On small screens, or with reduced motion, the cards stack (or scroll sideways)
  without any animation.
  Each child becomes one item. Styles are in styles/track.css.

  Usage:
    <HorizontalTrack className="mt-12">
      <CaseStudyCard ... />
      <CaseStudyCard ... />
    </HorizontalTrack>
*/
export default function HorizontalTrack({ className, children }) {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const root = rootRef.current;
        const rail = railRef.current;
        // How far the rail must move so its last card ends in view.
        const distance = () => Math.max(0, rail.offsetWidth - root.clientWidth);

        if (distance() <= 0) return;

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              // Pins with the cards centred in the space below the fixed header.
              start: () => `center center+=${getHeaderHeight() / 2}`,
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          })
          .to(rail, { x: () => -distance() }, 0)
          .fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1 }, 0);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("h-track", className)}>
      <div ref={railRef} className="h-track-rail">
        {Children.map(children, (child) => (
          <div className="h-track-item">{child}</div>
        ))}
      </div>
      <div className="h-track-bar" aria-hidden="true">
        <div ref={progressRef} className="h-track-progress" />
      </div>
    </div>
  );
}
