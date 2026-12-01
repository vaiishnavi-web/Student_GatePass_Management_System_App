import { qrMatrix } from "../qr";

export default function QRCode({ value, size = 110 }) {
  const m = qrMatrix(value);
  const n = m.length;
  const rects = [];
  m.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }));
  return (
    <svg width={size} height={size} viewBox={`-3 -3 ${n + 6} ${n + 6}`} shapeRendering="crispEdges" style={{ borderRadius: 4 }}>
      <rect x="-3" y="-3" width={n + 6} height={n + 6} fill="#fff" />
      <g fill="#000">{rects}</g>
    </svg>
  );
}
