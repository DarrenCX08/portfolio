import { useEffect, useId, useRef, useState } from 'react';
import { COLORS, shortName } from '../data.js';

// Double Driver detail tinggi (asal: prototypes/double-driver.html), dijiplak dari foto mainan:
// sayap perak, blok tengah merah berbentuk V, layar prisma, dan dua slot yang berengsel di sudut
// bawah-dalamnya. Urutan efek mengikuti versi Flash: memory Joker masuk duluan, memory kiri muncul
// berkedip, slot terbuka cepat dengan bayangan, panggilan nama, lalu latar terbelah dua warna.

// Warna Joker (sisi kanan W) dipakai untuk memory peran (OWNER/CONTRIBUTOR).
export const JOKER = '#9A5CFF';
export const memoryLetter = (project) => shortName(project).charAt(0).toUpperCase();
export const roleLetter = (role) => role.charAt(0);
const cleanId = (id) => id.replace(/[^a-zA-Z0-9_-]/g, '');

// Gelapkan warna hex (untuk sisi bayangan badan memory).
const darken = (hex, k = 0.45) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

// Taburan glitter di label, tetap sama tiap render (diacak dengan seed dari huruf).
function glitter(seed, color) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: 46 }, (_, i) => {
    const x = 8 + rnd() * 36, y = 46 + rnd() * 70, r = 0.5 + rnd() * 1.1;
    return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r.toFixed(2)} fill={rnd() > 0.5 ? color : '#ffffff'} opacity={(0.25 + rnd() * 0.5).toFixed(2)} />;
  });
}

// Gaia Memory dalam kanvas 52x172: tutup atas miring dengan speaker, label glitter dengan simbol
// menyala, nama di sisi, jalur sirkuit, lalu colokan USB (perak atau emas).
export function GaiaMemory({ letter, name, color, gold }) {
  const id = 'gm' + cleanId(useId());
  const deep = darken(color);
  const body = 'M0 20 L20 0 H46 Q52 0 52 6 V150 Q52 154 48 154 H4 Q0 154 0 150 Z';
  const usb = gold ? ['#e9be4a', '#9c7420'] : ['#d3d7df', '#7e8492'];
  return (
    <g>
      <defs>
        <clipPath id={`${id}-grille`}><path d="M8 24 L22 8 H44 V40 H8 Z" /></clipPath>
        <clipPath id={`${id}-label`}><rect x="6" y="44" width="40" height="74" rx="2" /></clipPath>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4" /></filter>
        <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={color} stopOpacity=".85" />
          <stop offset=".5" stopColor={color} stopOpacity=".55" />
          <stop offset="1" stopColor={deep} stopOpacity=".9" />
        </linearGradient>
      </defs>
      <rect x="14" y="152" width="24" height="20" rx="1.5" fill={usb[0]} stroke={usb[1]} />
      <rect x="18" y="160" width="5" height="5" fill={usb[1]} /><rect x="29" y="160" width="5" height="5" fill={usb[1]} />
      <path d={body} fill="#0c0d12" />
      <path d={body} fill={`url(#${id}-shell)`} stroke={color} strokeWidth="1.6" />
      <path d="M3 22 L21 4 H44" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
      <path d="M3 26 V148" stroke="#fff" strokeOpacity=".18" strokeWidth="2.5" />
      <path d="M8 24 L22 8 H44 V40 H8 Z" fill="#17181e" stroke="#0b0c10" />
      <g clipPath={`url(#${id}-grille)`} stroke="#060709" strokeWidth="3.2" strokeLinecap="round">
        <path d="M2 30 L24 4 M8 36 L32 8 M14 42 L40 12 M22 44 L48 16 M30 46 L52 22" />
      </g>
      <circle cx="28" cy="24" r="12" fill="none" stroke="#6a6f7b" strokeWidth="1.4" />
      <circle cx="28" cy="24" r="3" fill="#3a3d45" />
      <rect x="6" y="44" width="40" height="74" rx="2" fill="#0f0d16" />
      <rect x="6" y="44" width="40" height="74" rx="2" fill={color} fillOpacity=".14" />
      <g clipPath={`url(#${id}-label)`}>
        {glitter(letter.charCodeAt(0) * 7 + name.length, color)}
        <path d="M8 50 H20 M24 50 H44 M8 56 H14 M18 56 H38 M8 108 H22 M26 108 H44 M8 114 H16 M20 114 H44" stroke={color} strokeOpacity=".45" strokeWidth=".8" strokeDasharray="2 1" />
      </g>
      <text className="mem-glow" x="27" y="96" textAnchor="middle" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="40" fill={color} filter={`url(#${id}-glow)`} opacity=".5">{letter}</text>
      <text x="27" y="96" textAnchor="middle" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="40" fill="#fbfbff" fillOpacity=".94">{letter}</text>
      <rect x="6" y="44" width="40" height="74" rx="2" fill="none" stroke="#2b2d36" strokeWidth="1.2" />
      <text x="11" y="146" transform="rotate(-90 11 146)" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="7" letterSpacing=".8" fill="#f3f5fa" fillOpacity=".9" textLength={Math.min(name.length * 5, 26)} lengthAdjust="spacingAndGlyphs">{name}</text>
      <path d="M4 122 H24 L34 132 V152" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".9" />
      <path d="M6 128 H12 L9 136 Z" fill="#fff" fillOpacity=".85" />
      <g stroke={color} strokeOpacity=".7" strokeWidth=".9" fill="none">
        <path d="M18 128 V146 M22 132 H30 M38 126 V148 M42 130 H48" />
        <circle cx="18" cy="128" r="1.4" /><circle cx="38" cy="126" r="1.4" />
      </g>
      <rect x="40" y="136" width="8" height="8" fill="#e4e7ee" fillOpacity=".85" />
    </g>
  );
}

