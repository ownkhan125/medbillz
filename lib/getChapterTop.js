import { getHeaderHeight } from "@/lib/gsap";

/*
  Space between the fixed header and the pinned chapter index of the results
  panel, in px. The index pins at this distance below the header.
*/
export const CHAPTER_GAP = 16;

/*
  Where a pinned block inside a results chapter starts, in px from the top of
  the screen: below the header and below the pinned chapter index
  (the element with data-chapter-index).

  Usage:
    ScrollTrigger.create({ start: () => `top top+=${getChapterTop()}`, pin: true });
*/
export function getChapterTop() {
  const index = document.querySelector("[data-chapter-index]");
  const indexHeight = index ? index.offsetHeight + CHAPTER_GAP : 0;
  return getHeaderHeight() + CHAPTER_GAP + indexHeight;
}
