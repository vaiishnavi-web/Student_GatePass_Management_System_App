import { useState } from "react";
import RequestsTable from "./RequestsTable";
import StatCard from "./StatCard";
import QRScanner from "./QRScanner";
import { Icon } from "./Icons";
import { idFromScan } from "../data";

export default function GuardPage({ requests, onExit, onOpen }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [justExited, setJustExited] = useState(null);
  const waiting = requests.filter((r) => r.status === "Approved");
  const found = query ? requests.find((r) => r.id === query) : null;

  const verify = (id) => { setInput(id); setQuery(id.trim().toUpperCase()); setJustExited(null); };

  const handleScan = (text) => {
    setScanning(false);
    const id = idFromScan(text);
    setInput(id);
    setQuery(id);
    const r = requests.find((x) => x.id === id);
    if (r && r.status === "Approved") { onExit(id); setJustExited(id); }
    else setJustExited(null);
  };

  let verdict = null;
  if (query) {
    if (!found) verdict = ["bad", "✖ Invalid pass. Do not allow exit."];
    else if (justExited === found.id) verdict = ["good", `✔ QR scanned. Exit recorded at ${found.exitedAt}. Student may leave.`];
    else if (found.status === "Approved") verdict = ["good", "✔ Valid pass. Student may leave."];
    else if (found.status === "Pending") verdict = ["wait", "◔ Not approved yet. Do not allow exit."];
    else if (found.status === "Rejected") verdict = ["bad", "✖ Pass was rejected. Do not allow exit."];
    else verdict = ["done", `Already used. Student exited at ${found.exitedAt}.`];
  }

  return (
    <>
      <div className="stats">
        <StatCard label="AWAITING EXIT" count={waiting.length} text="Approved passes" color="#1f8f3a" icon="clock" />
        <StatCard label="EXITED" count={requests.filter((r) => r.status === "Completed").length} text="Completed passes" color="#6a35c2" icon="door" />
        <StatCard label="TOTAL" count={requests.length} text="All passes" color="#1a4fd6" icon="pass" />
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Verify Gate Pass</h3>
        <button className="primary scanbtn" onClick={() => setScanning(true)}>
          <Icon name="scan" /> Scan QR Code
        </button>
        <p className="t" style={{ margin: "12px 0 8px", fontSize: 12 }}>Or enter the pass ID manually</p>
        <div className="inline">
          <input placeholder="e.g. GP25052401" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && verify(input)} />
          <button className="primary" onClick={() => verify(input)}>Verify</button>
        </div>
        {verdict && <div className={`verdict ${verdict[0]}`}>{verdict[1]}</div>}
        {found && (
          <div className="kv" style={{ marginTop: 14 }}>
            <span>Student</span><b>{found.name} ({found.roll})</b>
            <span>Department</span><b>{found.dept}</b>
            <span>Reason</span><b>{found.reason} — {found.note}</b>
            <span>Approved by</span><b>{found.decidedBy || "—"}</b>
          </div>
        )}
        {found && found.status === "Approved" && (
          <button className="primary okbtn" onClick={() => { onExit(found.id); setJustExited(found.id); }}>Allow Exit &amp; Close Pass</button>
        )}
      </div>
      <RequestsTable
        title="Approved passes waiting at gate" rows={waiting} onOpen={onOpen}
        columns={["id", "name", "reason", "outTime"]}
        renderAction={(r) => <button className="mini ok" onClick={() => verify(r.id)}>Verify</button>}
      />
      {scanning && <QRScanner onResult={handleScan} onClose={() => setScanning(false)} />}
    </>
  );
}
