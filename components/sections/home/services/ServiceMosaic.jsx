"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  Bento mosaic of the services. Every tile flies in from its own side
  (data-fly on <ServiceTile />), scrubbed with the scroll: it starts when the
  tile's top enters the screen and is finished when it reaches 55% of the
  screen. The "before" look is in styles/services.css.

  Usage:
    <ServiceMosaic className="mt-12">
      <ServiceTile ... from="left" />
    </ServiceMosaic>
*/
export default function ServiceMosaic({ className, children }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray("[data-fly]", rootRef.current).forEach((tile) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: tile, start: "top bottom", end: "top 55%", scrub: true },
            })
            .to(tile, { opacity: 1, duration: 0.5, ease: "none" }, 0)
            .to(tile, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: "power2.out" }, 0);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("service-mosaic", className)}>
      {children}
    </div>
  );
}
