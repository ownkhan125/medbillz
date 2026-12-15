"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

// ms without scrolling before the row moves again (the smooth scroller keeps
// moving the page for about a second after the wheel stops).
const RESUME_AFTER_SCROLL = 1200;

/*
  An endless row of items that slides to the left (logos, badges).
  The items are shown twice so the loop never has a gap.
  Hovering pauses it, and so does scrolling it off screen (it then costs
  nothing while the visitor reads other sections). It also pauses while the
  page is scrolling: a moving row under its fade mask made the browser redraw
  every logo on each scroll frame (lag in the hero). The row is slow, so the
  short pause does not show. Styles are in styles/animations.css.

  Usage:
    <Marquee label="Software we work in">
      <span>Item one</span>
      <span>Item two</span>
    </Marquee>
*/
export default function Marquee({ label, className, children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const marquee = rootRef.current;
    const observer = new IntersectionObserver(([entry]) =>
      marquee.classList.toggle("is-offscreen", !entry.isIntersecting),
    );
    observer.observe(marquee);

    let timer;
    function pauseWhileScrolling() {
      marquee.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => marquee.classList.remove("is-scrolling"), RESUME_AFTER_SCROLL);
    }
    window.addEventListener("scroll", pauseWhileScrolling, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pauseWhileScrolling);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("marquee", className)} role="region" aria-label={label}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
