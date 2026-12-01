import { Icon } from "./Icons";

export default function StatCard({ label, count, text, color, icon }) {
  return (
    <div className="stat">
      <div className="ic" style={{ background: color }}><Icon name={icon} /></div>
      <div>
        <div className="lb" style={{ color }}>{label}</div>
        <div className="n">{count}</div>
        <div className="t">{text}</div>
      </div>
    </div>
  );
}
