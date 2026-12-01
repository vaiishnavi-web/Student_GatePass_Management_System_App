import { Logo, Avatar } from "./Icons";

export default function Header({ user }) {
  return (
    <header>
      <div className="logo"><Logo /></div>
      <div>
        <h1>Smt. Radhikatai Pandav<br />College of Engineering, Nagpur</h1>
        <p>Student Gate Pass Management System</p>
      </div>
      <div className="adm">
        <div className="av"><Avatar /></div>
        <div><b>{user.name}</b><small>{user.role}{user.role !== "Principal" && user.role !== "Guard" ? ` · ${user.dept}` : ""}</small></div>
      </div>
    </header>
  );
}
