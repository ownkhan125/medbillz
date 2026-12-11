"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  A few words that glitch once after the page loads: they jump sideways,
  split into a white and a blue copy and flicker for about half a second.
  Only two CSS variables and the opacity of this one element change, so it
  is cheap. Visitors who turned motion off see the plain text.
  Styles are in styles/animations.css.

  Usage (inside a heading):
    <GlitchText className="heading-accent" delay={1}>where every dollar went.</GlitchText>
*/

// One step every STEP seconds: [shift x in px, shift y in px, opacity].
const STEP = 0.05;
const STEPS = [
  [-4, 1, 1],
  [3, -1, 0.6],
  [-2, 0, 1],
  [5, 1, 0.8],
  [-1, -1, 1],
  [2, 0, 0.5],
  [-3, 1, 1],
  [1, 0, 0.9],
];

export default function GlitchText({ delay = 1, className, children }) {
  const textRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (context) => {
        const text = textRef.current;

        // Named, so GSAP cleans up the timeline made after the fonts load.
        const play = context.add("play", () => {
          if (!text.isConnected) return;
          const timeline = gsap.timeline({ delay });
          STEPS.forEach(([x, y, opacity], index) => {
            timeline.set(text, { "--glitch-x": `${x}px`, "--glitch-y": `${y}px`, opacity }, index * STEP);
          });
          timeline.set(text, { clearProps: "all" }, STEPS.length * STEP);
        });

        // Starts with the heading build, which also waits for the fonts.
        document.fonts.ready.then(play);
      });
    },
    { scope: textRef },
  );

  return (
    <span ref={textRef} className={cn("glitch-text", className)}>
      {children}
    </span>
  );
}
