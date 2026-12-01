import { useState } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SettingsPage({ user, onSave, theme, setTheme }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [err, setErr] = useState("");

  const save = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) return setErr("Enter your full name (min 3 letters).");
    if (!EMAIL.test(email.trim())) return setErr("Enter a valid email address.");
    setErr("");
    onSave({ name: name.trim(), email: email.trim().toLowerCase() });
  };

  return (
    <>
      <div className="card formcard" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 14 }}>Profile</h3>
        <div className="kv">
          <span>Role</span><b>{user.role}</b>
          <span>College ID</span><b>{user.collegeId}</b>
          {user.dept && (<><span>Department</span><b>{user.dept}</b></>)}
        </div>
        <form onSubmit={save} noValidate>
          <label className="lbl">Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="lbl">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          {err && <div className="err">{err}</div>}
          <button className="primary" type="submit">Save Changes</button>
        </form>
      </div>
      <div className="card formcard">
        <h3 style={{ marginBottom: 14 }}>Appearance</h3>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {["light", "dark"].map((t) => (
            <button key={t} className={`tab ${theme === t ? "on" : ""}`} onClick={() => setTheme(t)}>
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
