import { departments } from "../data";

export default function ReportsPage({ requests }) {
  const total = requests.length || 1;
  const by = (k, v) => requests.filter((r) => r[k] === v).length;
  const bars = [
    ["Pending", by("status", "Pending"), "#e08a12"],
    ["Approved", by("status", "Approved"), "#1f8f3a"],
    ["Rejected", by("status", "Rejected"), "#d03a3a"],
    ["Completed", by("status", "Completed"), "#6a35c2"],
    ...departments.map((d) => [d, by("dept", d), "#1a4fd6"]),
  ];
  return (
    <div className="card">
      <h3 style={{ marginBottom: 6 }}>Reports</h3>
      <p className="t" style={{ marginTop: 0 }}>Total requests: {requests.length}</p>
      {bars.map(([label, n, c]) => (
        <div className="rbar" key={label}>
          <span>{label}</span>
          <div className="track"><div style={{ width: `${(n / total) * 100}%`, background: c }} /></div>
          <b>{n}</b>
        </div>
      ))}
    </div>
  );
}
