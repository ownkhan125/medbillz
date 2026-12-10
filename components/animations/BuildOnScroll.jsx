"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Builds a block in steps when it comes on screen:

    1. "frame": a thin lime line draws around the card while the card fades in.
    2. "fill":  small parts (icons, badges, buttons) slide in.
    3. "text":  text is revealed line by line from behind a mask.
    4. "pop":   numbers and stats pop up at the end.

  Mark children with data-build. One element can have more than one step.
  The "before" look of each step is in styles/animations.css.

  Every card (frame) builds on its own, with everything inside it, when it
  reaches the screen. Marked elements outside a card build on their own too.
  So a grid of cards builds row by row instead of in one long sequence.

  play="scroll": each part starts when it reaches the screen (default).
  play="load":   everything plays once, in order, after the page loads (hero).

  Speed: splitting text into lines measures the page, which is slow. So every
  part is prepared (text split, animation made) ahead of time, while the
  browser is idle after the page loads. Scrolling then only plays it.

  Usage:
    <BuildOnScroll className="grid gap-6">
      <div className="bento-card" data-build="frame">
        <h3 className="heading-5" data-build="text">Title</h3>
        <span className="badge" data-build="fill">New</span>
      </div>
    </BuildOnScroll>
*/

const FRAME = '[data-build~="frame"]';

// Timing: "start early, finish fast". A part starts as soon as its top enters
// the screen and every step takes 0.4-0.5s, so text is readable long before
// it reaches the middle of the screen. A very fast scroller can still outrun
// that, so a part that is still building when its top passes SCROLL_FINISH
// jumps straight to its finished look.
const SCROLL_START = "top 95%";
const SCROLL_FINISH = "top 70%";
const SCROLL_PART_STEP = 0.04;

// play="load": start times in seconds. Loose parts go first, one after
// another, and the cards follow in a quick wave. The whole build takes about 1s.
const LOAD_LOOSE_STEP = 0.05;
const LOAD_FRAMES_AT = 0.12;
const LOAD_FRAME_STEP = 0.03;

export default function BuildOnScroll({ play = "scroll", as: Tag = "div", className, children }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (context) => {
        const root = rootRef.current;
        const splits = [];
        const timelines = new Map();
        const played = new Set();
        let idleId;

        // A "part" builds on its own: a card with everything inside it,
        // or a marked element that is not inside a card.
        const frames = gsap.utils.toArray(FRAME, root);
        const loose = gsap.utils
          .toArray("[data-build]", root)
          .filter((element) => !element.matches(FRAME) && !element.parentElement.closest(FRAME));

        // Makes the paused timeline of one part (once). Named, so GSAP cleans up
        // the animations it makes later (after the fonts load or when idle).
        const preparePart = context.add("preparePart", (part) => {
          if (timelines.has(part)) return timelines.get(part);
          const isFrame = part.matches(FRAME);
          const find = (step) => {
            if (isFrame) return gsap.utils.toArray(`[data-build~="${step}"]`, part);
            return part.matches(`[data-build~="${step}"]`) ? [part] : [];
          };
          const texts = find("text");
          const partSplits = texts.map((element) => SplitText.create(element, { type: "lines", mask: "lines" }));
          splits.push(...partSplits);

          const timeline = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
            // Give the text back to the browser so it wraps again on resize.
            onComplete: () => partSplits.forEach((split) => split.revert()),
          });
          timelines.set(part, timeline);
          const start = isFrame ? 0.1 : 0;

          if (isFrame) {
            timeline
              .to(part, { opacity: 1, translate: "0 0", duration: 0.4 }, 0)
              .to(part, { "--draw": 1, duration: 0.4, ease: "power2.inOut" }, 0)
              .to(part, { "--frame-line": 0, duration: 0.25, ease: "power1.out" }, 0.45);
          }

          const fills = find("fill");
          if (fills.length) {
            timeline.to(fills, { opacity: 1, translate: "0 0", duration: 0.4, stagger: 0.03 }, start);
          }

          if (texts.length) {
            gsap.set(texts, { visibility: "visible" });
            const lines = partSplits.flatMap((split) => split.lines);
            timeline.from(lines, { yPercent: 110, duration: 0.45, stagger: 0.03 }, start);
          }

          const pops = find("pop");
          if (pops.length) {
            timeline.to(pops, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)", stagger: 0.04 }, start + 0.1);
          }

          // Read every start value now (end, then back to the start without
          // events), so playing it later does not measure the page.
          timeline.progress(1, true).progress(0, true);
          return timeline;
        });

        // Plays a part once (the batch can fire after a fast scroller forced the end).
        function playPart(part, delay) {
          if (played.has(part)) return;
          played.add(part);
          preparePart(part).delay(delay).restart(true);
        }

        // Prepares the parts while the browser has nothing else to do: as many
        // as fit in the idle time, or one at a time where there is no idle API.
        function prepareWhenIdle(queue) {
          if (!queue.length) return;
          const whenIdle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 50));
          idleId = whenIdle((deadline) => {
            do preparePart(queue.shift());
            while (queue.length && deadline?.timeRemaining() > 4);
            prepareWhenIdle(queue);
          });
        }

        // Text is split after the fonts load, so the lines match the real wrap.
        const startBuild = context.add("startBuild", () => {
          if (!root.isConnected) return;

          if (play === "load") {
            loose.forEach((part, index) => playPart(part, index * LOAD_LOOSE_STEP));
            frames.forEach((part, index) => playPart(part, LOAD_FRAMES_AT + index * LOAD_FRAME_STEP));
            return;
          }

          // Parts that reach the screen together build one after another, top to bottom.
          const parts = [...frames, ...loose].sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
          );
          ScrollTrigger.batch(parts, {
            start: SCROLL_START,
            once: true,
            onEnter: (batch) => batch.forEach((part, index) => playPart(part, index * SCROLL_PART_STEP)),
          });
          parts.forEach((part) => {
            ScrollTrigger.create({
              trigger: part,
              start: SCROLL_FINISH,
              once: true,
              onEnter: () => {
                played.add(part);
                preparePart(part).progress(1);
              },
            });
          });
          prepareWhenIdle([...parts]);
        });

        document.fonts.ready.then(startBuild);

        return () => {
          (window.cancelIdleCallback ?? clearTimeout)(idleId);
          splits.forEach((split) => split.revert());
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <Tag ref={rootRef} className={className}>
      {children}
    </Tag>
  );
}
