import { COLORS } from '../data.js';
import CoreMedal from './CoreMedal.jsx';
import OLangCircle from './OLangCircle.jsx';

// Efek combo Gatakiriba. Alam (Kuwagata, Kamakiri, Batta): rumput dan sulur yang
// tumbuh, daun berguguran, dan spora bercahaya. Duplikasi (kekuatan Gatakiriba):
// kolom medali dan lambang menggandakan diri lalu menyatu lagi.
// Gerakannya ada di styles/gatakiriba.css.

// Nilai dibuat tetap (pseudo-acak) supaya render selalu sama.
const rand = (i, mul, mod) => ((i * mul + 7) % mod) / mod;

// ---- lapisan belakang: rumput dan sulur dari bawah layar ----
const BLADE_COLORS = ['#0B5D2A', '#127A37', '#1FA34B', '#3DD16A', '#8CF59A'];
const BLADES = Array.from({ length: 46 }, (_, i) => {
  const x = (i / 45) * 100;
  const height = 22 + rand(i, 29, 100) * 62;
  const lean = (rand(i, 17, 100) - 0.5) * 6;
  const half = 1.1 + rand(i, 13, 100) * 0.9;
  return {
    d: `M${(x - half).toFixed(1)} 100C${(x - half * 0.6).toFixed(1)} ${(100 - height * 0.5).toFixed(1)} ${(x + lean * 0.6).toFixed(1)} ${(100 - height * 0.8).toFixed(1)} ${(x + lean).toFixed(1)} ${(100 - height).toFixed(1)}C${(x + half * 0.4).toFixed(1)} ${(100 - height * 0.6).toFixed(1)} ${(x + half * 0.9).toFixed(1)} ${(100 - height * 0.3).toFixed(1)} ${(x + half).toFixed(1)} 100Z`,
    fill: BLADE_COLORS[i % BLADE_COLORS.length],
    wait: rand(i, 37, 100),
  };
});

// Sulur yang merambat dari sudut bawah ke atas, lengkungnya berbeda tiap sisi.
const VINES = [
  'M2 100C10 82 -4 70 8 56C18 44 6 32 14 18',
  'M98 100C90 82 104 70 92 56C82 44 94 32 86 18',
  'M14 100C22 88 12 78 22 66C30 56 22 46 30 36',
  'M86 100C78 88 88 78 78 66C70 56 78 46 70 36',
];

export function Vines() {
  return (
    <div className="gata-floor">
      <svg className="gata-vines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {VINES.map((d, i) => (
          <path key={d} d={d} pathLength="100" className="gata-vine" style={{ '--wait': i * 0.25 }} />
        ))}
      </svg>
      <svg className="gata-grass" viewBox="0 0 100 100" preserveAspectRatio="none">
        {BLADES.map((b, i) => (
          <path key={i} d={b.d} fill={b.fill} className="gata-blade" style={{ '--wait': b.wait }} />
        ))}
      </svg>
    </div>
  );
}

// ---- lapisan depan: daun berguguran dan spora yang naik ----
const LEAVES = Array.from({ length: 28 }, (_, i) => ({
  left: `${rand(i, 41, 100) * 100}%`,
  size: 12 + Math.round(rand(i, 23, 100) * 16),
  wait: rand(i, 53, 100),
  drift: `${Math.round((rand(i, 31, 100) - 0.5) * 36)}vw`,
  spin: `${Math.round(rand(i, 19, 100) * 540 + 180)}deg`,
  hue: BLADE_COLORS[(i + 2) % BLADE_COLORS.length],
}));
const SPORES = Array.from({ length: 24 }, (_, i) => ({
  left: `${rand(i, 47, 100) * 100}%`,
  size: 4 + Math.round(rand(i, 11, 100) * 6),
  wait: rand(i, 59, 100),
  drift: `${Math.round((rand(i, 37, 100) - 0.5) * 120)}px`,
  rise: `${-(40 + Math.round(rand(i, 17, 100) * 50))}vh`,
}));

export function Leaves() {
  return (
    <div className="gata-front">
      {LEAVES.map((l, i) => (
        <span
          key={i}
          className="gata-leaf"
          style={{ left: l.left, width: l.size, height: l.size, background: l.hue, '--wait': l.wait, '--drift': l.drift, '--spin': l.spin }}
        />
      ))}
      {SPORES.map((s, i) => (
        <span
          key={i}
          className="gata-spore"
          style={{ left: s.left, width: s.size, height: s.size, '--wait': s.wait, '--drift': s.drift, '--rise': s.rise }}
        />
      ))}
    </div>
  );
}

// ---- duplikasi ----
// Pasangan salinan kolom medali: [jarak x, skala, jeda (bagian durasi)].
const CLONES = [[210, 0.82, 0], [-210, 0.82, 0.004], [400, 0.66, 0.012], [-400, 0.66, 0.016], [570, 0.5, 0.024], [-570, 0.5, 0.028]];

// Di belakang medali raksasa: kolom medali yang menggandakan diri ke samping.
export function CloneColumns({ medals }) {
  return (
    <>
      {CLONES.map(([dx, scale, wait]) => (
        <g key={dx} className="gata-clone" style={{ '--dx': `${dx}px`, '--s': scale, '--wait': wait }}>
          {medals.map((m, i) => (
            <g key={m.id} transform={`translate(0 ${(i - 1) * 245}) scale(1.1)`}>
              <CoreMedal medal={m} prefix="scan" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

// Di dalam lambang: bayangan lambang yang melebar ke samping lalu menyatu kembali.
const GHOSTS = [[-150, 0], [150, 0], [-300, 0.006], [300, 0.006], [-450, 0.012], [450, 0.012]];

export function LogoGhosts() {
  return (
    <>
      <defs>
        <g id="gata-logo"><OLangCircle name="gatakiriba" /></g>
      </defs>
      {GHOSTS.map(([dx, wait]) => (
        <g key={dx} className="gata-ghost" style={{ '--dx': `${dx}px`, '--wait': wait }}>
          <use href="#gata-logo" />
        </g>
      ))}
      <circle className="gata-pulse" r="232" fill="none" stroke={COLORS.green} strokeWidth="10" />
    </>
  );
}
