"use client";

import { useRef } from "react";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import ReportRow from "@/components/sections/home/results/ReportRow";
import { getChapterTop } from "@/lib/getChapterTop";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Sample weekly A/R report as a split screen. On big screens the heading,
  text and button stay (pin) on the left while the claim rows build in one by
  one on the right. The row in the reading line (60% of the screen) is marked.
*/
export default function WeeklyReportPanel() {
  const rootRef = useRef(null);
  const asideRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray("[data-report-row]").forEach((row) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 60%",
            end: "bottom 60%",
            toggleClass: "is-current",
          });
        });
      });

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        ScrollTrigger.create({
          trigger: asideRef.current,
          start: () => `top top+=${getChapterTop()}`,
          endTrigger: listRef.current,
          // Release when the last row's bottom meets the bottom of the pinned column.
          end: () => `bottom top+=${getChapterTop() + asideRef.current.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="weekly">
      <div ref={asideRef} className="weekly-aside">
        <BuildOnScroll className="weekly-intro">
          <p className="eyebrow weekly-eyebrow" data-build="fill">
            Weekly reporting
          </p>
          <h3 className="heading-3" data-build="text">
            Every week, a report that answers “where is my money?”
          </h3>
          <Text data-build="text">
            Most billing companies send totals. We send the claim-level story straight from the ERA or payer portal.
          </Text>
          <Button href="/resources/sample-weekly-billing-report" variant="inverse" data-build="fill">
            Download Sample Report
          </Button>
          <Text size="sm" className="weekly-footnote" data-build="text">
            Rows from a real Medbillz report, with patient and payer details removed.
          </Text>
        </BuildOnScroll>
      </div>

      <div ref={listRef} className="weekly-sheet">
        <div className="weekly-head" aria-hidden="true">
          <span>Claim & CPT</span>
          <span>What happened & what we did</span>
          <span className="weekly-head-result">
            <span>Balance</span>
            <span>Status</span>
          </span>
        </div>

        <BuildOnScroll as="ol" className="weekly-rows">
          <ReportRow claim="CLM-10418" cpt="99214" status="Resubmitted" tone="progress" balance="$182.74">
            Rejected: provider taxonomy not on file with state Medicaid. Fixed taxonomy in Tebra and resubmitted.
          </ReportRow>
          <ReportRow claim="CLM-10422" cpt="11042" status="Paid & posted" tone="paid" balance="$259.17">
            Denied as bundled. Appended modifier 58 and resubmitted. Processed and paid; payment posted.
          </ReportRow>
          <ReportRow claim="CLM-10437" cpt="99213" status="Response required" tone="action" balance="$170.45">
            Denied: referral absent. Need PCP name and NPI for this member to resubmit.
          </ReportRow>
          <ReportRow claim="CLM-10441" cpt="20550" status="Resubmitted" tone="progress" balance="$96.10">
            Rejected: member ID not valid. Got correct ID from front desk, updated and resubmitted.
          </ReportRow>
          <ReportRow claim="CLM-10450" cpt="11721" status="Response required" tone="action" balance="$89.24">
            Denied: coverage guidelines not met for reported diagnosis. Need corrected DX or direction.
          </ReportRow>
          <ReportRow claim="CLM-10463" cpt="99204" status="Sent to secondary" tone="progress" balance="$334.25">
            Paid by primary per ERA. Remaining balance transferred to secondary insurance.
          </ReportRow>
          <ReportRow claim="CLM-10470" cpt="11056" status="Paid & posted" tone="paid" balance="$164.95">
            Denied: needs medical records. Pulled records from Tebra, sent through Availity. Paid; payment posted.
          </ReportRow>
        </BuildOnScroll>
      </div>
    </div>
  );
}
