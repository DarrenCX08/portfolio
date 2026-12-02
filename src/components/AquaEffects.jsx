// Efek combo Shauta (Shachi, Unagi, Tako) yang bertema laut: air naik dengan ombak,
// gelembung dan sekawanan ikan, sonar (Shachi), tentakel (Tako), listrik (Unagi),
// dan riak saat lambang melompat ke permukaan. Gerakannya ada di styles/shauta.css.

// Nilai dibuat tetap (pseudo-acak) supaya render selalu sama.
const rand = (i, mul, mod) => ((i * mul + 7) % mod) / mod;

// ---- lapisan belakang: air yang naik ----
// Gelombang selebar 400 satuan (4 periode) agar bisa bergeser mulus.
const WAVE = `M0 30${Array.from({ length: 8 }, (_, i) => `Q${25 + i * 50} ${i % 2 ? 60 : 0} ${50 + i * 50} 30`).join('')}V60H0Z`;
const CREST = WAVE.slice(0, WAVE.indexOf('V'));

export function Water() {
  return (
    <div className="shau-water">
      <div className="shau-level">
        <svg className="shau-wave shau-wave-back" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d={WAVE} fill="#1456B8" fillOpacity=".85" />
        </svg>
        <div className="shau-body" />
        <svg className="shau-wave shau-wave-front" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d={WAVE} fill="#2C86E6" fillOpacity=".92" />
          <path d={CREST} fill="none" stroke="#DFF3FF" strokeWidth="2.5" strokeOpacity=".8" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="shau-caustic" />
      </div>
    </div>
  );
}

// ---- di belakang medali raksasa: sonar, tentakel, listrik ----
// Satu tentakel: tulang punggung melengkung dari luar layar ke dalam, makin tipis,
// lengkap dengan pengisap di sisi dalamnya.
function tentacle(theta, curl) {
  const spine = Array.from({ length: 28 }, (_, i) => {
    const t = i / 27;
    const r = 840 - 540 * t;
    const a = theta + curl * Math.sin(t * 3.4);
    return { x: r * Math.cos(a), y: r * Math.sin(a), w: 46 * (1 - t) + 7 };
  });
  const left = []; const right = []; const cups = [];
  spine.forEach((p, i) => {
    const q = spine[Math.min(i + 1, spine.length - 1)]; const o = spine[Math.max(i - 1, 0)];
    const dx = q.x - o.x; const dy = q.y - o.y; const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len; const ny = dx / len;
    left.push(`${(p.x + (nx * p.w) / 2).toFixed(0)} ${(p.y + (ny * p.w) / 2).toFixed(0)}`);
    right.push(`${(p.x - (nx * p.w) / 2).toFixed(0)} ${(p.y - (ny * p.w) / 2).toFixed(0)}`);
    if (i > 3 && i % 3 === 0) cups.push({ x: p.x + nx * p.w * 0.18, y: p.y + ny * p.w * 0.18, r: p.w * 0.26 });
  });
  return { d: `M${left.join('L')}L${right.reverse().join('L')}Z`, cups };
}
const TENTACLES = [[-0.62, 0.5], [0.62, -0.5], [Math.PI - 0.62, -0.5], [Math.PI + 0.62, 0.5]].map(([theta, curl], i) => ({
  ...tentacle(theta, curl),
  tx: `${Math.round(Math.cos(theta) * 420)}px`,
  ty: `${Math.round(Math.sin(theta) * 420)}px`,
  wait: i * 0.35,
}));

// Sambaran listrik Unagi: garis patah-patah dari sekitar lambang ke luar.
const BOLTS = Array.from({ length: 8 }, (_, k) => {
  const base = (k / 8) * Math.PI * 2 + 0.2;
  let d = '';
  for (let j = 0; j <= 7; j += 1) {
    const r = 250 + j * 70;
    const a = base + (j % 2 ? 0.07 : -0.07) * (1 + rand(k * 9 + j, 31, 100));
    d += `${j ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(0)} ${(r * Math.sin(a)).toFixed(0)}`;
  }
  return d;
});

export function SeaPower() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} className="shau-sonar" style={{ '--wait': i }}>
          <circle r="170" fill="none" stroke="#A6DBFF" strokeWidth="9" />
        </g>
      ))}
      <g className="shau-tentacles">
        {TENTACLES.map((t, i) => (
          <g key={i} className="shau-tentacle" style={{ '--tx': t.tx, '--ty': t.ty, '--wait': t.wait }}>
            <g className="shau-sway">
              <path d={t.d} fill="#4636C8" stroke="#1E1470" strokeWidth="5" strokeLinejoin="round" />
              {t.cups.map((c, j) => <circle key={j} cx={c.x} cy={c.y} r={c.r} fill="#C9C3FF" />)}
            </g>
          </g>
        ))}
      </g>
      {BOLTS.map((d, i) => (
        <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={d} pathLength="100" className="shau-bolt-glow" style={{ '--wait': i * 0.012 }} />
          <path d={d} pathLength="100" className="shau-bolt" style={{ '--wait': i * 0.012 }} />
        </g>
      ))}
    </>
  );
}

// ---- di dalam lambang: riak air yang melebar ----
export function Ripples() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} className="shau-ripple" style={{ '--wait': i }}>
          <circle r="232" fill="none" stroke={i === 1 ? '#5FB4FF' : '#E3F4FF'} strokeWidth={12 - i * 3} />
        </g>
      ))}
    </>
  );
}

// ---- lapisan depan: gelembung dan sekawanan ikan ----
const BUBBLES = Array.from({ length: 44 }, (_, i) => ({
  left: `${rand(i, 41, 100) * 100}%`,
  size: 8 + Math.round(rand(i, 23, 100) * 28),
  wait: rand(i, 53, 100),
  sway: `${Math.round((rand(i, 31, 100) - 0.5) * 90)}px`,
}));
const FISH = Array.from({ length: 16 }, (_, i) => ({
  top: `${14 + rand(i, 37, 100) * 66}%`,
  width: 36 + Math.round(rand(i, 19, 100) * 70),
  wait: rand(i, 47, 100),
  light: i % 3 === 0,
}));

export function Bubbles() {
  return (
    <div className="shau-front">
      {FISH.map((f, i) => (
        <div key={i} className="shau-fish" style={{ top: f.top, width: f.width, '--wait': f.wait }}>
          <svg viewBox="0 0 60 30" className="shau-fish-body">
            <path d="M2 15C14 1 36 1 46 15C36 29 14 29 2 15ZM44 15 58 4V26Z" fill={f.light ? '#9BD2FF' : '#0A2C78'} fillOpacity={f.light ? 0.75 : 0.7} />
          </svg>
        </div>
      ))}
      {BUBBLES.map((b, i) => (
        <span key={i} className="shau-bubble" style={{ left: b.left, width: b.size, height: b.size, '--wait': b.wait, '--sway': b.sway }} />
      ))}
    </div>
  );
}