// Efek berurutan untuk satu putaran henshin. `calling`/`henshin` adalah penghitung yang dipakai
// sebagai key, jadi elemennya dipasang ulang dan animasinya diputar lagi.
export function useDriverFx(spin) {
  const [fx, setFx] = useState({ calling: 0, henshin: 0 });
  const prev = useRef(spin);
  useEffect(() => {
    const was = prev.current;
    prev.current = spin;
    const timers = [];
    const bump = (k) => setFx((f) => ({ ...f, [k]: f[k] + 1 }));
    if (spin === 'closed' && was === 'loaded') {
      timers.push(setTimeout(() => bump('calling'), 320));
      timers.push(setTimeout(() => bump('henshin'), 1500));
    } else if (spin === 'scanning') {
      bump('henshin');
    } else if (spin === 'idle') {
      setFx({ calling: 0, henshin: 0 });
    }
    return () => timers.forEach(clearTimeout);
  }, [spin]);
  return fx;
}

// Latar transformasi: batang krom turun di tengah, layar terbelah dua warna dengan garis miring.
export function HenshinBackdrop({ project }) {
  return (
    <div className="wcase-henshin" aria-hidden="true" style={{ '--hl': COLORS[project.c], '--hr': JOKER }}>
      <div className="half left" /><div className="half right" /><div className="bar" />
    </div>
  );
}

function Call({ side, letter, name, color, x }) {
  return (
    <g className={`dd-call dd-call-${side}`}>
      <text x={x} y="20" textAnchor="middle" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="96" fill={color} filter="url(#dd-f-soft-glow)">{letter}</text>
      <text x={x} y="20" textAnchor="middle" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="96" fill="#fff" fillOpacity=".86" stroke={color} strokeWidth="3">{letter}</text>
      <text x={x} y="48" textAnchor="middle" fontFamily="'Chakra Petch', sans-serif" fontWeight="700" fontSize="22" letterSpacing="4" fill="#fff" stroke={color} strokeWidth="1" textLength={name.length > 9 ? 190 : undefined} lengthAdjust="spacingAndGlyphs">{name}</text>
    </g>
  );
}

