import { useEffect, useRef, useState } from 'react';
import { COLORS } from '../data.js';
import CoreMedal, { GATAKIRIBA, LATORARTAR, MedalDefs, PUTOTYRA, SAGOHZO, SHAUTA, TAJADOR } from './CoreMedal.jsx';
import '../styles/ring.css';

// Cincin title bertema OOO: berganti elemen tiap combo, sesekali retak ala PuToTyra.
// Koordinat SVG: pusat (0,0), radius cincin R.
const R = 494;
const HOLD_MS = 7000;
const BREAK_MS = 2800;
const BREAK_CHANCE = 0.12; // kira-kira sekali per menit

// Easter egg PuToTyra: urutan klik garis combo (merah, biru, kuning, abu, hijau).
const SECRET = [0, 4, 1, 3, 2];
// Lama tiap tahap, lalu tahap berikutnya (null = kembali ke siklus biasa).
const STAGES = {
  break: [2800],
  overload: [2400, 'malfunction'],
  malfunction: [2800, 'invade'],
  invade: [2400, 'berserk'],
  berserk: [16000],
};
const LOCKED = ['overload', 'malfunction', 'invade']; // klik diabaikan selama adegan

const polar = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
};
const around = (n) => Array.from({ length: n }, (_, i) => (i * 360) / n);
const noise = (i) => Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1; // acak tapi tetap
const loop = (n, radiusAt) => `M${Array.from({ length: n }, (_, i) => polar((i * 360) / n, radiusAt(i))).join('L')}Z`;
const arc = (from, to, r) => `M${polar(from, r)}A${r} ${r} 0 0 1 ${polar(to, r)}`;
const delay = (i, period) => ({ animationDelay: `-${(noise(i) * period).toFixed(2)}s` });

// Tajador: api
const FLAMES = around(48).map((deg, i) => {
  const tip = R + 28 + noise(i) * 46;
  return `M${polar(deg - 4, R)}Q${polar(deg - 2, R + 30)} ${polar(deg + 5, tip)}Q${polar(deg + 2, R + 18)} ${polar(deg + 4, R)}Z`;
});

function Fire() {
  return (
    <>
      {FLAMES.map((d, i) => (
        <path key={i} className="er-flame" d={d} fill={['#FF2D1F', '#FF7A1F', '#FFC23D'][i % 3]} style={delay(i, 0.9)} />
      ))}
      <circle r={R} fill="none" stroke="#E5483D" strokeWidth="11" />
    </>
  );
}

// Latorartar: cahaya panas
function Light() {
  return (
    <>
      <g className="er-turn">
        {around(60).map((deg, i) => (
          <path key={i} className="er-ray" d={`M${polar(deg, R + 12)}L${polar(deg, R + (i % 2 ? 36 : 70))}`} stroke={i % 2 ? '#FFEF8A' : '#F2B630'} strokeWidth={i % 2 ? 3 : 6} strokeLinecap="round" style={delay(i, 1.6)} />
        ))}
      </g>
      <circle className="er-throb" r={R} fill="none" stroke="#FFD21F" strokeWidth="30" opacity=".22" />
      <circle r={R} fill="none" stroke="#F2B630" strokeWidth="11" />
    </>
  );
}

// Gatakiriba: listrik
const BOLTS = [0, 1, 2].map((k) => loop(96, (i) => R + (noise(i + k * 97) - 0.5) * 56));

function Electric() {
  return (
    <>
      <circle r={R} fill="none" stroke="#2FA864" strokeWidth="9" />
      {BOLTS.map((d, i) => (
        <path key={i} className="er-bolt" d={d} fill="none" stroke={['#9BFF47', '#34E0A5', '#E6FFD8'][i]} strokeWidth={i === 2 ? 1.5 : 3} strokeLinejoin="bevel" style={{ animationDelay: `-${i * 0.15}s` }} />
      ))}
    </>
  );
}

// Sagohzo: gravitasi
function Gravity() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="er-pull" r={R} fill="none" stroke="#A3AFC8" strokeWidth="5" style={{ animationDelay: `-${i * 0.8}s` }} />
      ))}
      <g className="er-stomp">
        <circle r={R} fill="none" stroke="#8797B8" strokeWidth="16" />
        <circle r={R} fill="none" stroke="#DCDEE3" strokeWidth="30" strokeDasharray="38 91.3" />
      </g>
    </>
  );
}

