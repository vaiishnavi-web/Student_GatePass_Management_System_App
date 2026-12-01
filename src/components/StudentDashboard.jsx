import StatCard from "./StatCard";
import RequestsTable from "./RequestsTable";
import QRCode from "./QRCode";
import { Icon } from "./Icons";
import { passPayload } from "../data";

const FLOW = ["Request pass with reason", "HOD / Principal approves", "Guard checks pass at gate", "Student exits, process ends"];

export default function StudentDashboard({ mine, go, onOpen }) {
  const count = (s) => mine.filter((r) => r.status === s).length;
  const active = mine.find((r) => r.status === "Approved");
  return (
    <>
      <div className="flow">{FLOW.map((t, i) => <div key={t}><b>{i + 1}</b>{t}</div>)}</div>
      <div className="stats four">
        <StatCard label="TOTAL" count={mine.length} text="My Requests" color="#1a4fd6" icon="pass" />
        <StatCard label="PENDING" count={count("Pending")} text="Waiting for approval" color="#e08a12" icon="clock" />
        <StatCard label="APPROVED" count={count("Approved")} text="Ready to leave" color="#1f8f3a" icon="check" />
        <StatCard label="COMPLETED" count={count("Completed")} text="Exited campus" color="#6a35c2" icon="door" />
      </div>
      <div className="grid">
        <RequestsTable title="My Recent Requests" rows={mine.slice(0, 5)} columns={["id", "reason", "outTime", "status"]} onOpen={onOpen} onViewAll={() => go("My Passes")} />
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 style={{ marginBottom: 14 }}>Quick Actions</h3>
            <button className="qa" onClick={() => go("New Gate Pass")}><span><Icon name="plus" /></span><span>New Gate Pass</span></button>
            <button className="qa" onClick={() => go("My Passes")}><span><Icon name="list" /></span><span>My Passes</span></button>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>Active Gate Pass</h3>
            {active ? (
              <div className="pass">
                <QRCode size={120} value={passPayload(active.id)} />
                <div className="bar"></div>
                <div>
                  <small>Pass ID</small><div className="pid">{active.id}</div>
                  <small>Out time</small><div className="vt">{active.outTime}</div>
                  <span className="badge">Show to guard</span>
                </div>
              </div>
            ) : <p className="t">No approved pass right now.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
