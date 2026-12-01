import StatCard from "./StatCard";
import RequestsTable from "./RequestsTable";

export default function ApproverDashboard({ requests, onDecide, onOpen, go }) {
  const count = (s) => requests.filter((r) => r.status === s).length;
  const pending = requests.filter((r) => r.status === "Pending");
  return (
    <>
      <div className="stats four">
        <StatCard label="PENDING" count={count("Pending")} text="Need your decision" color="#e08a12" icon="clock" />
        <StatCard label="APPROVED" count={count("Approved")} text="Waiting at gate" color="#1f8f3a" icon="check" />
        <StatCard label="REJECTED" count={count("Rejected")} text="Not allowed" color="#d03a3a" icon="xmark" />
        <StatCard label="COMPLETED" count={count("Completed")} text="Exited campus" color="#6a35c2" icon="door" />
      </div>
      <RequestsTable
        title="Pending Approval" rows={pending} onOpen={onOpen} onViewAll={() => go("Requests")}
        columns={["id", "name", "dept", "reason", "outTime"]}
        renderAction={(r) => (
          <span className="acts">
            <button className="mini ok" onClick={() => onDecide(r, "Approved")}>Approve</button>
            <button className="mini no" onClick={() => onDecide(r, "Rejected")}>Reject</button>
          </span>
        )}
      />
    </>
  );
}
