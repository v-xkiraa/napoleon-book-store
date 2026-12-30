// rows: [{ label, value }]
function SummaryRows({ rows, totalLabel, total }) {
  return (
    <>
      <dl className="summary-rows">
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      {total && (
        <p className="summary-total">
          <span>{totalLabel}</span>
          <strong>{total}</strong>
        </p>
      )}
    </>
  );
}

export default SummaryRows;
