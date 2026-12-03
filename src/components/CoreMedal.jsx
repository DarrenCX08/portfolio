import { COLORS } from '../data.js';
import { CheetahArt, LionArt, ToraArt } from './LatorartarMedals.jsx';
import { BattaArt, GorillaArt, KamakiriArt, KuwagataArt, SaiArt, ShachiArt, TakoArt, UnagiArt, ZouArt } from './LogoMedals.jsx';
import { PteraArt, TriceraArt, TyrannoArt } from './PutotyraMedals.jsx';
import { CondorArt, KujakuArt } from './TajadorMedals.jsx';

// Core Medal OOO (Taka, Tora, Batta, Kujaku, Condor, Lion, Cheetah, Kuwagata, Kamakiri), digambar ulang sebagai SVG.
// Radius medali 84. `half` = sisi kanan yang dicerminkan ke kiri, `center` = bagian tengah.
// Bentuk `open` adalah garis timbul, bentuk lain bidang timbul.

const shape = (d) => ({ d });
const open = (d) => ({ d, open: true });

export const MEDALS = [
  {
    id: 'taka',
    color: COLORS.red,
    disc: '#9C0C12',
    relief: '#CB1D20',
    line: '#350105',
    half: [
      // sayap: bulu melengkung berlapis
      shape('M17-6C29-12 32-27 27-43C43-30 45-7 24 7L17 3Z'),
      shape('M18 11C40 6 49-18 41-45C61-27 61 8 23 22L17 18Z'),
      shape('M16 26C46 27 65 1 56-31C74-4 61 37 20 37L14 32Z'),
      shape('M13 41C29 43 43 40 53 29C47 47 31 55 14 51Z'),
      open('M22-1C31-9 33-18 32-28M26 14C42 6 49-10 47-27M24 30C44 29 58 15 60-4'),
    ],
    center: [
      // badan, ekor, lalu kepala menghadap kanan
      shape('M-8-17-20-7-13 11-7 22-15 49-6 41 0 54 6 41 15 49 7 22 13 11 20-7 8-17Z'),
      open('M-12-4 0 8 12-4M0 8V34M-6 20-9 40M6 20 9 40'),
      shape('M-9-15-11-32C-10-43 2-47 11-40L25-34C28-30 27-25 24-21L20-28 9-27 7-18 9-14 0-8Z'),
      open('M10-34 22-31M-3-26 0-16'),
      shape('M0-38 7-37 4-32-1-34Z'),
    ],
  },
  { id: 'tora', color: COLORS.yellow, disc: '#B65A08', relief: '#F4C23E', line: '#5A2D00', Art: ToraArt, pins: [-56, 55] },
  { id: 'batta', color: COLORS.green, disc: '#031208', relief: '#0CCC54', line: '#012B27', Art: BattaArt, pins: [] },
];

const KUJAKU = { id: 'kujaku', color: '#FF7A1F', disc: '#A8140F', relief: '#F5120C', line: '#5C0503', Art: KujakuArt, pins: [-56, 55] };
const CONDOR = { id: 'condor', color: '#FF2D1F', disc: '#8C0710', relief: '#BC1019', line: '#380105', Art: CondorArt };

// Combo Tajador: Taka, Kujaku, Condor.
export const TAJADOR = [MEDALS[0], KUJAKU, CONDOR];

const LION = { id: 'lion', color: '#FFD21F', disc: '#B65A08', relief: '#F4C23E', line: '#5A2D00', Art: LionArt, pins: [-53, 54] };
const CHEETAH = { id: 'cheetah', color: '#FFEF8A', disc: '#B65A08', relief: '#F4C23E', line: '#5A2D00', Art: CheetahArt, pins: [-55, 55] };

// Combo Latorartar: Lion, Tora, Cheetah.
export const LATORARTAR = [LION, MEDALS[1], CHEETAH];

const KUWAGATA = { id: 'kuwagata', color: '#34E0A5', disc: '#04150D', relief: '#34CC7C', line: '#022B21', Art: KuwagataArt, pins: [] };
const KAMAKIRI = { id: 'kamakiri', color: '#9BFF47', disc: '#0A1404', relief: '#84DC2C', line: '#1B4204', Art: KamakiriArt, pins: [] };

