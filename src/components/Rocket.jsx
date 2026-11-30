import { COLORS } from '../data.js';

const INK = '2px solid #0B1020';

export default function Rocket({ s = 1 }) {
  return (
    <div style={{ position: 'relative', width: 36 * s, height: 100 * s }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 36 * s, height: 34 * s, background: '#F3F5FA', borderRadius: '50% 50% 0 0 / 100% 100% 0 0', border: INK, borderBottom: 'none' }} />
      <div style={{ position: 'absolute', left: -10 * s, top: 56 * s, width: 14 * s, height: 28 * s, background: COLORS.red, clipPath: 'polygon(100% 0,100% 100%,0 100%)' }} />
      <div style={{ position: 'absolute', right: -10 * s, top: 56 * s, width: 14 * s, height: 28 * s, background: COLORS.red, clipPath: 'polygon(0 0,100% 100%,0 100%)' }} />
      <div style={{ position: 'absolute', left: 0, top: 33 * s, width: 36 * s, height: 50 * s, background: '#F3F5FA', border: INK, borderTop: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 6 * s, background: COLORS.red }} />
        <div style={{ position: 'absolute', left: '50%', top: 13 * s, width: 15 * s, height: 15 * s, marginLeft: -7.5 * s, borderRadius: '50%', background: COLORS.blue, border: INK, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.55)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 4 * s, height: 3 * s, background: COLORS.yellow }} />
      </div>
      <div style={{ position: 'absolute', left: 9 * s, top: 83 * s, width: 18 * s, height: 6 * s, background: '#8C94AB', border: INK }} />
      <div style={{ position: 'absolute', left: 10 * s, top: 89 * s, width: 16 * s, height: 30 * s, borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%', background: `linear-gradient(${COLORS.yellow},${COLORS.red} 70%,transparent)`, transformOrigin: 'top', animation: 'flicker .12s ease-in-out infinite alternate' }} />
    </div>
  );
}
