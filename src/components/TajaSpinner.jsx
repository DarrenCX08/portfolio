import { useEffect, useRef } from 'react';
import { COLORS, SKILL_DEEP, SKILL_FILL, skillsOf } from '../data.js';
import { ORBIT, SCAN_MS } from '../hooks/useScanner.js';
import { MedalDefs, TAJADOR } from './CoreMedal.jsx';
import { OScanner } from './ScanDriver.jsx';
import { KujakuArt } from './TajadorMedals.jsx';
import SkillIcon from './SkillIcon.jsx';

// Gambar Taja Spinner (kanvas 240x330, pusat cakram di 120,150).
// Urutan lapisan: badan -> baki medali -> medali project -> tutup -> O Scanner.

const DARK = '#4A0409';
const GOLD = 'url(#taja-gold)';
const STEEL = 'url(#taja-steel)';
const KUJAKU = TAJADOR[1];

// Tujuh slot di baki, searah jarum jam. Slot 0 (atas) untuk medali project,
// sisanya diisi medali skill project itu, bergantian kanan-kiri agar seimbang.
const SLOTS = Array.from({ length: 7 }, (_, i) => {
  const a = ((i * (360 / 7) - 90) * Math.PI) / 180;
  return { x: +(67 * Math.cos(a)).toFixed(2), y: +(67 * Math.sin(a)).toFixed(2) };
});
const FILL_ORDER = [1, 6, 2, 5, 3, 4];
const skillAt = (skills, i) => (i === 0 ? null : skills[FILL_ORDER.indexOf(i)]);
const isFilled = (skills, i) => i === 0 || Boolean(skillAt(skills, i));
// Saat (ms) O Scanner tiba di slot i, searah jarum jam dari atas. Slot atas discan
// selagi scanner diam; putarannya dipercepat kuadratik, jadi waktunya akar kuadrat.
const reachedAt = (i) =>
  Math.round((i === 0 ? ORBIT.arrive : ORBIT.start + Math.sqrt(i / 7) * (ORBIT.end - ORBIT.start)) * SCAN_MS);

function Defs() {
  return (
    <svg className="taja-defs" width="0" height="0">
      <defs>
        <MedalDefs prefix="taja" />
        <linearGradient id="taja-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7F889C" />
          <stop offset=".45" stopColor="#F4F6FA" />
          <stop offset="1" stopColor="#8D96AB" />
        </linearGradient>
        <linearGradient id="taja-pearl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".4" stopColor="#D6E6F6" />
          <stop offset=".65" stopColor="#F1E4F6" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="taja-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F23A32" />
          <stop offset="1" stopColor="#8C070D" />
        </linearGradient>
        <radialGradient id="taja-silver" cx=".4" cy=".34" r=".72">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".6" stopColor="#D9DDE6" />
          <stop offset="1" stopColor="#99A1B3" />
        </radialGradient>
        {Object.keys(SKILL_DEEP).map((color) => (
          <radialGradient key={color} id={`taja-skill-${color}`} cx=".34" cy=".28" r=".75">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" />
            <stop offset=".42" stopColor={SKILL_FILL[color]} />
            <stop offset="1" stopColor={SKILL_DEEP[color]} />
          </radialGradient>
        ))}
      </defs>
    </svg>
  );
}

