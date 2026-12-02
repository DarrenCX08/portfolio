import CoreMedal from './CoreMedal.jsx';

// OOO Driver (tiga slot) dan O Scanner, dipakai oleh ScanTransition.
// Medali berjari-jari 84, jarak antar slot SLOT_GAP.

export const SLOT_GAP = 188;

const CYAN = '#2FC4EE';
const INK = '#08090C';
const STEEL = 'url(#scan-steel)';

function Plate() {
  return (
    <>
      {/* cakram perak di belakang dan penutup samping */}
      <circle r="182" fill={STEEL} stroke={INK} strokeWidth="4" />
      <circle r="166" fill="none" stroke={CYAN} strokeWidth="7" />
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`} stroke={INK} strokeWidth="4" strokeLinejoin="round">
          <path d="M320-108H372L394-84V70L372 94H320Z" fill={STEEL} />
          <path d="M366-70V56" fill="none" />
        </g>
      ))}

      <path d="M-332-126-300-142H300L346-118 364-72V44L300 138 278 150H-310L-338 124-346 62V-100Z" fill="#0D0E12" stroke="#3B404D" strokeWidth="5" strokeLinejoin="round" />

      {/* lingkaran dan jalur sirkuit biru */}
      <g fill="none" stroke={CYAN}>
        <circle r="116" strokeWidth="15" strokeDasharray="150 14 60 12" />
        <circle r="138" strokeWidth="7" strokeDasharray="96 20" />
        <circle r="127" strokeWidth="2" opacity=".7" />
        <path d="M-326 66V28H-305V-8H-282M326-64V-26H303V8H282" strokeWidth="9" strokeLinejoin="round" />
        <path d="M-326 28H-338M326-26H340M-305 48H-290M303-46H288" strokeWidth="6" />
      </g>

      {/* hiasan perak di tepi atas */}
      <g fill={STEEL} stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M-308-142H-248V-122L-262-110H-308Z" />
        <path d="M-128-142H-60V-124L-72-114H-118L-128-124Z" />
        <path d="M60-142H128V-124L118-114H72L60-124Z" />
        <path d="M248-142H300L316-132V-110H262L248-122Z" />
      </g>
    </>
  );
}

export default function ScanDriver({ medals }) {
  return (
    <>
      <Plate />
      {medals.map((m, i) => (
        <g key={m.id} transform={`translate(${(i - 1) * SLOT_GAP} 0)`}>
          <circle r="91" fill="#17181E" stroke="#2E323D" strokeWidth="5" />
          <circle r="68" fill={INK} />
          {/* lorong tempat medali dimasukkan dari atas */}
          <path d="M-52-158H52V-70Q52-46 28-46H-28Q-52-46-52-70Z" fill="#0A0B0F" stroke="#4A505F" strokeWidth="4" strokeLinejoin="round" />
          <g className={`scan-insert scan-insert-${i}`}><CoreMedal medal={m} prefix="scan" /></g>
        </g>
      ))}
      {/* rel perak di bawah dan garis miring di kanan */}
      <g fill={STEEL} stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M-326 118H298L290 138H-318Z" />
        <path d="M364 18V44L300 138 290 124Z" />
      </g>
    </>
  );
}

// O Scanner: cincin emas, lensa setengah lingkaran, dan sabit dengan tiga sensor.
export function OScanner({ prefix = 'scan' }) {
  const gold = `url(#${prefix}-gold)`;
  const pearl = `url(#${prefix}-pearl)`;
  return (
    <>
      <circle r="142" fill={gold} stroke={INK} strokeWidth="3" />
      <circle r="139" fill="none" stroke="#8A5E0E" strokeWidth="5" strokeDasharray="3 6" />
      <circle r="133" fill="#111216" />
      <circle r="106" fill="#17181D" stroke={gold} strokeWidth="10" />
      <circle r="93" fill="#0C0D11" stroke="#2B2E37" strokeWidth="3" />

      {/* sambungan bodi di sisi kiri */}
      <path d="M-14-133-8-60M-8 60-46 125" fill="none" stroke={INK} strokeWidth="9" />
      <path d="M-20-132-14-60V60L-52 122" fill="none" stroke="#3A3F4B" strokeWidth="2" />

      {/* lensa */}
      <path d="M-10-60A60 60 0 0 1-10 60Z" fill={pearl} stroke="#9AA3B8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-8 0H48" stroke="#9AA3B8" strokeWidth="3" />

      {/* sabit sensor */}
      <path d="M45-122A130 130 0 0 1 22 128L16 94C60 82 88 46 88 0C88-40 64-74 30-86Z" fill="#191A20" stroke="#4A505F" strokeWidth="3" strokeLinejoin="round" />
      <g fill="none" stroke="#9AA3B8" strokeWidth="2.5">
        <path d="M58-92C86-74 98-52 102-34M114-30 118-16M118 16 113 32M102 38C96 58 80 78 58 94M42-104 60-110M36 108 54 112" />
        <path d="M70-64 82-70M78 60 90 70" />
      </g>
      {[[97, -56], [114, 0], [97, 55]].map(([x, y]) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <circle r="19" fill="#0C0D11" stroke="#9AA3B8" strokeWidth="2.5" />
          <circle r="11.5" fill={pearl} />
        </g>
      ))}
    </>
  );
}
