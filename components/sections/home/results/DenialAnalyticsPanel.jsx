"use client";

import { useRef } from "react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Text from "@/components/ui/Text";
import AnalyticsCard from "@/components/sections/home/results/AnalyticsCard";
import ChartKey from "@/components/sections/home/results/ChartKey";
import CodeColumn from "@/components/sections/home/results/CodeColumn";
import MeterBar from "@/components/sections/home/results/MeterBar";
import WaffleChart from "@/components/sections/home/results/WaffleChart";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Denial analytics as a bento of four findings in different sizes.
  The charts in every card fill while the card scrolls in (--fill 0 to 1),
  and are full before the card reaches the middle of the screen.
*/
export default function DenialAnalyticsPanel() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray("[data-fill]").forEach((card) => {
          gsap.fromTo(
            card,
            { "--fill": 0 },
            {
              "--fill": 1,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "top 60%", scrub: true },
            },
          );
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <BuildOnScroll className="analytics-bento">
        <div className="analytics-lead">
          <p className="eyebrow analytics-eyebrow" data-build="fill">
            Billing analytics
          </p>
          <h3 className="heading-3" data-build="text">
            Billers who read your data like analysts.
          </h3>
          <Text data-build="text">
            Every comment in your weekly reports becomes data. After five months we turn it into a plan: what’s causing
            your denials, which payers cause the most, and what each code really pays.
          </Text>
        </div>

        <AnalyticsCard
          className="analytics-tile-causes"
          label="What causes denials"
          value="39%"
          caption="Front Desk"
          insight="4 in 10 denials started before a claim was ever built."
        >
          <div className="stack-bar" aria-hidden="true">
            <span className="stack-bar-part chart-tone-1" style={{ "--size": 39 }} />
            <span className="stack-bar-part chart-tone-2" style={{ "--size": 30 }} />
            <span className="stack-bar-part chart-tone-3" style={{ "--size": 27 }} />
            <span className="stack-bar-part chart-tone-4" style={{ "--size": 4 }} />
          </div>
          <ul className="chart-keys">
            <ChartKey tone={1} label="Front desk & eligibility" value="39%" />
            <ChartKey tone={2} label="Coding" value="30%" />
            <ChartKey tone={3} label="Credentialing" value="27%" />
            <ChartKey tone={4} label="Documentation" value="4%" />
          </ul>
        </AnalyticsCard>

        <AnalyticsCard
          className="analytics-tile-reasons"
          label="Top denial reason"
          value="27%"
          caption="Taxonomy"
          insight="Fixed once at the payer, it’s gone for every future claim."
        >
          <ul className="meter-bars">
            <MeterBar label="Taxonomy/enrollment" value="27%" amount={27} max={27} />
            <MeterBar label="Coverage/DX" value="17%" amount={17} max={27} />
            <MeterBar label="Member ID" value="16%" amount={16} max={27} />
            <MeterBar label="Modifiers" value="13%" amount={13} max={27} />
          </ul>
        </AnalyticsCard>

        <AnalyticsCard
          className="analytics-tile-codes"
          label="What each code pays"
          value="$334"
          caption="for 99204"
          insight="Spot payers paying below contract and bring real data to renegotiations."
        >
          <ul className="code-columns">
            <CodeColumn code="99204" pay="$334" amount={334} max={334} />
            <CodeColumn code="11042" pay="$250" amount={250} max={334} />
            <CodeColumn code="99203" pay="$223" amount={223} max={334} />
            <CodeColumn code="99214" pay="$209" amount={209} max={334} />
            <CodeColumn code="99213" pay="$170" amount={170} max={334} />
          </ul>
        </AnalyticsCard>

        <AnalyticsCard
          className="analytics-tile-claims"
          label="Where claims ended up"
          value="62%"
          caption="Paid & Posted"
          insight="13% written off on office direction is revenue we’d review first."
        >
          <div className="analytics-waffle">
            <WaffleChart
              parts={[
                { amount: 62, tone: 1 },
                { amount: 13, tone: 2 },
                { amount: 11, tone: 3 },
              ]}
            />
            <ul className="chart-keys">
              <ChartKey tone={1} label="Paid & posted" value="62%" />
              <ChartKey tone={2} label="Written off on office instruction" value="13%" />
              <ChartKey tone={3} label="Sent to secondary" value="11%" />
            </ul>
          </div>
        </AnalyticsCard>
      </BuildOnScroll>

      <Text size="sm" className="analytics-source">
        Figures from one de-identified Medbillz weekly report: 675 claims, 84 of them denied or rejected.
      </Text>
    </div>
  );
}