// Shauta: air
const WAVES = [0, 1].map((k) => loop(240, (i) => R + Math.sin((i / 240) * Math.PI * 2 * 14 + k * Math.PI) * 15));

function Water() {
  return (
    <>
      <circle r={R} fill="none" stroke="#3577D4" strokeWidth="9" />
      {WAVES.map((d, i) => (
        <path key={i} className={i ? 'er-turn er-reverse' : 'er-turn'} d={d} fill="none" stroke={i ? '#6FB7FF' : '#3C6BFF'} strokeWidth="5" />
      ))}
      {around(22).map((deg, i) => (
        <path key={i} className="er-bubble" d={`M${polar(deg + noise(i) * 12, R + 26 + noise(i + 5) * 34)}h.1`} stroke="#BDE1FF" strokeWidth={8 + noise(i + 9) * 12} strokeLinecap="round" style={delay(i, 2.4)} />
      ))}
    </>
  );
}

export const ELEMENTS = [
  { id: 'tajador', name: 'Tajador', color: COLORS.red, medals: TAJADOR, Effect: Fire },
  { id: 'latorartar', name: 'Latorartar', color: COLORS.yellow, medals: LATORARTAR, Effect: Light },
  { id: 'gatakiriba', name: 'Gatakiriba', color: COLORS.green, medals: GATAKIRIBA, Effect: Electric },
  { id: 'sagohzo', name: 'Sagohzo', color: COLORS.grey, medals: SAGOHZO, Effect: Gravity },
  { id: 'shauta', name: 'Shauta', color: COLORS.blue, medals: SHAUTA, Effect: Water },
];

// PuToTyra: cincin pecah jadi serpihan es ungu, lalu tersambung lagi.
const SHARDS = around(14).map((deg, i) => ({
  d: arc(deg + 1, deg + 360 / 14 - 1, R),
  mid: deg + 180 / 14,
  push: 16 + noise(i) * 48,
  twist: (noise(i + 31) - 0.5) * 14,
}));
const SPIKES = around(26).map((deg, i) => {
  const a = deg + noise(i) * 8;
  return `M${polar(a - 2.2, R)}L${polar(a + (noise(i + 3) - 0.5) * 5, R + 35 + noise(i + 7) * 65)}L${polar(a + 2.2, R)}L${polar(a, R - 18)}Z`;
});
const CRACKS = around(9).map((deg, i) => `M${polar(deg, R)}L${polar(deg + 4, R - 30)}L${polar(deg - 1, R - 52)}L${polar(deg + 3 + noise(i) * 4, R - 90)}`);

function Break() {
  return (
    <g className="er-break">
      {SPIKES.map((d, i) => (
        <path key={i} className="er-spike" d={d} fill={i % 3 ? '#8E5CF0' : '#DCCBFF'} stroke="#2A0F5C" strokeWidth="3" style={{ animationDelay: `${Math.round(noise(i) * 350)}ms` }} />
      ))}
      {CRACKS.map((d, i) => (
        <path key={i} className="er-crack" d={d} pathLength="1" fill="none" stroke="#C7A6FF" strokeWidth="4" strokeLinejoin="bevel" />
      ))}
      {SHARDS.map(({ d, mid, push, twist }, i) => {
        const [x, y] = polar(mid, push).split(' ');
        return (
          <path key={i} className="er-shard" d={d} fill="none" stroke={i % 2 ? '#7B3FE4' : '#B58CFF'} strokeWidth="17" style={{ '--x': `${x}px`, '--y': `${y}px`, '--twist': `${twist.toFixed(1)}deg` }} />
        );
      })}
    </g>
  );
}

// Berserk PuToTyra: aura es bergerigi, cakaran, dan serpihan yang terlempar.
const FANGS = [0, 1].map((k) => loop(72, (i) => R + (i % 2 ? 6 : -6) + (i % 2) * noise(i + k * 53) * 48));
const CLAWS = [20, 140, 255].map((deg) => [-46, 0, 46].map((offset) => arc(deg, deg + 52, R + offset * 0.8)).join(''));

