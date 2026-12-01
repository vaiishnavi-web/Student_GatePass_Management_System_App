import { Icon } from "./Icons";

export default function Sidebar({ items, active, onSelect }) {
  return (
    <aside className="side">
      <ul className="nav">
        {items.map(({ icon, label }) => (
          <li key={label} className={active === label ? "on" : ""} onClick={() => onSelect(label)}>
            <Icon name={icon} />{label}
          </li>
        ))}
      </ul>
      <div className="sf">
        <b>Smt. Radhikatai Pandav<br />College of Engineering,<br />Nagpur</b>
        <div style={{ fontStyle: "italic", marginTop: 4 }}>Knowledge Through Education</div>
      </div>
    </aside>
  );
}