function Body() {
  return (
    <svg className="taja-layer" viewBox="0 0 240 330">
      {/* penjepit hitam di belakang kepala */}
      {[0, 240].map((x) => (
        <g key={x} transform={x ? 'translate(240 0) scale(-1 1)' : undefined} strokeLinejoin="round">
          <path d="M50 12 78 7 90 58 64 68 46 42Z" fill="#1B1D23" stroke="#07080A" strokeWidth="2" />
          <path d="M54 22 70 16 76 44" fill="none" stroke="#8D96AB" strokeWidth="4" />
        </g>
      ))}

      {/* gagang: batang perak dan sayap bawah */}
      <path d="M109 270H131V310H109Z" fill={STEEL} stroke="#3C4150" strokeWidth="2" />
      <path d="M120 274V306" stroke="#5B6377" strokeWidth="3" />
      <path d="M50 298C70 308 92 308 106 302L120 293 134 302C148 308 170 308 190 298C182 318 162 329 143 326L120 315 97 326C78 329 58 318 50 298Z" fill="url(#taja-red)" stroke={DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M72 311 104 311 120 303 136 311 168 311" fill="none" stroke="#FF8A7A" strokeWidth="2" />
      <path d="M74 228H166L152 262 142 279H98L88 262Z" fill="url(#taja-red)" stroke={DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M96 246 104 270H136L144 246M120 252V270" fill="none" stroke="#FF8A7A" strokeWidth="2" />

      {/* kepala dengan jendela putih */}
      <path d="M84 7Q88 0 97 0H143Q152 0 156 7L167 40 178 68H62L73 40Z" fill="url(#taja-red)" stroke={DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M106 15 120 6 134 15V30H106Z" fill="url(#taja-pearl)" stroke="#B9C0D4" strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 10 82 46M150 10 158 46M92 40H148" fill="none" stroke="#FF8A7A" strokeWidth="2" />

      {/* rumah medali */}
      <g transform="translate(120 150)">
        <circle r="106" fill={GOLD} stroke="#6E480A" strokeWidth="2" />
        <circle r="98" fill="#26070A" stroke="#7A5010" strokeWidth="3" />
        <circle r="93" fill="none" stroke="#6E0F14" strokeWidth="2" strokeDasharray="5 6" />
      </g>
    </svg>
  );
}

// Slot kosong: cakram perak dengan tanda silang.
function EmptySlot() {
  return (
    <g strokeLinecap="round">
      <circle r="24" fill="#9199AB" stroke="#4E566A" strokeWidth="2" />
      <circle r="19" fill="#C8CED9" stroke="#6B7388" strokeWidth="1.5" />
      <path d="M-10-10 10 10M10-10-10 10" stroke="#5C6478" strokeWidth="9" />
      <path d="M-10-10 10 10M10-10-10 10" stroke="#F4F6FA" strokeWidth="4.5" />
    </g>
  );
}

function SkillMedal({ skill }) {
  return (
    <g>
      <title>{skill.name}</title>
      <circle r="23" fill={`url(#taja-skill-${skill.color})`} stroke="#C9A24A" strokeWidth="4" />
      <circle r="17" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" />
      <SkillIcon className="taja-skill-icon" icon={skill.icon} size={22} x={-11} y={-11} />
    </g>
  );
}

// Baki perak berputar: tujuh slot yang menyala satu per satu saat discan.
function Tray({ skills, lit, rotation, transition }) {
  return (
    <svg className="taja-tray" viewBox="-104 -104 208 208" style={{ transform: `rotate(${rotation}deg)`, transition }}>
      <circle r="98" fill="url(#taja-silver)" stroke="#555D70" strokeWidth="3" />
      <circle r="94" fill="none" stroke="#8A92A5" strokeWidth="1.5" />

      {/* panel kecil di antara slot dan poros tengah */}
      {SLOTS.map((_, i) => (
        <path key={i} transform={`rotate(${(i + 0.5) * (360 / 7)})`} d="M-9-91H9L4-79H-4Z" fill="#B6BDCB" stroke="#6B7388" strokeWidth="1.5" strokeLinejoin="round" />
      ))}
      <circle r="35" fill="#E4E7EE" stroke="#6B7388" strokeWidth="2" />
      <circle r="17" fill="url(#taja-silver)" stroke="#8A92A5" strokeWidth="1.5" strokeDasharray="9 4" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} transform={`rotate(${angle})`} d="M0-33V-21M-6-30 0-22 6-30" fill="none" stroke="#6B7388" strokeWidth="2" strokeLinejoin="round" />
      ))}

      {SLOTS.map(({ x, y }, i) => {
        const skill = skillAt(skills, i);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {isFilled(skills, i) && <circle className="taja-glow" r="29" fill="#FFB81F" style={{ opacity: lit ? 0.95 : 0, transitionDelay: lit ? `${reachedAt(i)}ms` : '0ms' }} />}
            {skill ? <SkillMedal skill={skill} /> : <EmptySlot />}
          </g>
        );
      })}
    </svg>
  );
}

