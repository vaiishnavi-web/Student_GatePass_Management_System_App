import Modal from "./Modal";
import QRCode from "./QRCode";
import { passPayload } from "../data";

export default function PassModal({ r, onClose }) {
  const rej = r.status === "Rejected";
  const steps = [
    { label: "Request submitted", sub: r.time, s: "done" },
    { label: rej ? "Rejected" : "Approved by HOD / Principal", sub: r.decidedBy || "Waiting for approval", s: r.status === "Pending" ? "wait" : rej ? "bad" : "done" },
    { label: "Checked by guard at gate", sub: r.exitedAt ? `Exited at ${r.exitedAt}` : rej ? "—" : "Not exited yet", s: r.status === "Completed" ? "done" : "wait" },
  ];
  return (
    <Modal onClose={onClose}>
      <h3>Gate Pass {r.id}</h3>
      <div className="kv">
        <span>Student</span><b>{r.name} ({r.roll})</b>
        <span>Department</span><b>{r.dept}</b>
        <span>Reason</span><b>{r.reason}</b>
        <span>Details</span><b>{r.note}</b>
        <span>Out time</span><b>{r.outTime}</b>
        <span>Status</span><b><span className={`st ${r.status}`}>{r.status}</span></b>
        {r.remark && (<><span>Remark</span><b>{r.remark}</b></>)}
      </div>
      {r.status === "Approved" && (
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <QRCode size={170} value={passPayload(r.id)} />
          <div className="t" style={{ fontSize: 12, marginTop: 6 }}>Show this pass to the guard at the gate</div>
        </div>
      )}
      <div className="steps">
        {steps.map((st) => (
          <div className="step" key={st.label}>
            <span className={`sdot ${st.s}`}>{st.s === "done" ? "✓" : st.s === "bad" ? "✕" : ""}</span>
            <div><b>{st.label}</b><small className="t" style={{ display: "block" }}>{st.sub}</small></div>
          </div>
        ))}
      </div>
      <button className="primary" style={{ width: "100%", marginTop: 14 }} onClick={onClose}>Close</button>
    </Modal>
  );
}
