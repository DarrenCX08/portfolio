import { COLORS, colorOf } from '../data.js';
import { Bubbles, Ripples, SeaPower, Water } from './AquaEffects.jsx';
import CoreMedal, { GATAKIRIBA, LATORARTAR, MEDALS, MedalDefs, SAGOHZO, SHAUTA, TAJADOR } from './CoreMedal.jsx';
import { CloneColumns, Leaves, LogoGhosts, Vines } from './GatakiribaNature.jsx';
import { LionLight, SpeedBack, SpeedFront, SpeedTrails } from './LatorartarSpeed.jsx';
import OLangCircle from './OLangCircle.jsx';
import { Boulders, Debris, GravityWell } from './SagohzoGravity.jsx';
import ScanDriver, { OScanner, SLOT_GAP } from './ScanDriver.jsx';
import { Embers, FireFloor, FireWings } from './TajadorFire.jsx';

// Transisi ala O Scanner: medali masuk ke driver, driver dimiringkan, scanner
// menggesek ketiganya, lalu medali raksasa menyatu jadi lambang dan terbang keluar.
// Semua gerakan ada di styles/scan.css (persentase dari durasi transisi).

const TILT = (25 * Math.PI) / 180; // harus sama dengan rotate(25deg) di scan.css

// Combo menurut warna medal halaman tujuan (`c` di MENU, data.js): medali,
// lambang penutup (`logo`), dan efeknya.
// `Back` (HTML, di belakang panggung), `Aura` (SVG, di belakang medali raksasa),
// `Trail` (SVG, ikut bergerak bersama lambang), dan `Front` (HTML, di depan panggung).
const DEFAULT_COMBO = { medals: MEDALS, logo: 'tatoba' };
const COMBOS = {
  red: { name: 'tajador', medals: TAJADOR, logo: 'tajador', Back: FireFloor, Aura: FireWings, Front: Embers },
  yellow: { name: 'latorartar', medals: LATORARTAR, logo: 'latorartar', Back: SpeedBack, Aura: LionLight, Trail: SpeedTrails, Front: SpeedFront },
  blue: { name: 'shauta', medals: SHAUTA, logo: 'shauta', Back: Water, Aura: SeaPower, Trail: Ripples, Front: Bubbles },
  grey: { name: 'sagohzo', medals: SAGOHZO, logo: 'sagohzo', Back: Boulders, Aura: GravityWell, Front: Debris },
  green: { name: 'gatakiriba', medals: GATAKIRIBA, logo: 'gatakiriba', Back: Vines, Aura: CloneColumns, Trail: LogoGhosts, Front: Leaves },
};

export default function ScanTransition({ scan }) {
  if (!scan) return null;
  const label = scan.to.toUpperCase();
  const { name, medals, logo, Back, Aura, Trail, Front } = COMBOS[colorOf(scan.to)] ?? DEFAULT_COMBO;

  return (
    <div className={name ? `scan scan-${name}` : 'scan'} key={scan.key} style={{ '--t': `${scan.duration}ms` }} aria-hidden="true">
      <div className="scan-cover" />
      {Back && <Back />}
      <svg className="scan-stage" viewBox="-500 -500 1000 1000">
        <defs>
          <MedalDefs prefix="scan" />
          <linearGradient id="scan-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F4F6FA" />
            <stop offset=".5" stopColor="#8D96AB" />
            <stop offset="1" stopColor="#D5DAE6" />
          </linearGradient>
          <linearGradient id="scan-pearl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset=".4" stopColor="#D6E6F6" />
            <stop offset=".65" stopColor="#F1E4F6" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          {medals.map((m) => (
            <radialGradient key={m.id} id={`scan-glow-${m.id}`}>
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor={m.color} stopOpacity=".85" />
              <stop offset="1" stopColor={m.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* 1. driver + scanner */}
        <g className="scan-driver">
          <rect x="-2000" y="-52" width="4000" height="104" fill="#14161C" />
          <path d="M-2000-34H2000M-2000 34H2000" stroke="#6C748A" strokeWidth="5" />
          <g className="scan-plate">
            <ScanDriver medals={medals} />
            <g className="scan-reader">
              <path d="M-250-16H-132V16H-250Z" fill="#36D6F2" opacity=".35" />
              {/* lawan kemiringan driver supaya scanner tetap tegak */}
              <g transform="rotate(-25)"><OScanner /></g>
            </g>
            {/* kilatan di atas scanner supaya terlihat saat medali digesek */}
            {medals.map((m, i) => (
              <g key={m.id} transform={`translate(${(i - 1) * SLOT_GAP} 0)`}>
                <g className={`scan-flash scan-flash-${i}`}>
                  <circle r="190" fill={`url(#scan-glow-${m.id})`} />
                </g>
                <g className={`scan-ripple scan-flash-${i}`}>
                  <circle r="92" fill="none" stroke={m.color} strokeWidth="10" />
                </g>
              </g>
            ))}
          </g>
        </g>

        {/* 2. pusaran medali */}
        <g className="scan-vortex">
          {[400, 520].map((radius, ring) => (
            <g key={radius} className={`scan-ring scan-ring-${ring}`}>
              <circle r={radius} fill="none" stroke="#F7D876" strokeWidth="3" strokeDasharray="60 30" opacity=".5" />
              {Array.from({ length: 9 }, (_, i) => {
                const a = (i / 9) * Math.PI * 2;
                return (
                  <g key={i} transform={`translate(${radius * Math.cos(a)} ${radius * Math.sin(a)}) scale(.42)`}>
                    <CoreMedal medal={medals[(i + ring) % 3]} prefix="scan" />
                  </g>
                );
              })}
            </g>
          ))}
        </g>

        {Aura && <Aura medals={medals} />}

        {/* 3. tiga medali raksasa: dari slot menjadi satu kolom */}
        {medals.map((m, i) => (
          <g
            key={m.id}
            className="scan-vision"
            style={{
              '--x': `${(i - 1) * SLOT_GAP * Math.cos(TILT)}px`,
              '--y': `${(i - 1) * SLOT_GAP * Math.sin(TILT)}px`,
              '--col': `${(i - 1) * 245}px`,
            }}
          >
            <circle r="150" fill={`url(#scan-glow-${m.id})`} opacity=".8" />
            <CoreMedal medal={m} prefix="scan" />
            <circle r="102" fill="none" stroke={m.color} strokeWidth="7" strokeDasharray="38 16" />
          </g>
        ))}

        {/* 4. lambang gabungan + nama halaman tujuan */}
        <g className="scan-emblem">
          {Trail && <Trail />}
          <OLangCircle name={logo} />
        </g>
        <g className="scan-name">
          <path d="M-300 262H330L300 358H-330Z" fill="#F3F5FA" stroke={COLORS.ink} strokeWidth="6" />
          <text y="312" textAnchor="middle" dominantBaseline="central">{label}</text>
        </g>
      </svg>
      {Front && <Front />}
      <div className="scan-white" />
    </div>
  );
}
