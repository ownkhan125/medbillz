"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  FAQ split screen: the heading (aside) stays pinned on the left while the
  questions scroll past on the right. Only on large screens with motion on;
  otherwise the heading simply sits above the questions.
  Styles are in styles/audit.css.

  Usage:
    <FaqSplit aside={<SectionHeader title="..." />}>
      <BuildOnScroll className="accordion">...</BuildOnScroll>
    </FaqSplit>
*/
export default function FaqSplit({ aside, className, children }) {
  const rootRef = useRef(null);
  const asideRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const offset = () => getHeaderHeight() + 32;

        ScrollTrigger.create({
          trigger: asideRef.current,
          start: () => `top top+=${offset()}`,
          endTrigger: listRef.current,
          // Release when the bottom of the questions meets the bottom of the heading.
          end: () => `bottom top+=${offset() + asideRef.current.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        // Opening or closing a question changes the list height: measure again.
        const refresh = gsap.delayedCall(0.4, () => ScrollTrigger.refresh()).pause();
        let height = listRef.current.offsetHeight;
        const observer = new ResizeObserver(() => {
          if (listRef.current.offsetHeight === height) return;
          height = listRef.current.offsetHeight;
          refresh.restart(true);
        });
        observer.observe(listRef.current);

        return () => {
          observer.disconnect();
          refresh.kill();
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("faq-split", className)}>
      <div ref={asideRef} className="faq-aside">
        {aside}
      </div>
      <div ref={listRef}>
        {children}
      </div>
    </div>
  );
}
