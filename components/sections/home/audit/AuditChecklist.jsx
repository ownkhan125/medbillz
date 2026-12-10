"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  The list of free audit checks. While the list scrolls in, every
  <AuditCheck /> ticks in on its own, so they tick one after another:
  the circle fills, the tick draws and the text comes to full strength.
  Each tick is finished by the time its row reaches 70% of the screen.
  The "before" look is in styles/audit.css (reduced motion: all ticked).

  Usage:
    <AuditChecklist>
      <AuditCheck title="Member ID verification" />
    </AuditChecklist>
*/
export default function AuditChecklist({ className, children }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray(".audit-check", rootRef.current).forEach((check) => {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: check, start: "top 95%", end: "top 70%", scrub: true },
            })
            .to(check.querySelector(".audit-check-body"), { opacity: 1, duration: 0.6 }, 0)
            .to(check.querySelector(".audit-check-fill"), { scale: 1, duration: 0.5 }, 0)
            .to(check.querySelector(".audit-check-icon path"), { strokeDashoffset: 0, duration: 0.5 }, 0.4);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <ul ref={rootRef} className={cn("audit-checks glass", className)}>
      {children}
    </ul>
  );
}
