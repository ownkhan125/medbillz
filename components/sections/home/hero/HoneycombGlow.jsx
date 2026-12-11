"use client";

import { useEffect, useRef } from "react";

/*
  Makes the borders of the hero honeycomb glow softly, one area after the
  other. Two areas of bright lines fade in and out in turn; only their
  opacity changes, so it costs almost nothing. It pauses off screen and is
  not shown to visitors who turned motion off. Styles are in styles/hero.css.

  Usage (first child of the hero panel):
    <HoneycombGlow />
*/
export default function HoneycombGlow() {
  const rootRef = useRef(null);

  useEffect(() => {
    const glow = rootRef.current;
    const observer = new IntersectionObserver(([entry]) =>
      glow.classList.toggle("is-offscreen", !entry.isIntersecting),
    );
    observer.observe(glow);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={rootRef} className="hero-honeycomb-glow" aria-hidden="true">
      <span>
        <span />
      </span>
      <span>
        <span />
      </span>
    </span>
  );
}
