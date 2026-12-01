import { useState } from "react";
import { reasons, to12 } from "../data";

export default function NewPassForm({ user, onCreate }) {
  const now = new Date();
  const [reason, setReason] = useState(reasons[0]);
  const [note, setNote] = useState("");
  const [time, setTime] = useState(`${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`);
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (note.trim().length < 5) return setErr("Please explain the reason for leaving (min 5 letters).");
    onCreate({ reason, note: note.trim(), outTime: to12(time) });
  };

  return (
    <div className="card formcard">
      <h3 style={{ marginBottom: 14 }}>Request Gate Pass</h3>
      <div className="kv"><span>Student</span><b>{user.name} ({user.roll})</b><span>Department</span><b>{user.dept}</b></div>
      <form onSubmit={submit}>
        <label className="lbl">Reason for leaving
          <select value={reason} onChange={(e) => setReason(e.target.value)}>{reasons.map((r) => <option key={r}>{r}</option>)}</select>
        </label>
        <label className="lbl">Explain in detail
          <textarea rows="3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Doctor appointment at 11 AM" />
        </label>
        <label className="lbl">Leaving time<input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
        {err && <div className="err">{err}</div>}
        <button className="primary" type="submit">Send to HOD / Principal</button>
      </form>
    </div>
  );
}
