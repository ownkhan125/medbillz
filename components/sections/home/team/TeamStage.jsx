"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, getHeaderHeight } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  Team stage: a list of big names on the left and one photo frame on the right.

  On big screens the stage stops (pins) below the header. While the visitor
  scrolls, one person after another becomes active: their name lights up,
  the photo crossfades and their bio opens. Every person gets an equal part
  of the scroll distance.
  Small screens and reduced motion: a plain list, every photo and bio visible.
  Children are <TeamMember />s. Styles are in styles/people.css.

  Usage:
    <TeamStage>
      <TeamMember ... />
      <TeamMember ... />
    </TeamStage>
*/

// Scroll distance for each person, as a share of the screen height.
const SCROLL_PER_PERSON = 0.6;

export default function TeamStage({ className, children }) {
  const stageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const people = gsap.utils.toArray("[data-person]", stageRef.current);
        let current = -1;

        const activate = (index) => {
          if (index === current) return;
          current = index;
          people.forEach((person, i) => {
            person.dataset.active = String(i === index);
          });
        };
        activate(0);

        ScrollTrigger.create({
          trigger: stageRef.current,
          // Pins with the stage centred in the space below the fixed header.
          start: () => `center center+=${getHeaderHeight() / 2}`,
          end: () => `+=${window.innerHeight * SCROLL_PER_PERSON * people.length}`,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => activate(Math.min(people.length - 1, Math.floor(self.progress * people.length))),
        });

        return () => {
          people.forEach((person) => {
            delete person.dataset.active;
          });
        };
      });
    },
    { scope: stageRef },
  );

  return (
    <div ref={stageRef} className={cn("team-stage", className)}>
      <div className="team-frame" aria-hidden="true" data-build="fill" />
      <div className="team-list">{children}</div>
    </div>
  );
}