// Combo Gatakiriba: Kuwagata, Kamakiri, Batta.
export const GATAKIRIBA = [KUWAGATA, KAMAKIRI, MEDALS[2]];

const SAI = { id: 'sai', color: '#C5D3EE', disc: '#0B0C10', relief: '#DCDEE3', line: '#1A1C22', Art: SaiArt, pins: [] };
const GORILLA = { id: 'gorilla', color: '#A3AFC8', disc: '#0B0C10', relief: '#B4B8C0', line: '#1A1C22', Art: GorillaArt, pins: [] };
const ZOU = { id: 'zou', color: '#8797B8', disc: '#0B0C10', relief: '#8E939D', line: '#1A1C22', Art: ZouArt, pins: [] };

// Combo Sagohzo: Sai, Gorilla, Zou.
export const SAGOHZO = [SAI, GORILLA, ZOU];

const SHACHI = { id: 'shachi', color: '#7B63F0', disc: '#070618', relief: '#5B45C8', line: '#120C3A', Art: ShachiArt, pins: [] };
const UNAGI = { id: 'unagi', color: '#3C6BFF', disc: '#030818', relief: '#042CFC', line: '#020A3A', Art: UnagiArt, pins: [] };
const TAKO = { id: 'tako', color: '#6FB7FF', disc: '#050A1C', relief: '#4C6CF4', line: '#0B1440', Art: TakoArt, pins: [] };

// Combo Shauta: Shachi, Unagi, Tako.
export const SHAUTA = [SHACHI, UNAGI, TAKO];

const PTERA = { id: 'ptera', color: '#C75FA6', disc: '#8E2A72', relief: '#CF63AC', line: '#3F0B34', Art: PteraArt, pins: [-55, 54] };
const TRICERA = { id: 'tricera', color: '#D65C8A', disc: '#A82E3C', relief: '#DA5F8C', line: '#4A0C18', Art: TriceraArt, pins: [-55, 54] };
const TYRANNO = { id: 'tyranno', color: '#98619E', disc: '#4E2478', relief: '#9C66AA', line: '#1E0838', Art: TyrannoArt, pins: [-55, 54] };

// Combo PuToTyra: Ptera, Tricera, Tyranno.
export const PUTOTYRA = [PTERA, TRICERA, TYRANNO];

function MedalArt({ medal }) {
  if (medal.Art) return <medal.Art medal={medal} />;

  const draw = ({ d, open: isLine }, i) =>
    isLine ? (
      <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={d} stroke={medal.line} strokeWidth="7" />
        <path d={d} stroke={medal.relief} strokeWidth="3.5" />
      </g>
    ) : (
      <path key={i} d={d} fill={medal.relief} stroke={medal.line} strokeWidth="2.5" strokeLinejoin="round" />
    );

  return (
    <>
      {medal.half.map(draw)}
      <g transform="scale(-1 1)">{medal.half.map(draw)}</g>
      {medal.center.map(draw)}
    </>
  );
}

// Gradasi yang dipakai medali. Taruh sekali di tiap <svg>, dengan `prefix` unik.
export function MedalDefs({ prefix }) {
  return (
    <>
      <linearGradient id={`${prefix}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF0B0" />
        <stop offset=".45" stopColor="#E0A92C" />
        <stop offset=".65" stopColor="#F9D45E" />
        <stop offset="1" stopColor="#9A6A10" />
      </linearGradient>
      <radialGradient id={`${prefix}-shine`} cx=".35" cy=".28" r=".75">
        <stop offset="0" stopColor="#fff" stopOpacity=".4" />
        <stop offset=".55" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".3" />
      </radialGradient>
    </>
  );
}

export default function CoreMedal({ medal, prefix }) {
  return (
    <>
      <circle r="83" fill={`url(#${prefix}-gold)`} stroke="#6E480A" strokeWidth="2" />
      <circle r="80" fill="none" stroke="#8A5E0E" strokeWidth="5" strokeDasharray="2.5 8" />
      <circle r="70" fill={medal.disc} stroke="#7A5010" strokeWidth="3" />
      <MedalArt medal={medal} />
      <circle r="69" fill={`url(#${prefix}-shine)`} />
      {(medal.pins ?? [-57, 59]).map((y) => (
        <circle key={y} cy={y} r="5" fill="#EEF8FF" stroke={medal.line} strokeWidth="2.5" />
      ))}
    </>
  );
}
