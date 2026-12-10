"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";

/*
  Split screen: an `aside` (heading, text, link) on the left and numbered
  steps on a vertical line on the right.

  While you scroll, the line draws down in lime. When it reaches a step's
  bullet, that step's number, title and text pop up. On desktop the aside
  stays pinned below the header until the last step has passed.
  Small screens: aside on top, steps below. Reduced motion: everything shown.
  Styles are in styles/process.css.

  Usage:
    <StepFlow aside={<SectionHeader eyebrow="How we work" title="Signed today, billing today." />}>
      <StepItem number="01" title="Sign up" label="Day 0">You sign and we send a short checklist.</StepItem>
      <StepItem number="02" title="Billing starts" label="Day 0">A dedicated team starts the same day.</StepItem>
    </StepFlow>
*/

// A bullet becomes active when it reaches this height of the screen.
const ACTIVE_AT = "85%";
const SETTLE_AT = "65%";

export default function StepFlow({ aside, className, children }) {
  const rootRef = useRef(null);
  const asideRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(
    () => {
      const list = listRef.current;
      const steps = gsap.utils.toArray(".process-step", list);
      if (!steps.length) return;

      // Centre of each bullet from the top of the list, in px. offsetTop
      // ignores transforms, so the scaling panel deck does not change it.
      let centres = [];

      function measure() {
        centres = steps.map((step) => {
          const bullet = step.querySelector(".process-step-bullet");
          return step.offsetTop + bullet.offsetTop + bullet.offsetHeight / 2;
        });
        list.style.setProperty("--line-start", `${centres[0]}px`);
        list.style.setProperty("--line-length", `${centres.at(-1) - centres[0]}px`);
      }

      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(list);

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          list,
          { "--line": 0 },
          {
            "--line": 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: () => `top+=${centres[0]} ${ACTIVE_AT}`,
              end: () => `top+=${centres.at(-1)} ${ACTIVE_AT}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
            // Uses the same progress as the line, so a step pops up
            // exactly when the line reaches its bullet.
            onUpdate() {
              const progress = this.progress();
              const length = centres.at(-1) - centres[0] || 1;
              steps.forEach((step, index) => {
                const mark = (centres[index] - centres[0]) / length;
                step.classList.toggle("is-active", progress > 0 && progress >= mark - 0.005);
              });
            },
          },
        );

        // A fast scroller can outrun the pop-up. Past SETTLE_AT the step skips
        // its transition, so text in the upper part of the screen is never half shown.
        steps.forEach((step) => {
          ScrollTrigger.create({ trigger: step, start: `top ${SETTLE_AT}`, toggleClass: "is-settled" });
        });

        return () => steps.forEach((step) => step.classList.remove("is-active"));
      });

      // Desktop: keep the aside below the header while the steps scroll by.
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const offset = () => getHeaderHeight() + 32;
        // An aside taller than the screen is not pinned, so nothing is cut off.
        if (asideRef.current.offsetHeight > window.innerHeight - offset()) return;

        ScrollTrigger.create({
          trigger: asideRef.current,
          start: () => `top top+=${offset()}`,
          endTrigger: list,
          // Release when the list's bottom meets the aside's bottom.
          end: () => `bottom top+=${offset() + asideRef.current.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });

      return () => observer.disconnect();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("process-split", className)}>
      <div ref={asideRef} className="process-aside">
        {aside}
      </div>
      <ol ref={listRef} className="process-steps">
        {children}
      </ol>
    </div>
  );
}
