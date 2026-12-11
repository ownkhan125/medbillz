"use client";

import { useRef } from "react";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import StatPop from "@/components/sections/home/results/StatPop";
import TimelineMonth from "@/components/sections/home/results/TimelineMonth";
import { getChapterTop } from "@/lib/getChapterTop";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Case study with a scroll-driven timeline (Jan to Oct).

  While you scroll, a playhead moves over the months, the counter counts the
  collections up and the dimmed result cards light up when their month is
  reached. On big screens, when the whole block fits on the screen, it stops
  (pins) below the chapter index while the timeline plays. Otherwise it plays
  while the monitor scrolls up, and is finished before it reaches the middle.

  Usage:
    <CaseStudyPanel />
*/
export default function CaseStudyPanel({ className }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, large: "(min-width: 1024px)" }, (context) => {
        if (!context.conditions.motion) return;

        const root = rootRef.current;
        const months = gsap.utils.toArray("[data-month]");
        const amounts = months.map((month) => Number(month.dataset.amount));
        const stats = gsap.utils.toArray("[data-pop-at]");
        const counter = root.querySelector("[data-counter]");
        const monthLabel = root.querySelector("[data-month-label]");
        const playhead = root.querySelector("[data-playhead]");
        const monitor = root.querySelector("[data-monitor]");

        function update(progress) {
          const position = progress * (months.length - 1);
          const index = Math.round(position);
          const from = Math.floor(position);
          const to = Math.min(from + 1, months.length - 1);
          const amount = gsap.utils.interpolate(amounts[from], amounts[to], position - from);

          // Set on the playhead itself (not the track), and text only when it
          // changes, so a scroll frame restyles as little as possible.
          playhead.style.setProperty("--playhead", (position + 0.5) / months.length);
          const text = `${Math.round(amount).toLocaleString("en-US")}`;
          if (counter.textContent !== text) counter.textContent = text;
          if (monthLabel.textContent !== months[index].dataset.label) monthLabel.textContent = months[index].dataset.label;
          months.forEach((month, i) => {
            month.classList.toggle("is-past", i < index);
            month.classList.toggle("is-current", i === index);
          });

          // Cards pop to full when their month is reached, and dim again on the way back.
          stats.forEach((stat) => {
            const show = index >= Number(stat.dataset.popAt);
            if (show === (stat.dataset.shown === "true")) return;
            stat.dataset.shown = show;
            if (show) {
              gsap.fromTo(
                stat,
                { scale: 0.94 },
                { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.5)", overwrite: true },
              );
            } else {
              gsap.to(stat, { opacity: 0.25, scale: 1, duration: 0.25, ease: "power2.in", overwrite: true });
            }
          });
        }

        update(0);

        // Pin only when the whole block fits below the chapter index.
        const pinned = context.conditions.large && root.offsetHeight + getChapterTop() + 16 <= window.innerHeight;
        ScrollTrigger.create({
          ...(pinned
            ? {
                trigger: root,
                start: () => `top top+=${getChapterTop()}`,
                end: "+=150%",
                pin: true,
                invalidateOnRefresh: true,
              }
            : { trigger: monitor, start: "top 85%", end: "bottom 55%" }),
          onUpdate: (self) => update(self.progress),
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={className}>
      <div className="case-study-grid">
        <div className="case-study-copy">
          <p className="eyebrow case-study-eyebrow">Case study · Independent practice</p>
          <h3 className="heading-3">From $88K a month to $539K a month.</h3>
          <Text>
            An independent multi-specialty practice came to us with rejected claims piling up and no clear picture of
            its A/R. We audited, fixed the front end, worked the backlog and reported every week. Within five months,
            its best month brought in more than six times its old average.
          </Text>
          <div className="case-study-finding glass">
            <p className="heading-5">What the audit found:</p>
            <Text size="sm">
              On one day, 685 of 714 claims (96%) had been rejected. Another day, all 66 were rejected for member ID
              errors. $2.8M sat in unresolved claims. The practice thought its billing was running.
            </Text>
          </div>
          <Button href="/resources" variant="accent" className="w-full sm:w-auto">
            Read the full case study
          </Button>
        </div>

        <div className="case-monitor glass" data-monitor>
          <div className="case-monitor-head">
            <span className="eyebrow">Monthly Collections</span>
            <span className="case-monitor-month" data-month-label>
              Jul (Peak)
            </span>
          </div>
          <p className="case-monitor-counter" data-counter>
            $539,454
          </p>
          <div className="case-monitor-stats">
            <StatPop value="+123%" popAt={2}>
              First-month jump ($90,250 → $201,209)
            </StatPop>
            <StatPop value="$2.5M" popAt={4}>
              Denied claims resolved by 12-person team
            </StatPop>
            <StatPop value="6.1×" popAt={6}>
              Peak month collections ($539,454 vs $87,839 old avg)
            </StatPop>
            <StatPop value="$3.3M" popAt={9}>
              Collected in first 8 months with Medbillz
            </StatPop>
          </div>
        </div>
      </div>

      <div className="case-timeline">
        <span className="case-timeline-playhead" aria-hidden="true" data-playhead />
        <TimelineMonth label="Jan" note="Previous" amount={85428} />
        <TimelineMonth label="Feb" note="Previous" amount={90249} />
        <TimelineMonth label="Mar" note="Medbillz" amount={201209} />
        <TimelineMonth label="Apr" note="Medbillz" amount={235850} />
        <TimelineMonth label="May" note="Medbillz" amount={406328} />
        <TimelineMonth label="Jun" note="Medbillz" amount={468358} />
        <TimelineMonth label="Jul" note="Peak" amount={539454} />
        <TimelineMonth label="Aug" note="Medbillz" amount={456763} />
        <TimelineMonth label="Sep" note="Medbillz" amount={504135} />
        <TimelineMonth label="Oct" note="Medbillz" amount={488150} />
      </div>
      <p className="small-text case-timeline-caption">Monthly Collections (Jan–Feb previous, Mar–Oct Medbillz) · Peak: 6.1×</p>
    </div>
  );
}
