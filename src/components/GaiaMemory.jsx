import { useId } from 'react';
import { shortName } from '../data.js';

// Huruf di label memory = huruf pertama nama pendek project.
export const memoryLetter = (project) => shortName(project).charAt(0).toUpperCase();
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