function Berserk() {
  return (
    <g className="er-berserk">
      <circle className="er-aura" r={R} fill="none" stroke="#7B3FE4" strokeWidth="90" opacity=".2" />
      {[0, 1].map((i) => (
        <circle key={i} className="er-roar" r={R} fill="none" stroke="#C7A6FF" strokeWidth="6" style={{ animationDelay: `-${i * 0.7}s` }} />
      ))}
      <g className="er-heart">
        {SPIKES.map((d, i) => (
          <path key={i} className="er-fang" d={d} fill={i % 3 ? '#8E5CF0' : '#DCCBFF'} stroke="#2A0F5C" strokeWidth="3" style={delay(i, 0.7)} />
        ))}
        {FANGS.map((d, i) => (
          <path key={i} className={i ? 'er-rage er-reverse' : 'er-rage'} d={d} fill="none" stroke={i ? '#E0479E' : '#7B3FE4'} strokeWidth={i ? 4 : 12} strokeLinejoin="miter" />
        ))}
      </g>
      {CLAWS.map((d, i) => (
        <path key={i} className="er-claw" d={d} pathLength="1" fill="none" stroke="#F1E9FF" strokeWidth="7" strokeLinecap="round" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      {around(28).map((deg, i) => (
        <g key={i} transform={`rotate(${deg + noise(i) * 10}) translate(${R} 0)`}>
          <path className="er-ice" d="M0 0 14 -7 34 0 14 7Z" fill={i % 2 ? '#DCCBFF' : '#8E5CF0'} style={delay(i, 1.4)} />
        </g>
      ))}
    </g>
  );
}

const ALL_MEDALS = ELEMENTS.flatMap((element) => element.medals);

// Urutan acak (Fisher-Yates) supaya medali tidak berkelompok per warna.
const shuffled = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Pecahan medali (radius 84): empat retakan zigzag dari tengah ke tepi.
const CUTS = [15, 100, 195, 285].map((deg, i) => ({ deg, mid: polar(deg + (i % 2 ? 22 : -22), 44), rim: polar(deg, 84) }));
const PIECES = CUTS.map((cut, i) => {
  const next = CUTS[(i + 1) % CUTS.length];
  const end = next.deg > cut.deg ? next.deg : next.deg + 360;
  return {
    clip: `M6 -8L${cut.mid}L${cut.rim}L${polar(cut.deg, 140)}L${polar((cut.deg + end) / 2, 140)}L${polar(end, 140)}L${next.rim}L${next.mid}Z`,
    crack: `M6 -8L${cut.mid}L${cut.rim}`,
    heading: (cut.deg + end) / 2, // arah pecahan terlempar
  };
});

// Posisi medali kerumunan di cincin. Tidak ikut berputar, agar pecahannya jatuh lurus ke bawah.
const crowdSpot = (i) => polar(i * 24 - 90, R);

// Medali retak, pecah, lalu jatuh ke latar.
function Debris({ medals }) {
  return (
    <g className="er-debris">
      {medals.map((medal, i) => (
        <g key={medal.id} transform={`translate(${crowdSpot(i)})`}>
          {PIECES.map(({ crack, heading }, k) => {
            const seed = i * PIECES.length + k;
            const [x, y] = polar(heading, 14 + noise(seed) * 18).split(' ');
            return (
              <g
                key={k}
                className="er-piece"
                style={{
                  '--x': `${x}px`,
                  '--y': `${y}px`,
                  '--drift': `${((noise(seed + 11) - 0.5) * 260).toFixed(0)}px`,
                  '--spin': `${((noise(seed + 23) - 0.5) * 720).toFixed(0)}deg`,
                  animationDelay: `${Math.round(750 + noise(i) * 350)}ms`,
                  animationDuration: `${(2 + noise(seed + 5) * 0.9).toFixed(2)}s`,
                }}
              >
                <g transform="scale(.38)">
                  <g clipPath={`url(#ring-piece-${k})`}>
                    <use href={`#ring-coin-${medal.id}`} />
                  </g>
                  <path className="er-fracture" d={crack} style={{ animationDelay: `${Math.round(600 + noise(i) * 250)}ms` }} />
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

// Combo berganti sendiri; `select` memilih satu combo, atau memicu easter egg.
export function useRingCycle() {
  const [state, setState] = useState({ index: 0, stage: null });
  const presses = useRef([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const { index, stage } = state;
    const [duration, nextStage] = STAGES[stage] ?? [HOLD_MS];
    const timer = setTimeout(() => {
      if (nextStage) setState({ ...state, stage: nextStage });
      else if (!stage && Math.random() < BREAK_CHANCE) setState({ index, stage: 'break' });
      else setState({ index: stage === 'berserk' ? 0 : (index + 1) % ELEMENTS.length, stage: null });
    }, duration);
    return () => clearTimeout(timer);
  }, [state]);

  const select = (index) => {
    if (LOCKED.includes(state.stage)) return;
    presses.current = [...presses.current, index].slice(-SECRET.length);
    if (presses.current.join() !== SECRET.join()) {
      setState({ index, stage: null });
      return;
    }
    presses.current = [];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setState(still ? { index, stage: 'berserk' } : { index, stage: 'overload', crowd: shuffled(ALL_MEDALS) });
  };

  return { ...state, select };
}

// Cincin memutar sembilan medali: tiap medali combo muncul tiga kali, berselang-seling.
const nine = (combo) => Array.from({ length: 9 }, (_, i) => combo[i % combo.length]);

// Satu medali di cincin pada sudut `deg`; `className` mengatur animasinya.
function OrbitMedal({ medal, deg, size, className, style }) {
  return (
    <g transform={`rotate(${deg}) translate(${R} 0)`}>
      <g className={className} style={style}>
        <g transform={`scale(${size})`}>
          <CoreMedal medal={medal} prefix="ring" />
        </g>
      </g>
    </g>
  );
}

export default function ElementRing({ index, stage, crowd }) {
  const { id, medals, Effect } = ELEMENTS[index];
  const chaos = LOCKED.includes(stage); // semua combo tampil sekaligus
  const purple = stage === 'invade' || stage === 'berserk';

  return (
    <svg className={stage ? `element-ring is-${stage}` : 'element-ring'} viewBox="-600 -600 1200 1200">
      <defs>
        <MedalDefs prefix="ring" />
        {crowd && PIECES.map(({ clip }, k) => <clipPath key={k} id={`ring-piece-${k}`}><path d={clip} /></clipPath>)}
        {crowd?.map((medal) => <g key={medal.id} id={`ring-coin-${medal.id}`}><CoreMedal medal={medal} prefix="ring" /></g>)}
      </defs>
      {!stage && <g key={id} className="er-layer"><Effect /></g>}
      {stage === 'break' && <Break />}
      {chaos && (
        <g className="er-all">
          {ELEMENTS.map(({ id: key, Effect: Layer }, i) => (
            <g key={key} className="er-layer" style={{ animationDelay: `${i * 300}ms`, animationFillMode: 'backwards' }}>
              <g className="er-glitch" style={{ animationDelay: `-${i * 0.17}s` }}><Layer /></g>
            </g>
          ))}
        </g>
      )}
      {stage === 'berserk' && <Berserk />}
      {stage === 'invade' && <circle className="er-blast" r={R} fill="none" stroke="#C7A6FF" strokeWidth="40" />}
      {chaos && crowd.map((medal, i) => (
        <g key={medal.id} transform={`translate(${crowdSpot(i)})`}>
          <g className="er-medal er-crowd" style={{ animationDelay: `${i * 100}ms` }}>
            <g transform="scale(.38)"><use href={`#ring-coin-${medal.id}`} /></g>
          </g>
        </g>
      ))}
      {purple && crowd && <Debris medals={crowd} />}
      <g className="er-orbit">
        {!stage || stage === 'break'
          ? nine(medals).map((medal, i) => <OrbitMedal key={`${medal.id}-${i}`} medal={medal} deg={i * 40 - 30} size={0.5} className="er-medal" />)
          : null}
        {purple && nine(PUTOTYRA).map((medal, i) => (
          <OrbitMedal key={`${medal.id}-${i}`} medal={medal} deg={i * 40 - 18} size={0.68} className="er-invader" style={{ animationDelay: `${i * 60}ms` }} />
        ))}
      </g>
    </svg>
  );
}