// Jejak cahaya dan kilatan di atas tutup, mengikuti O Scanner yang berputar.
function Sweep({ skills }) {
  return (
    <svg className="taja-sweep" viewBox="-104 -104 208 208">
      <g transform="rotate(-90)">
        <circle className="taja-trail" r="67" pathLength="100" />
      </g>
      {SLOTS.map(({ x, y }, i) => isFilled(skills, i) && (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="taja-ping" r="27" style={{ animationDelay: `${reachedAt(i)}ms` }} />
        </g>
      ))}
    </svg>
  );
}

// Tutup berengsel di tepi atas, bergambar medali Kujaku.
function Lid({ open }) {
  return (
    <div className="taja-lid-space">
      <svg className={open ? 'taja-lid is-open' : 'taja-lid'} viewBox="-104 -104 208 208">
        <g className="taja-lid-face">
          <circle r="97" fill={KUJAKU.disc} />
          <g transform="scale(1.37)"><KujakuArt medal={KUJAKU} /></g>
          <circle r="96" fill="url(#taja-shine)" />
        </g>
        {[-76, 75].map((y) => <circle key={y} cy={y} r="6" fill="#EEF8FF" stroke={DARK} strokeWidth="2.5" />)}
        <circle r="99.5" fill="none" stroke={GOLD} strokeWidth="8" />
        <circle r="99.5" fill="none" stroke="#8A5E0E" strokeWidth="5" strokeDasharray="2.5 8" />
        <circle r="95" fill="none" stroke="#7A5010" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function TajaSpinner({ project, number, scanner, scale }) {
  const { spin, rotation, insert, close, scan } = scanner;
  const lit = spin === 'scanning' || spin === 'done';
  const loaded = spin !== 'idle';
  const open = spin === 'idle' || spin === 'loaded';
  const skills = skillsOf(project);
  // Klik/seret medali memberinya fokus, lalu tombol itu dinonaktifkan. Fokus yang tertinggal
  // membuat Enter diabaikan (App.jsx melewati Enter bila fokus ada di tombol), jadi lepaskan.
  const tokenRef = useRef(null);
  useEffect(() => {
    if (spin !== 'idle') tokenRef.current?.blur();
  }, [spin]);
  // Baki berputar setelah O Scanner selesai mengelilingi semua medali.
  const turn = `transform ${Math.round((1 - ORBIT.end) * SCAN_MS)}ms cubic-bezier(.45,0,.2,1) ${Math.round(ORBIT.end * SCAN_MS)}ms`;

  return (
    <div style={{ width: Math.round(240 * scale), height: Math.round(330 * scale) }}>
      <div
        className={`taja is-${spin}`}
        style={{ transform: `scale(${scale.toFixed(3)})`, '--scan': `${SCAN_MS}ms` }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); insert(); }}
      >
        <Defs />
        <Body />
        <Tray skills={skills} lit={lit} rotation={rotation} transition={turn} />
        <div className="taja-orbit" style={{ transform: `rotate(${rotation}deg)`, transition: turn }}>
          <button
            ref={tokenRef}
            type="button"
            draggable={spin === 'idle'}
            className={loaded ? 'token is-in' : 'token'}
            aria-label={`Insert ${project.name} medal`}
            disabled={spin !== 'idle'}
            onDragStart={(e) => e.dataTransfer.setData('text/plain', 'medal')}
            onClick={insert}
          >
            <span className="token-face" style={{ background: COLORS[project.c] }}>
              <span className="token-num">{number}</span>
              <span className="token-label">{project.short}</span>
            </span>
          </button>
        </div>
        <Lid open={open} />
        {spin === 'loaded' && <button type="button" className="taja-lid-button" aria-label="Close the lid" onClick={close} />}
        <div className="taja-flash" />
        {spin === 'scanning' && <Sweep skills={skills} />}
        <button
          type="button"
          className="taja-oscanner"
          aria-label="Scan with the O Scanner"
          disabled={spin !== 'closed'}
          onClick={scan}
        >
          <svg viewBox="-146 -146 292 292"><OScanner prefix="taja" /></svg>
        </button>
      </div>
    </div>
  );
}
