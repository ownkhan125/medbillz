"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CHAPTER_GAP, getChapterTop } from "@/lib/getChapterTop";
import { gsap, ScrollTrigger, ScrollSmoother, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";

/*
  The chapters of the results panel with a small chapter index on top.

  The index shows which chapter is on screen (and how far you are in it) and
  scrolls to a chapter on click. On big screens it stays (pins) below the
  header until the last chapter has passed.
  Every chapter in `children` is an element with data-chapter and the id
  used in `chapters`.

  Usage:
    <ResultsChapters chapters={[{ id: "case-study", label: "Client Case Study (6.1×)" }]}>
      <div id="case-study" data-chapter>...</div>
    </ResultsChapters>
*/
export default function ResultsChapters({ chapters, className, children }) {
  const rootRef = useRef(null);
  const indexRef = useRef(null);
  const bodyRef = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const links = gsap.utils.toArray("[data-chapter-link]");

      // The chapter in the middle of the screen is the active one.
      gsap.utils.toArray("[data-chapter]", bodyRef.current).forEach((chapter, index) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && setActive(index),
          onUpdate: (self) => links[index]?.style.setProperty("--progress", self.progress.toFixed(3)),
        });
      });

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const top = () => getHeaderHeight() + CHAPTER_GAP;
        ScrollTrigger.create({
          trigger: indexRef.current,
          start: () => `top top+=${top()}`,
          endTrigger: bodyRef.current,
          end: () => `bottom top+=${top() + indexRef.current.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });
    },
    { scope: rootRef },
  );

  function goToChapter(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();

    const offset = getChapterTop();
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(target, true, `top ${offset}px`);
      return;
    }
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "auto",
    });
  }

  return (
    <div ref={rootRef} className={cn("results-chapters", className)}>
      <nav ref={indexRef} className="chapter-index" data-chapter-index>
        <ol className="chapter-index-list">
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className={cn("chapter-link", active === index && "is-active")}
                aria-current={active === index ? "true" : undefined}
                data-chapter-link
                onClick={(event) => goToChapter(event, chapter.id)}
              >
                {chapter.label}
                <span className="chapter-link-progress" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div ref={bodyRef} className="results-chapters-body">
        {children}
      </div>
    </div>
  );
}
