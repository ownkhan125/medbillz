/*
  GSAP setup for the whole site.

  Every animation component imports GSAP from here, so the plugins are
  registered once and in one place.

  Usage:
    import { gsap, ScrollTrigger, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";
*/
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

// ScrollSmoother moves a pinned block with a transform on every frame. While it
// is pinned, .is-pinned (styles/animations.css) gives it its own GPU layer, so
// the page around it is not repainted each frame (that made scrolling stutter).
// A trigger with its own onToggle (StackDeck) does this itself.
ScrollTrigger.defaults({
  onToggle: (self) => self.pin?.classList.toggle("is-pinned", self.isActive),
});

// Animations only run when the visitor has not asked for reduced motion.
// The same media query hides the "before" states in styles/animations.css.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Height of the fixed header in px, read from --header-height (styles/layout.css).
// Pinned blocks start below the header: start: () => `top top+=${getHeaderHeight()}`.
export function getHeaderHeight() {
  const root = getComputedStyle(document.documentElement);
  const value = root.getPropertyValue("--header-height").trim();
  const number = parseFloat(value) || 0;
  return value.endsWith("rem") ? number * parseFloat(root.fontSize) : number;
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, useGSAP };
