import { COLORS } from '../data.js';

const BARS = [COLORS.red, COLORS.yellow, COLORS.green, COLORS.blue];

export default function Wipe({ wipeKey }) {
  if (!wipeKey) return null;
  return (
    <div className="wipe" key={wipeKey} aria-hidden="true">
      {BARS.map((color, i) => (
        <div key={color} style={{ top: `${i * 25}%`, background: color, animationDelay: `${i * 45}ms` }} />
      ))}
    </div>
  );
}
