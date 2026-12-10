import { cn } from "@/lib/cn";

/*
  One claim in the sample weekly report: claim and CPT, what happened,
  status and balance. Builds in when it scrolls in (inside <BuildOnScroll />).

  Tones (status badge): "paid", "progress", "action".

  Usage:
    <ReportRow claim="CLM-10418" cpt="99214" status="Resubmitted" tone="progress" balance="$182.74">
      Rejected: provider taxonomy not on file with state Medicaid.
    </ReportRow>
*/
const toneClasses = {
  paid: "claim-status-paid",
  progress: "claim-status-progress",
  action: "claim-status-action",
};

export default function ReportRow({ claim, cpt, status, tone, balance, className, children }) {
  return (
    <li className={cn("weekly-row", className)} data-build="frame" data-report-row>
      <p className="weekly-row-claim" data-build="fill">
        <span className="weekly-row-id">{claim}</span>
        <span className="weekly-row-cpt">CPT {cpt}</span>
      </p>
      <p className="weekly-row-note" data-build="text">
        {children}
      </p>
      <div className="weekly-row-result">
        <span className="weekly-row-balance" data-build="pop">
          {balance}
        </span>
        <span className={cn("claim-status", toneClasses[tone])} data-build="fill">
          {status}
        </span>
      </div>
    </li>
  );
}
