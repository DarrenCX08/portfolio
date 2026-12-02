import { COLORS } from '../data.js';

const RADIUS = 250;
const STEP = 30; // derajat antar medali
export const WHEEL_SPIN_MS = 650; // juga dipakai base.css lewat --wheel-ms

// Roda medali. Desktop: medali terpilih di kanan. `compact`: terpilih di bawah.
export default function MedalWheel({ items, index, turn, compact, busy, onPick }) {
  const n = items.length;
  const rot = -turn * STEP;
  const offset = compact ? 90 : 0;
  const base = turn - (((turn % n) + n) % n);

  return (
    <div className="wheel" data-busy={busy || undefined} style={{ '--wheel-ms': `${WHEEL_SPIN_MS}ms` }}>
      <div className="wheel-ring-outer" />
      <div className="wheel-ring-inner" />
      <div className="wheel-hub" style={{ '--rot': `${rot}deg` }}>
        {items.map((m, i) => {
          // Tempatkan tiap medali pada sudut terdekat dengan putaran saat ini agar wrap-around mulus.
          let slot = base + i;
          if (slot - turn > n / 2) slot -= n;
          if (slot - turn < -n / 2) slot += n;
          const a = ((slot * STEP + offset) * Math.PI) / 180;
          const selected = i === index;
          // Medali di sisi belakang roda disembunyikan (terjadi kalau item 6 atau lebih).
          const hidden = Math.abs(slot - turn) > 2.5;
          return (
            <button
              type="button"
              key={m.key}
              className="medal"
              aria-label={m.label}
              aria-current={selected}
              aria-hidden={hidden}
              tabIndex={hidden ? -1 : 0}
              onClick={() => onPick(i, selected)}
              style={{ left: Math.round(RADIUS * Math.cos(a)), top: Math.round(RADIUS * Math.sin(a)), pointerEvents: hidden ? 'none' : 'auto' }}
            >
              <span
                className="medal-face"
                style={{
                  background: COLORS[m.c],
                  color: COLORS.ink,
                  boxShadow: `inset 0 0 0 7px rgba(255,255,255,.75), 0 8px 22px rgba(28,30,36,${selected ? 0.22 : 0.06})`,
                  transform: `rotate(${-rot}deg) scale(${selected ? 1.22 : 0.9})`,
                  opacity: hidden ? 0 : selected ? 1 : 0.85,
                }}
              >
                <span className="medal-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="medal-label">{m.label}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="wheel-pointer" />
    </div>
  );
}
