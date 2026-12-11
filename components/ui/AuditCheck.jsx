import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  One check of the free audit list: a round tick, a title and an optional
  short description. <AuditChecklist /> ticks it in while it scrolls in.
  Styles are in styles/audit.css.

  Usage:
    <AuditCheck title="Member ID verification">
      Claims rejected for wrong or outdated insurance IDs
    </AuditCheck>
*/
export default function AuditCheck({ title, className, children }) {
  return (
    <li className={cn("audit-check", className)}>
      <span className="audit-check-mark" aria-hidden="true">
        <span className="audit-check-fill" />
        <Check className="audit-check-icon" strokeWidth={3} />
      </span>
      <div className="audit-check-body">
        <p className="audit-check-title">{title}</p>
        {children && <p className="audit-check-text">{children}</p>}
      </div>
    </li>
  );
}
