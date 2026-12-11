import { Children, cloneElement, isValidElement } from "react";
import { cn } from "@/lib/cn";

/*
  A table on a glass card: a label on the left and what it means on the
  right. `head` holds the column titles. Fill it with <InfoRow />.
  With more than two columns each row is stacked on phones, every text
  under its column title (the rows get `head` from here).
  Each row slides in inside <BuildOnScroll />. Styles are in styles/pages.css.

  Usage:
    <InfoTable head={["Commitment", "Standard"]}>
      <InfoRow label="Billing start">The day you sign</InfoRow>
    </InfoTable>

    <InfoTable head={["", "In-house biller", "Medbillz"]}>
      <InfoRow label="Reporting" cells={["Varies", "Weekly claims report, monthly KPIs"]} />
    </InfoTable>
*/
export default function InfoTable({ head, className, children }) {
  return (
    <div className={cn("info-table glass", head.length > 2 && "info-table-wide", className)}>
      <table>
        <thead>
          <tr data-build="fill">
            {head.map((title, index) => (
              <th key={index} scope="col">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Children.map(children, (row) => (isValidElement(row) ? cloneElement(row, { head }) : row))}
        </tbody>
      </table>
    </div>
  );
}
