import { useState } from "react";
import Modal from "./Modal";

export default function DecisionModal({ r, decision, onConfirm, onClose }) {
  const [remark, setRemark] = useState("");
  const [err, setErr] = useState("");
  const reject = decision === "Rejected";
  const go = () => {
    if (reject && remark.trim().length < 3) return setErr("Please give a reason for rejection.");
    onConfirm(r.id, decision, remark.trim());
  };
  return (
    <Modal onClose={onClose}>
      <h3>{reject ? "Reject" : "Approve"} pass {r.id}</h3>
      <div className="kv">
        <span>Student</span><b>{r.name} ({r.roll})</b>
        <span>Department</span><b>{r.dept}</b>
        <span>Reason</span><b>{r.reason}</b>
        <span>Details</span><b>{r.note}</b>
        <span>Out time</span><b>{r.outTime}</b>
      </div>
      <label className="lbl">Remark {reject ? "(required)" : "(optional)"}
        <textarea rows="3" value={remark} onChange={(e) => setRemark(e.target.value)} />
      </label>
      {err && <div className="err">{err}</div>}
      <div className="acts" style={{ marginTop: 12 }}>
        <button className={`primary ${reject ? "danger" : "okbtn"}`} onClick={go}>Confirm {reject ? "Reject" : "Approve"}</button>
        <button className="btn" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}
