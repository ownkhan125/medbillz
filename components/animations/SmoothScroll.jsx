"use client";

import { ScrollSmoother, ScrollTrigger, useGSAP, MOTION_OK, gsap } from "@/lib/gsap";

/*
  Smooth scrolling for the whole page (GSAP ScrollSmoother).

  Wraps everything that scrolls. Fixed elements (the header) must stay
  outside of it, because the content inside is moved with transforms.

  Usage (app/layout.js):
    <Header />
    <SmoothScroll>
      <main>{children}</main>
      <Footer />
    </SmoothScroll>
*/
export default function SmoothScroll({ children }) {
  useGSAP(() => {
    // Mobile browsers resize the viewport when the address bar hides.
    // Ignoring it stops ScrollTrigger from recalculating while scrolling.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
        // Touch screens keep their native scroll; it feels better and costs less.
        smoothTouch: false,
      });

      return () => smoother.kill();
    });
  });

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
