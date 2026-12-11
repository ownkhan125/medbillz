/*
  One row of <InfoTable />: the label (row heading) and its text.
  In a table with more columns, give the texts as `cells` instead.
  `head` (the column titles) is passed in by <InfoTable />.

  Usage:
    <InfoRow label="Response time">Within 1 hour during business hours</InfoRow>
    <InfoRow label="Reporting" cells={["Varies", "Weekly claims report, monthly KPIs"]} />
*/
export default function InfoRow({ label, cells, head, className, children }) {
  return (
    <tr className={className} data-build="fill">
      <th scope="row">{label}</th>
      {cells ? (
        cells.map((cell, index) => (
          <td key={index} data-label={head?.[index + 1]}>
            {cell}
          </td>
        ))
      ) : (
        <td>{children}</td>
      )}
    </tr>
  );
}
