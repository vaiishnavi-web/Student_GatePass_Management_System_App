import { useState } from "react";
import RequestsTable from "./RequestsTable";

export default function RequestsPage({ requests, onDecide, onOpen }) {
  const [filter, setFilter] = useState("All");
  const rows = filter === "All" ? requests : requests.filter((r) => r.status === filter);
  return (
    <>
      <div className="tabs">
        {["All", "Pending", "Approved", "Rejected", "Completed"].map((f) => (
          <button key={f} className={`tab ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <RequestsTable
        title={`${filter} Requests`} rows={rows} onOpen={onOpen}
        columns={["id", "name", "dept", "reason", "outTime", "status"]}
        renderAction={(r) => r.status === "Pending" ? (
          <span className="acts">
            <button className="mini ok" onClick={() => onDecide(r, "Approved")}>Approve</button>
            <button className="mini no" onClick={() => onDecide(r, "Rejected")}>Reject</button>
          </span>
        ) : "—"}
      />
    </>
  );
}