// State dari useScanner: idle → loaded (memory masuk) → closed (slot terbuka jadi W) →
// scanning (Maximum Drive) → done (tetap terbuka, link terbuka).
export default function DoubleDriver({ project, spin, calling = 0 }) {
  const loaded = spin !== 'idle';
  const open = spin === 'closed' || spin === 'scanning' || spin === 'done';
  const name = shortName(project);
  const left = { letter: memoryLetter(project), name: name.toUpperCase(), color: COLORS[project.c], gold: false };
  const right = { letter: roleLetter(project.role), name: project.role, color: JOKER, gold: true };

  return (
    <svg
      className="dd"
      viewBox="-70 -30 650 440"
      data-loaded={loaded || undefined}
      data-open={open || undefined}
      data-drive={spin === 'scanning' || undefined}
      role="img"
      aria-label={`Double Driver, ${loaded ? `${name} and ${project.role.toLowerCase()} memories inserted${open ? ', open' : ''}` : 'empty'}`}
    >
      <defs>
        <linearGradient id="dd-g-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5d66" />
          <stop offset=".35" stopColor="#e3192f" />
          <stop offset=".75" stopColor="#b10d1e" />
          <stop offset="1" stopColor="#76050f" />
        </linearGradient>
        <linearGradient id="dd-g-red-rail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a0712" />
          <stop offset=".3" stopColor="#ff6a72" />
          <stop offset=".55" stopColor="#d5172c" />
          <stop offset="1" stopColor="#8a0712" />
        </linearGradient>
        <linearGradient id="dd-g-red-cyl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d0611" />
          <stop offset=".28" stopColor="#ff7880" />
          <stop offset=".45" stopColor="#e01d31" />
          <stop offset="1" stopColor="#860814" />
        </linearGradient>
        <linearGradient id="dd-g-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".4" stopColor="#d4d8e0" />
          <stop offset=".75" stopColor="#a3a9b6" />
          <stop offset="1" stopColor="#727988" />
        </linearGradient>
        <linearGradient id="dd-g-silver-dk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c6cbd4" />
          <stop offset="1" stopColor="#6a7180" />
        </linearGradient>
        <linearGradient id="dd-g-collar-silver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a808d" />
          <stop offset=".3" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#c3c8d1" />
          <stop offset="1" stopColor="#6d7381" />
        </linearGradient>
        <linearGradient id="dd-g-collar-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9c6a10" />
          <stop offset=".3" stopColor="#fff0a8" />
          <stop offset=".6" stopColor="#e8b53a" />
          <stop offset="1" stopColor="#94620c" />
        </linearGradient>
        <radialGradient id="dd-g-hub" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#4a4d56" />
          <stop offset=".55" stopColor="#1a1b20" />
          <stop offset="1" stopColor="#050507" />
        </radialGradient>
        <linearGradient id="dd-g-strap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f7fa" />
          <stop offset=".65" stopColor="#d6dae2" />
          <stop offset="1" stopColor="#a3a9b5" />
        </linearGradient>
        <linearGradient id="dd-g-prism" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e8ef" stopOpacity=".9" />
          <stop offset=".5" stopColor="#a9b1bf" stopOpacity=".75" />
          <stop offset="1" stopColor="#7c8494" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="dd-g-prism-lit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={left.color} />
          <stop offset=".46" stopColor={left.color} />
          <stop offset=".54" stopColor={right.color} />
          <stop offset="1" stopColor={right.color} />
        </linearGradient>
        <filter id="dd-f-soft-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>

      {/* ===== tali sabuk + ujung hitam ===== */}
      <g id="dd-strap">
        <rect x="-70" y="150" width="650" height="104" fill="url(#dd-g-strap)" stroke="#7e8492" />
        <path d="M-70 160 H580 M-70 244 H580" stroke="#a3a9b5" />
        <g fill="#9aa0ad">
          <rect x="-44" y="172" width="16" height="10" rx="2" /><rect x="-44" y="192" width="16" height="10" rx="2" /><rect x="-44" y="222" width="16" height="10" rx="2" />
          <rect x="526" y="172" width="16" height="10" rx="2" /><rect x="526" y="192" width="16" height="10" rx="2" /><rect x="526" y="222" width="16" height="10" rx="2" />
        </g>
      </g>
      <g id="dd-body-back">
        <path d="M4 128 H40 V322 H4 Q-2 322 -2 316 V134 Q-2 128 4 128 Z" fill="#202228" stroke="#383b44" />
        <path d="M506 128 H470 V322 H506 Q512 322 512 316 V134 Q512 128 506 128 Z" fill="#202228" stroke="#383b44" />
        <path d="M6 150 H34 M6 300 H34 M476 150 H504 M476 300 H504" stroke="#383b44" strokeWidth="3" />
        <rect x="30" y="96" width="450" height="248" rx="20" fill="#15161b" stroke="#2a2c33" strokeWidth="1.5" />
        <rect x="222" y="64" width="66" height="34" rx="6" fill="#1d1f25" stroke="#33363e" />
        <circle cx="234" cy="80" r="5" fill="#0d0e12" stroke="#44474f" /><circle cx="276" cy="80" r="5" fill="#0d0e12" stroke="#44474f" />
      </g>

      {/* ===== sayap perak kiri/kanan (diam) ===== */}
      <g id="dd-wing-l" className="wing">
        <path d="M44 118 L104 72 H152 V322 L122 346 H78 L50 318 L40 242 Z" fill="url(#dd-g-silver)" stroke="#3a3e48" strokeWidth="1.6" />
        <path d="M52 124 L106 84 H146" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
        <path d="M60 134 L108 98 H142 V216 L98 232 L62 224 Z" fill="url(#dd-g-silver-dk)" stroke="#4a4f5b" />
        <path d="M72 142 L110 114 H132 V198 L98 208 L74 202 Z" fill="#202228" stroke="#121317" />
        <path d="M80 152 L110 130 H124 M80 168 H124 M80 184 H124" stroke="#33363e" strokeWidth="2" />
        <path d="M64 232 C82 204 118 192 150 172" fill="none" stroke="#2a2d35" strokeWidth="7" strokeLinecap="round" />
        <path d="M64 232 C82 204 118 192 150 172" fill="none" stroke="#f2f4f8" strokeWidth="4" strokeLinecap="round" />
        <path d="M112 300 L128 316 M118 290 L136 306 M124 280 L142 296" stroke="#1d1f25" strokeWidth="5" strokeLinecap="round" />
        <g fill="#c9ced8" stroke="#4a4f5b"><circle cx="60" cy="140" r="3.4" /><circle cx="144" cy="90" r="3.4" /><circle cx="56" cy="302" r="3.4" /><circle cx="144" cy="314" r="3.4" /></g>
        <g id="dd-hub-l">
          <circle cx="86" cy="292" r="25" fill="url(#dd-g-hub)" stroke="#2c2e35" strokeWidth="2" />
          <circle cx="86" cy="292" r="16" fill="none" stroke="#3d4048" strokeWidth="3" />
          <circle cx="86" cy="292" r="6.5" fill="#0b0c0f" />
          <ellipse cx="79" cy="283" rx="7" ry="4" fill="#fff" fillOpacity=".22" transform="rotate(-30 79 283)" />
        </g>
      </g>
      <use href="#dd-wing-l" transform="translate(510 0) scale(-1 1)" />

      <g id="dd-burst"><circle cx="255" cy="200" r="60" fill="none" stroke="#ff5470" strokeWidth="3" /><circle cx="255" cy="200" r="60" fill="none" stroke="#a45cff" strokeWidth="2" style={{ animationDelay: '120ms' }} /></g>

      {/* ===== slot kiri (berputar) ===== */}
      <g className="ghost ghost-l"><use href="#dd-left-slot-art" /></g>
      <g className="ghost ghost-l lag"><use href="#dd-left-slot-art" /></g>
      <g className="ghost ghost-r"><use href="#dd-right-slot-art" /></g>
      <g className="ghost ghost-r lag"><use href="#dd-right-slot-art" /></g>

      <g id="dd-left-slot"><g id="dd-left-slot-art">
        <rect x="150" y="104" width="57" height="92" fill="#0b0c10" />
        <g className="mem mem-l"><g transform="translate(150.4 62.5) scale(1.08)"><GaiaMemory {...left} /></g></g>
        <g className="slot-frame">
          {/* pelat sambung bagian dalam: tersembunyi di balik blok tengah saat tertutup,
               dan saat terbuka mengisi celah V antara slot dan blok tengah (bentuk X menyatu) */}
          <path d="M206 108 L254 138 V196 L238 228 L196 186 V170 L206 160 Z" fill="url(#dd-g-red)" stroke="#3a0408" strokeWidth="1.8" />
          <path d="M212 132 L256 159 M212 146 L256 173 M212 160 L256 187" stroke="#7a0610" strokeWidth="2" strokeLinecap="round" />
          <circle cx="236" cy="186" r="3.6" fill="#7a0610" stroke="#ff8a8f" strokeOpacity=".4" />
          <path fillRule="evenodd" fill="url(#dd-g-red)" stroke="#3a0408" strokeWidth="2"
            d="M124 4 H144 L152 12 V76 H205 Q213 76 213 84 V254 Q213 262 205 262 H128 Q120 262 120 254 V8 Q120 4 124 4 Z M150 104 H207 V196 H150 Z" />
          <rect x="120" y="30" width="30" height="226" rx="4" fill="url(#dd-g-red-rail)" opacity=".85" />
          <path d="M127 44 V248 M141 44 V248" stroke="#7a0610" strokeWidth="1.6" />
          <path d="M124 8 V252" stroke="#ff9aa0" strokeOpacity=".5" strokeWidth="1.4" />
          <rect x="121" y="5" width="27" height="24" rx="3" fill="url(#dd-g-red-rail)" stroke="#3a0408" strokeWidth="1.4" />
          <rect x="127" y="11" width="15" height="12" rx="2" fill="none" stroke="#7a0610" strokeWidth="1.4" />
          <circle cx="134.5" cy="17" r="3.4" fill="#ffb0b4" stroke="#7a0610" />
          <path d="M150 200 H207" stroke="#7a0610" strokeWidth="2" />
          <rect x="147" y="78" width="64" height="27" rx="7" fill="url(#dd-g-collar-silver)" stroke="#3a3e48" strokeWidth="1.4" />
          <path d="M158 80 V103 M168 80 V103 M190 80 V103 M200 80 V103" stroke="#000" strokeOpacity=".18" strokeWidth="1.4" />
          <rect x="158" y="204" width="44" height="52" rx="14" fill="url(#dd-g-red-cyl)" stroke="#3a0408" strokeWidth="1.6" />
          <path d="M159 214 H201" stroke="#7a0610" strokeWidth="2.2" />
          <circle cx="180" cy="238" r="9" fill="#b30f1d" stroke="#3a0408" strokeWidth="1.6" />
          <circle cx="180" cy="238" r="4.5" fill="#ff4d5a" />
          <circle cx="177" cy="235.5" r="2" fill="#fff" fillOpacity=".85" />
          <path d="M203 208 C214 218 214 232 205 242" fill="none" stroke="#101115" strokeWidth="3" strokeLinecap="round" />
          <g fill="#7a0610"><circle cx="209" cy="90" r="2.6" /><circle cx="209" cy="250" r="2.6" /></g>
        </g>
      </g></g>

      {/* ===== slot kanan (bingkai dicerminkan, memory tidak) ===== */}
      <g id="dd-right-slot"><g id="dd-right-slot-art">
        <rect x="303" y="104" width="57" height="92" fill="#0b0c10" />
        <g className="mem mem-r"><g transform="translate(303.4 62.5) scale(1.08)"><GaiaMemory {...right} /></g></g>
        <g className="slot-frame" transform="translate(510 0) scale(-1 1)">
          {/* pelat sambung bagian dalam: tersembunyi di balik blok tengah saat tertutup,
               dan saat terbuka mengisi celah V antara slot dan blok tengah (bentuk X menyatu) */}
          <path d="M206 108 L254 138 V196 L238 228 L196 186 V170 L206 160 Z" fill="url(#dd-g-red)" stroke="#3a0408" strokeWidth="1.8" />
          <path d="M212 132 L256 159 M212 146 L256 173 M212 160 L256 187" stroke="#7a0610" strokeWidth="2" strokeLinecap="round" />
          <circle cx="236" cy="186" r="3.6" fill="#7a0610" stroke="#ff8a8f" strokeOpacity=".4" />
          <path fillRule="evenodd" fill="url(#dd-g-red)" stroke="#3a0408" strokeWidth="2"
            d="M124 4 H144 L152 12 V76 H205 Q213 76 213 84 V254 Q213 262 205 262 H128 Q120 262 120 254 V8 Q120 4 124 4 Z M150 104 H207 V196 H150 Z" />
          <rect x="120" y="30" width="30" height="226" rx="4" fill="url(#dd-g-red-rail)" opacity=".85" />
          <path d="M127 44 V248 M141 44 V248" stroke="#7a0610" strokeWidth="1.6" />
          <path d="M124 8 V252" stroke="#ff9aa0" strokeOpacity=".5" strokeWidth="1.4" />
          <rect x="121" y="5" width="27" height="24" rx="3" fill="url(#dd-g-red-rail)" stroke="#3a0408" strokeWidth="1.4" />
          <rect x="127" y="11" width="15" height="12" rx="2" fill="none" stroke="#7a0610" strokeWidth="1.4" />
          <circle cx="134.5" cy="17" r="3.4" fill="#ffb0b4" stroke="#7a0610" />
          <path d="M150 200 H207" stroke="#7a0610" strokeWidth="2" />
          <rect x="147" y="78" width="64" height="27" rx="7" fill="url(#dd-g-collar-gold)" stroke="#5a420c" strokeWidth="1.4" />
          <path d="M158 80 V103 M168 80 V103 M190 80 V103 M200 80 V103" stroke="#000" strokeOpacity=".18" strokeWidth="1.4" />
          <rect x="158" y="204" width="44" height="52" rx="14" fill="url(#dd-g-red-cyl)" stroke="#3a0408" strokeWidth="1.6" />
          <path d="M159 214 H201" stroke="#7a0610" strokeWidth="2.2" />
          <circle cx="180" cy="238" r="9" fill="#b30f1d" stroke="#3a0408" strokeWidth="1.6" />
          <circle cx="180" cy="238" r="4.5" fill="#ff4d5a" />
          <circle cx="183" cy="235.5" r="2" fill="#fff" fillOpacity=".85" />
          <path d="M203 208 C214 218 214 232 205 242" fill="none" stroke="#101115" strokeWidth="3" strokeLinecap="round" />
          <g fill="#7a0610"><circle cx="209" cy="90" r="2.6" /><circle cx="209" cy="250" r="2.6" /></g>
        </g>
      </g></g>

      {/* ===== blok tengah (diam): lebar di atas (telinga, piston, kotak ventilasi), lalu tepi bawahnya
           miring ke dalam dengan rusuk diagonal sampai turbin, jadi bagian tengah membentuk V di tengah huruf W.
           Digambar di atas pangkal slot, jadi engsel slot tersembunyi di baliknya. ===== */}
      <g id="dd-center">
        <path d="M226 84 H284 Q292 84 296 92 L300 104 V150 L318 166 V190 L272 242 Q266 250 255 250 Q244 250 238 242 L192 190 V166 L210 150 V104 L214 92 Q218 84 226 84 Z" fill="url(#dd-g-red)" stroke="#3a0408" strokeWidth="2" />
        <path d="M228 92 H282 L292 106 V154 L308 170 V186 L266 234 H244 L202 186 V170 L218 154 V106 Z" fill="none" stroke="#ff8a8f" strokeOpacity=".3" strokeWidth="1.3" />
        {/* telinga atas */}
        <g fill="url(#dd-g-red-cyl)" stroke="#3a0408" strokeWidth="1.3">
          <circle cx="224" cy="98" r="9" /><circle cx="286" cy="98" r="9" />
        </g>
        <g fill="#7a0610"><circle cx="224" cy="98" r="3.2" /><circle cx="286" cy="98" r="3.2" /></g>
        {/* piston tengah */}
        <rect x="244" y="88" width="22" height="52" rx="7" fill="url(#dd-g-red-cyl)" stroke="#3a0408" strokeWidth="1.5" />
        <ellipse cx="255" cy="90" rx="11" ry="4" fill="#ff7c84" stroke="#3a0408" />
        <rect x="244" y="110" width="22" height="9" fill="#121317" />
        <g fill="#7a0610" stroke="#ff8a8f" strokeOpacity=".4"><circle cx="232" cy="128" r="3.4" /><circle cx="278" cy="128" r="3.4" /></g>
        {/* kotak ventilasi */}
        <g fill="#8f0a18" stroke="#3a0408" strokeWidth="1.2">
          <rect x="220" y="146" width="26" height="22" rx="2" /><rect x="264" y="146" width="26" height="22" rx="2" />
        </g>
        <path d="M223 152 H243 M223 157 H243 M223 162 H243 M267 152 H287 M267 157 H287 M267 162 H287" stroke="#ff6a72" strokeOpacity=".55" strokeWidth="1.3" />
        <path d="M250 150 L255 158 L260 150" fill="none" stroke="#7a0610" strokeWidth="2" strokeLinecap="round" />
        {/* rusuk diagonal di tepi V bawah */}
        <path d="M200 198 L214 188 M208 208 L222 198 M216 218 L230 208 M224 228 L238 218 M310 198 L296 188 M302 208 L288 198 M294 218 L280 208 M286 228 L272 218" stroke="#7a0610" strokeWidth="2.6" strokeLinecap="round" />
        <g fill="#7a0610" stroke="#ff8a8f" strokeOpacity=".4"><circle cx="204" cy="176" r="3.6" /><circle cx="306" cy="176" r="3.6" /></g>
        {/* turbin di ujung V */}
        <circle cx="255" cy="222" r="25" fill="#6e0510" stroke="#3a0408" strokeWidth="1.6" />
        <g id="dd-turbine">
          <circle cx="255" cy="222" r="19" fill="url(#dd-g-hub)" stroke="#2c2e35" strokeWidth="2" />
          <g id="dd-turbine-spin" fill="#3d4048">
            <circle cx="255" cy="213" r="2.8" /><circle cx="262.8" cy="217.5" r="2.8" /><circle cx="262.8" cy="226.5" r="2.8" />
            <circle cx="255" cy="231" r="2.8" /><circle cx="247.2" cy="226.5" r="2.8" /><circle cx="247.2" cy="217.5" r="2.8" />
          </g>
          <circle cx="255" cy="222" r="4.2" fill="#0b0c0f" stroke="#55585f" />
        </g>
      </g>

      {/* ===== dagu prisma (diam) ===== */}
      <g id="dd-prism">
        <path d="M206 266 H304 L322 282 V372 L310 386 H200 L188 372 V282 Z" fill="url(#dd-g-silver)" stroke="#3a3e48" strokeWidth="1.8" />
        <path d="M210 270 H300 L316 284" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.4" />
        <path d="M204 284 H306 L310 290 V364 H200 V290 Z" fill="url(#dd-g-prism)" stroke="#5a606c" strokeWidth="1.4" />
        <path id="dd-prism-lit" d="M204 284 H306 L310 290 V364 H200 V290 Z" fill="url(#dd-g-prism-lit)" />
        <g fill="none" stroke="#ffffff" strokeOpacity=".45" strokeWidth="1.3">
          <path d="M210 300 H232 L240 308 H262 M248 324 H270 L278 316 H300 M212 342 H226 L234 350 H252 M262 340 H296 M216 318 H230" />
          <circle cx="262" cy="308" r="2" /><circle cx="248" cy="324" r="2" /><circle cx="252" cy="350" r="2" />
        </g>
        <g id="dd-prism-circuit-lit" fill="none" stroke="#fff" strokeWidth="1.6" filter="url(#dd-f-soft-glow)">
          <path d="M210 300 H232 L240 308 H262 M248 324 H270 L278 316 H300 M212 342 H226 L234 350 H252" />
        </g>
        <path d="M196 376 H314" stroke="#5a606c" strokeWidth="2" />
        <g fill="#c9ced8" stroke="#4a4f5b"><circle cx="196" cy="290" r="2.6" /><circle cx="314" cy="290" r="2.6" /><circle cx="196" cy="366" r="2.6" /><circle cx="314" cy="366" r="2.6" /></g>
      </g>
    

      {calling > 0 && (
        <g key={calling}>
          <Call side="l" x={120} letter={left.letter} name={left.name} color={left.color} />
          <Call side="r" x={390} letter={right.letter} name={right.name} color={right.color} />
        </g>
      )}
    </svg>
  );
}
