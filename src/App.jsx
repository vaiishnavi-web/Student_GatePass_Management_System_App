import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import ApproverDashboard from "./components/ApproverDashboard";
import RequestsPage from "./components/RequestsPage";
import RequestsTable from "./components/RequestsTable";
import NewPassForm from "./components/NewPassForm";
import GuardPage from "./components/GuardPage";
import ReportsPage from "./components/ReportsPage";
import SettingsPage from "./components/SettingsPage";
import PassModal from "./components/PassModal";
import DecisionModal from "./components/DecisionModal";
import { seedRequests, navFor, fmtTime, makePassId, visibleFor } from "./data";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState(seedRequests);
  const [page, setPage] = useState("");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const notify = (m) => { setToast(m); setTimeout(() => setToast(""), 2600); };
  const update = (id, patch) => setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  if (!user)
    return <Login onLogin={(u) => { setUser(u); setPage(navFor[u.role][0].label); }} />;

  const createPass = ({ reason, note, outTime }) => {
    const id = makePassId(requests.length + 1);
    setRequests([{ id, name: user.name, roll: user.roll, dept: user.dept, reason, note, outTime, status: "Pending", time: fmtTime() }, ...requests]);
    notify(`Request ${id} sent for approval`);
    setPage("My Passes");
  };

  const decide = (id, status, remark) => {
    update(id, { status, remark, decidedBy: `${user.role} · ${user.name}` });
    setModal(null);
    notify(`Pass ${id} ${status.toLowerCase()}`);
  };

  const allowExit = (id) => {
    update(id, { status: "Completed", exitedAt: fmtTime() });
    notify(`Pass ${id} completed. Student exited.`);
  };

  const open = (r) => setModal({ type: "view", id: r.id });
  const ask = (r, decision) => setModal({ type: "decide", id: r.id, decision });
  const select = (label) => (label === "Logout" ? (setUser(null), setModal(null)) : setPage(label));

  const mine = requests.filter((r) => r.roll === user.roll);
  const scoped = visibleFor(user, requests);
  let view = null;

  if (page === "Settings") {
    view = <SettingsPage user={user} theme={theme} setTheme={setTheme} onSave={(p) => { setUser({ ...user, ...p }); notify("Profile updated"); }} />;
  } else if (user.role === "Student") {
    if (page === "New Gate Pass") view = <NewPassForm user={user} onCreate={createPass} />;
    else if (page === "My Passes") view = <RequestsTable title="My Passes" rows={mine} onOpen={open} columns={["id", "reason", "outTime", "status"]} />;
    else view = <StudentDashboard mine={mine} go={setPage} onOpen={open} />;
  } else if (user.role === "Guard") {
    if (page === "Exit Log")
      view = <RequestsTable title="Exit Log" rows={requests.filter((r) => r.status === "Completed")} onOpen={open} columns={["id", "name", "dept", "reason", "exitedAt"]} />;
    else view = <GuardPage requests={requests} onExit={allowExit} onOpen={open} />;
  } else {
    if (page === "Requests") view = <RequestsPage requests={scoped} onDecide={ask} onOpen={open} />;
    else if (page === "Reports") view = <ReportsPage requests={scoped} />;
    else view = <ApproverDashboard requests={scoped} onDecide={ask} onOpen={open} go={setPage} />;
  }

  const target = modal && requests.find((r) => r.id === modal.id);

  return (
    <div className="app">
      <Sidebar items={navFor[user.role]} active={page} onSelect={select} />
      <div className="main">
        <Header user={user} />
        <div className="content">{view}</div>
        <footer>© 2025 Smt. Radhikatai Pandav College of Engineering, Nagpur. All rights reserved.</footer>
      </div>
      {target && modal.type === "view" && <PassModal r={target} onClose={() => setModal(null)} />}
      {target && modal.type === "decide" && <DecisionModal r={target} decision={modal.decision} onConfirm={decide} onClose={() => setModal(null)} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
