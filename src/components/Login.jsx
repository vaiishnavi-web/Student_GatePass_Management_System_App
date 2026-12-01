import { useState } from "react";
import { roles, departments } from "../data";
import { Icon, Logo } from "./Icons";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Login({ onLogin }) {
  const [role, setRole] = useState("Student");
  const [f, setF] = useState({ name: "", email: "", collegeId: "", dept: "" });
  const [errors, setErrors] = useState({});

  const needsDept = role === "Student" || role === "HOD";
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 3) er.name = "Enter your full name (min 3 letters).";
    if (!EMAIL.test(f.email.trim())) er.email = "Enter a valid email address.";
    if (f.collegeId.trim().length < 3) er.collegeId = "Enter your college ID.";
    if (needsDept && !f.dept) er.dept = "Select your department.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const id = f.collegeId.trim().toUpperCase();
    onLogin({ role, name: f.name.trim(), email: f.email.trim().toLowerCase(), collegeId: id, roll: id, dept: f.dept });
  };

  return (
    <div className="loginwrap">
      <div className="card">
        <div className="logo" style={{ margin: "0 auto 10px" }}><Logo /></div>
        <h3 style={{ textAlign: "center", fontSize: 18 }}>Student Gate Pass Management System</h3>
        <p className="t" style={{ textAlign: "center", marginTop: 4 }}>Login to continue. All fields are required.</p>
        <div className="roles">
          {roles.map((r) => (
            <button type="button" key={r.role} className={`rolebtn ${role === r.role ? "on" : ""}`} onClick={() => setRole(r.role)}>
              <Icon name={r.icon} />{r.role}
            </button>
          ))}
        </div>
        <form onSubmit={submit} noValidate>
          <label className="lbl">Name <span className="req">*</span>
            <input value={f.name} onChange={set("name")} placeholder="Full name" />
            {errors.name && <span className="ferr">{errors.name}</span>}
          </label>
          <label className="lbl">Email <span className="req">*</span>
            <input type="email" value={f.email} onChange={set("email")} placeholder="name@example.com" />
            {errors.email && <span className="ferr">{errors.email}</span>}
          </label>
          <label className="lbl">College ID <span className="req">*</span>
            <input value={f.collegeId} onChange={set("collegeId")} placeholder={role === "Student" ? "e.g. CE2101" : "Employee / College ID"} />
            {errors.collegeId && <span className="ferr">{errors.collegeId}</span>}
          </label>
          {needsDept && (
            <label className="lbl">Department <span className="req">*</span>
              <select value={f.dept} onChange={set("dept")}>
                <option value="">Select department</option>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </select>
              {errors.dept && <span className="ferr">{errors.dept}</span>}
            </label>
          )}
          <button className="primary" style={{ width: "100%" }} type="submit">Login as {role}</button>
        </form>
        <p className="t" style={{ fontSize: 12, textAlign: "center", marginBottom: 0 }}>
          Demo tip: Student ID CE2101 (Computer Engg) shows sample passes.
        </p>
      </div>
    </div>
  );
}
