import { Check } from "lucide-react";

/*
  One point of <PointCard />: a small round icon (a tick by default), an
  optional bold `label` and the text.

  Usage:
    <PointItem>Defined responsibilities for claim review and payer follow-up.</PointItem>
    <PointItem icon={CircleAlert} label="Taxonomy:">Provider taxonomy not consistently registered.</PointItem>
*/
export default function PointItem({ icon: Icon = Check, label, className, children }) {
  return (
    <li className={className} data-build="fill">
      <Icon className="side-list-icon" aria-hidden="true" />
      <p>
        {label && <strong>{label}</strong>}
        {label && " "}
        {children}
      </p>
    </li>
  );
}
