const LABELS = { id: "PASS ID", name: "STUDENT", dept: "DEPARTMENT", reason: "REASON", outTime: "OUT TIME", status: "STATUS", exitedAt: "EXIT TIME" };
const ICONS = { Approved: "✔", Pending: "◔", Rejected: "✖", Completed: "⇥" };

export default function RequestsTable({ rows, title, columns, onViewAll, onOpen, renderAction }) {
  const heads = renderAction ? [...columns, "action"] : columns;
  return (
    <div className="card">
      <div className="ch">
        <h3>{title}</h3>
        {onViewAll && <button className="btn" onClick={onViewAll}>View All</button>}
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>{heads.map((k) => <th key={k}>{k === "action" ? "ACTION" : LABELS[k]}</th>)}</tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={heads.length} style={{ textAlign: "center", color: "var(--muted)" }}>No passes found</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r.id}>
                {columns.map((k) =>
                  k === "id" ? (
                    <td key={k} className="id"><button className="link" onClick={() => onOpen && onOpen(r)}>{r.id}</button></td>
                  ) : k === "status" ? (
                    <td key={k}><span className={`st ${r.status}`}>{ICONS[r.status]} {r.status}</span></td>
                  ) : (
                    <td key={k}>{r[k] || "—"}</td>
                  )
                )}
                {renderAction && <td>{renderAction(r)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
