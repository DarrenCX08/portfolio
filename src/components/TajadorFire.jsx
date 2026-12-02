// Efek api combo Tajador: lidah api dari bawah, bara, dan sayap api.
// Gerakannya ada di styles/tajador.css.

// Satu lapisan lidah api selebar layar (viewBox 100x100, diregangkan).
function flamePath(tips, base) {
  const w = 100 / tips.length;
  const tongues = tips.map((tip, i) => {
    const x = i * w;
    return `C${x + w * 0.45} ${base - 8} ${x + w * 0.1} ${tip + 22} ${x + w * 0.62} ${tip}` +
      `C${x + w * 0.5} ${tip + 26} ${x + w * 1.05} ${base - 20} ${x + w} ${base}`;
  });
  return `M0 100V${base}${tongues.join('')}V100Z`;
}

const LAYERS = [
  { color: '#8F0B05', path: flamePath([6, 26, 2, 20, 10, 28, 0], 58) },
  { color: '#EE430B', path: flamePath([38, 22, 46, 28, 18, 42, 26, 36, 24], 72) },
  { color: '#FFB41F', path: flamePath([64, 52, 70, 48, 62, 46, 68, 50, 60, 56, 66], 86) },
];

// Posisi bara dibuat tetap (pseudo-acak) supaya render selalu sama.
const EMBERS = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  size: 4 + ((i * 7) % 8),
  wait: ((i * 53) % 100) / 100,
  drift: `${((i * 29) % 120) - 60}px`,
  rise: `${-(45 + ((i * 17) % 55))}vh`,
}));

export function FireFloor() {
  return (
    <div className="taja-floor">
      {LAYERS.map((layer, i) => (
        <svg key={layer.color} className={`taja-flames taja-flames-${i}`} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={layer.path} fill={layer.color} />
        </svg>
      ))}
    </div>
  );
}

export function Embers() {
  return (
    <div className="taja-embers">
      {EMBERS.map((e, i) => (
        <span
          key={i}
          style={{ left: e.left, width: e.size, height: e.size, '--wait': e.wait, '--drift': e.drift, '--rise': e.rise }}
        />
      ))}
    </div>
  );
}

const FEATHER = 'M0 0C90-46 250-62 480-10C390-14 350-2 318 10C372 10 410 24 428 40C300 36 276 44 250 54C150 66 60 44 0 0Z';
// [sudut saat terbentang, panjang]
const FEATHERS = [[34, 0.62], [19, 0.76], [4, 0.9], [-11, 1.02], [-26, 1.12], [-41, 1.18], [-57, 1.08]];

export function FireWings() {
  return (
    <g className="taja-wings">
      <defs>
        <linearGradient id="taja-feather" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="480" y2="0">
          <stop offset="0" stopColor="#FFF6B0" />
          <stop offset=".35" stopColor="#FFA318" />
          <stop offset=".72" stopColor="#E8200A" />
          <stop offset="1" stopColor="#9A0208" stopOpacity=".55" />
        </linearGradient>
      </defs>
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1) translate(60 20)`}>
          {FEATHERS.map(([angle, length]) => (
            <g key={angle} className="taja-feather" style={{ '--a': `${angle}deg`, '--s': length * 1.15 }}>
              <path d={FEATHER} fill="url(#taja-feather)" stroke="#FFD24A" strokeWidth="2.5" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}
