import { cn } from "@/lib/cn";

/*
  One step inside <StepFlow />: a bullet on the line, a big number, the title
  with an optional small `label` (for example when it happens) and the
  text (optional: a short step can be its title alone).

  Usage:
    <StepItem number="01" title="Sign up" label="Day 0">You sign and we send a short checklist.</StepItem>
*/
export default function StepItem({ number, title, label, className, children }) {
  return (
    <li className={cn("process-step", className)}>
      <span className="process-step-bullet" aria-hidden="true" />
      <span className="process-step-number">{number}</span>
      <div className="process-step-body">
        <h3 className="heading-4 process-step-title">
          {title}
          {label && " "}
          {label && <span className="process-step-label">{label}</span>}
        </h3>
        {children && <p className="body-text process-step-text">{children}</p>}
      </div>
    </li>
  );
}
