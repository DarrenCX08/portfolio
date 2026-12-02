// Efek combo Latorartar: garis kecepatan (Cheetah), semburan cahaya (Lion), dan
// sabetan cakar (Tora), dan jejak saat lambang melesat. Gerakannya ada di
// styles/latorartar.css.

// Posisi garis dibuat tetap (pseudo-acak) supaya render selalu sama.
const streaks = (count, seed) =>
  Array.from({ length: count }, (_, i) => ({
    top: `${(i * 41 + seed) % 100}%`,
    width: `${22 + ((i * 17) % 34)}vw`,
    height: 2 + ((i * 7) % 5),
    wait: ((i * 53 + seed) % 100) / 100,
  }));
const BACK = streaks(30, 3);
const FRONT = streaks(12, 8);

function Streaks({ items, className }) {
  return (
    <div className={`lato-streaks ${className}`}>
      {items.map((s, i) => (
        <span key={i} style={{ top: s.top, width: s.width, height: s.height, '--wait': s.wait }} />
      ))}
    </div>
  );
}

// Lapisan belakang: garis kecepatan melintas di balik medali.
export function SpeedBack() {
  return <Streaks items={BACK} className="lato-streaks-back" />;
}

// Lapisan depan: garis lebih jarang dan satu sapuan cahaya.
export function SpeedFront() {
  return (
    <>
      <Streaks items={FRONT} className="lato-streaks-front" />
      <div className="lato-sweep" />
    </>
  );
}

// Titik pada lingkaran, sudut dalam derajat.
const polar = (r, deg) => `${(r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;

// Sinar selang-seling lebar dan tipis, satu path untuk semua.
const RAYS = Array.from({ length: 24 }, (_, i) => {
  const angle = i * 15;
  const half = i % 2 ? 1.2 : 3.6;
  return `M0 0L${polar(900, angle - half)}L${polar(900, angle + half)}Z`;
}).join('');

// Tiga sabetan cakar, masing-masing meruncing di kedua ujung.
const CLAWS = [-120, 0, 120].map((x) => `M${x + 330}-420Q${x + 20}-90 ${x - 330} 420Q${x - 30} 40 ${x + 330}-420Z`);

// Di belakang medali raksasa: sinar singa, gelombang cahaya, dan cakar harimau.
export function LionLight() {
  return (
    <>
      <radialGradient id="lato-ray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="760">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset=".3" stopColor="#FFE45A" stopOpacity=".9" />
        <stop offset="1" stopColor="#FF9D00" stopOpacity="0" />
      </radialGradient>
      <g className="lato-rays">
        <circle r="430" fill="url(#lato-ray)" opacity=".55" />
        <g className="lato-rays-spin"><path d={RAYS} fill="url(#lato-ray)" /></g>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className="lato-wave" style={{ '--wait': i }}>
          <circle r="230" fill="none" stroke={i === 1 ? '#FFC21A' : '#FFF6C2'} strokeWidth="12" />
        </g>
      ))}
      <g className="lato-claws">
        {CLAWS.map((d, i) => (
          <g key={d} className="lato-claw" style={{ '--wait': i }}>
            <path d={d} fill="#FFFBE0" stroke="#FFB800" strokeWidth="7" strokeLinejoin="round" />
          </g>
        ))}
      </g>
    </>
  );
}

// Garis kecepatan yang tertinggal saat lambang melesat keluar: [y, panjang, tebal].
const TRAILS = [[-170, 760, 18], [-105, 1000, 8], [-42, 880, 28], [30, 1100, 10], [96, 820, 24], [165, 960, 12]];

export function SpeedTrails() {
  return (
    <>
      <linearGradient id="lato-trail" gradientUnits="userSpaceOnUse" x1="-1100" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#FFB800" stopOpacity="0" />
        <stop offset=".6" stopColor="#FFD21F" stopOpacity=".85" />
        <stop offset="1" stopColor="#FFFDF0" />
      </linearGradient>
      <g className="lato-trails">
        {TRAILS.map(([y, length, size]) => (
          <path key={y} d={`M0 ${y - size / 2}V${y + size / 2}L${-length} ${y}Z`} fill="url(#lato-trail)" />
        ))}
      </g>
    </>
  );
}
