// Efek combo Sagohzo (Sai, Gorilla, Zou) yang bertema berat: gravitasi menarik ke
// pusat, batu berjatuhan, lalu lambang menghantam seperti gempa (retakan, gelombang
// kejut, getaran layar). Gerakannya ada di styles/sagohzo.css.

// Nilai dibuat tetap (pseudo-acak) supaya render selalu sama.
const rand = (i, mul, mod) => ((i * mul + 7) % mod) / mod;

// ---- lapisan belakang: batu jatuh dan menumpuk di dasar layar ----
const ROCK_SHAPES = [
  'polygon(8% 30%, 40% 0, 78% 10%, 100% 48%, 84% 92%, 30% 100%, 0 62%)',
  'polygon(0 40%, 24% 6%, 66% 0, 100% 34%, 92% 80%, 52% 100%, 12% 88%)',
  'polygon(14% 12%, 58% 0, 96% 28%, 100% 70%, 62% 100%, 10% 84%, 0 44%)',
  'polygon(0 18%, 46% 0, 90% 14%, 100% 58%, 70% 100%, 22% 92%)',
];
const ROCKS = Array.from({ length: 16 }, (_, i) => ({
  left: `${4 + rand(i, 43, 100) * 88}%`,
  size: 34 + Math.round(rand(i, 29, 100) * 70),
  wait: rand(i, 53, 100),
  spin: `${Math.round((rand(i, 19, 100) - 0.5) * 120)}deg`,
  shape: ROCK_SHAPES[i % ROCK_SHAPES.length],
}));

export function Boulders() {
  return (
    <div className="sago-back">
      {ROCKS.map((r, i) => (
        <span
          key={i}
          className="sago-rock"
          style={{ left: r.left, '--s': `${r.size}px`, '--wait': r.wait, '--spin': r.spin, clipPath: r.shape }}
        />
      ))}
    </div>
  );
}

// ---- di belakang medali raksasa: sumur gravitasi, retakan tanah, gelombang kejut ----
// Retakan menjalar dari pusat; tiap retakan berkelok-kelok pada beberapa jarak.
const CRACKS = Array.from({ length: 11 }, (_, k) => {
  const base = (k / 11) * Math.PI * 2 + (rand(k, 7, 100) - 0.5) * 0.3;
  let d = '';
  for (let j = 0; j <= 6; j += 1) {
    const r = 110 + j * 105;
    const a = base + (rand(k * 7 + j, 31, 100) - 0.5) * 0.34;
    d += `${j ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(0)} ${(r * Math.sin(a)).toFixed(0)}`;
  }
  return d;
});

export function GravityWell() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} className="sago-pull" style={{ '--wait': i }}>
          <circle r="520" fill="none" stroke="#B8C4E0" strokeWidth="7" strokeDasharray="90 40" />
        </g>
      ))}
      <g className="sago-cracks">
        {CRACKS.map((d, i) => (
          <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={d} pathLength="100" className="sago-crack-dark" />
            <path d={d} pathLength="100" className="sago-crack" />
          </g>
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className="sago-wave" style={{ '--wait': i }}>
          <circle r="230" fill="none" stroke={i === 1 ? '#8E9BB8' : '#F2F5FF'} strokeWidth={16 - i * 4} />
        </g>
      ))}
    </>
  );
}

// ---- lapisan depan: debu dan serpihan yang terlempar saat lambang menghantam ----
const DEBRIS = Array.from({ length: 40 }, (_, i) => {
  const angle = -Math.PI * (0.06 + rand(i, 37, 100) * 0.88); // setengah lingkaran ke atas
  const dist = 140 + rand(i, 23, 100) * 420;
  return {
    size: 8 + Math.round(rand(i, 13, 100) * 22),
    dx: `${Math.round(Math.cos(angle) * dist)}px`,
    up: `${Math.round(Math.sin(angle) * dist * 0.8)}px`,
    wait: rand(i, 59, 100),
    chunk: i % 3 === 0,
  };
});

export function Debris() {
  return (
    <div className="sago-front">
      <div className="sago-vignette" />
      {DEBRIS.map((p, i) => (
        <span
          key={i}
          className={p.chunk ? 'sago-bit sago-chunk' : 'sago-bit'}
          style={{ width: p.size, height: p.size, '--wait': p.wait, '--dx': p.dx, '--up': p.up }}
        />
      ))}
    </div>
  );
}
