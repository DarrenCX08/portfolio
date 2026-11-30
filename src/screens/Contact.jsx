import { useEffect, useRef, useState } from 'react';
import { CONTACTS } from '../data.js';

const part = (left, top, width, height, background, borderRadius = 0, clipPath = 'none') => ({ left, top, width, height, background, borderRadius, clipPath });

// Tampilan & animasi tiap saklar (urutannya sama dengan CONTACTS).
const SWITCHES = [
  {
    glow: '#F0561E', status: '#F0561E', panel: '#F07A3A',
    numBox: { width: 46, height: 44, background: '#0B0C10', clipPath: 'polygon(50% 0,68% 22%,68% 66%,100% 100%,66% 100%,60% 88%,40% 88%,34% 100%,0 100%,32% 66%,32% 22%)' },
    collar: { left: 4, top: 24, width: 112, height: 46, borderRadius: '26px 26px 8px 8px / 20px 20px 8px 8px', background: 'radial-gradient(ellipse at 50% 20%,#FF7A3C,#E04812 70%)' },
    origin: '60px 30px', on: 'translateY(14px)', onTransition: 'transform 220ms cubic-bezier(.3,1.6,.5,1)', offTransition: 'transform 250ms ease-out',
    parts: [
      part(46, 6, 28, 26, 'linear-gradient(90deg,#7E838D,#EEF0F4 45%,#9AA0AA)'),
      part(8, -2, 104, 16, '#15161A', '50% 50% 30% 30% / 100% 100% 30% 30%'),
      part(30, 0, 60, 3, 'rgba(255,255,255,.22)', 2),
    ],
  },
  {
    glow: '#2F45B8', status: '#2F45B8', panel: '#2F45B8',
    numBox: { width: 30, height: 38, borderRadius: 7, background: '#0B0C10' },
    collar: { left: 6, top: 44, width: 108, height: 26, background: '#2F45B8', clipPath: 'polygon(0 0,16% 0,30% 45%,70% 45%,84% 0,100% 0,100% 100%,0 100%)' },
    origin: '60px 50px', on: 'rotate(42deg)', onTransition: 'transform 320ms cubic-bezier(.3,1.7,.5,1)', offTransition: 'transform 250ms ease-out',
    parts: [
      part(42, 10, 36, 40, 'rgba(160,165,176,.9)', 2),
      part(56, 12, 8, 34, 'rgba(255,255,255,.35)'),
      part(8, -2, 104, 18, 'rgba(128,132,142,.92)', 3),
      part(10, 0, 100, 4, 'rgba(255,255,255,.25)'),
      part(3, -14, 20, 30, '#1A1B1F', '4px 4px 1px 1px'),
      part(97, -14, 20, 30, '#1A1B1F', '4px 4px 1px 1px'),
      ...[36, 52, 68, 84].map((x) => part(x, 6, 5, 5, '#2A2B30', '50%')),
    ],
  },
  {
    glow: '#F2D21E', status: '#F2D21E',
    panel: 'linear-gradient(115deg,#F2D21E 0 8%,#15161A 8% 14%,#F2D21E 14% 20%,#15161A 20% 26%,#F2D21E 26% 76%,#15161A 76% 82%,#F2D21E 82%)',
    numBox: { width: 30, height: 38, borderRadius: 7, background: '#0B0C10' },
    collar: { left: 4, top: 40, width: 112, height: 30, borderRadius: '10px 10px 3px 3px', background: '#F2D21E' },
    origin: '60px 30px', on: 'rotateY(1080deg)', onTransition: 'transform 1000ms cubic-bezier(.4,0,.3,1)', offTransition: 'none',
    parts: [
      part(20, 18, 80, 30, 'radial-gradient(ellipse at 50% 30%,#5A5E68,#15161A 72%)', '44% 44% 30% 30% / 70% 70% 30% 30%'),
      part(36, -30, 48, 54, 'linear-gradient(90deg,rgba(28,30,36,.96),rgba(118,122,132,.92) 38%,rgba(40,42,48,.96) 70%,rgba(20,22,26,.96))', '40% 40% 8px 8px / 26% 26% 8px 8px', 'polygon(14% 0,86% 0,94% 55%,100% 100%,0 100%,6% 55%)'),
      ...[[-18, 0.18], [-4, 0.18], [10, 0.14]].map(([y, o]) => part(38, y, 44, 9, `rgba(255,255,255,${o})`, 0, 'polygon(0 70%,100% 0,100% 35%,0 100%)')),
    ],
  },
  {
    glow: '#6FA3D8', status: '#8FBBE8', panel: 'linear-gradient(160deg,#2A4A6E,#16304C)',
    numBox: { width: 30, height: 38, background: 'transparent' },
    collar: { left: 2, top: 40, width: 116, height: 30, borderRadius: '6px 6px 2px 2px', background: 'linear-gradient(180deg,#3A3D45,#121317 70%)' },
    origin: '60px 30px', on: 'rotateX(360deg)', onTransition: 'transform 900ms cubic-bezier(.5,0,.3,1)', offTransition: 'none',
    parts: [
      part(42, -10, 36, 58, 'linear-gradient(90deg,#141519,#4C505A 42%,#2A2C33 62%,#141519)', '18px 18px 6px 6px'),
      part(48, -4, 24, 4, 'rgba(255,255,255,.12)', 2),
      part(50, 4, 20, 7, 'rgba(205,210,220,.55)', '50%'),
      part(46, 22, 28, 3, 'rgba(255,255,255,.1)'),
      ...[24, 74].map((x) => part(x, -2, 22, 52, 'linear-gradient(90deg,#0E0F12,#2E3138 60%,#0E0F12)', '11px 11px 2px 2px')),
    ],
  },
];

function openLink(url) {
  if (url.startsWith('mailto:')) { window.location.href = url; return; }
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url; // pop-up diblokir browser
}

export default function Contact({ viewport }) {
  const [active, setActive] = useState(null);
  const [done, setDone] = useState(false);
  const timers = useRef([]);
  const clear = () => timers.current.forEach(clearTimeout);
  useEffect(() => clear, []);

  const flip = (i, url) => {
    if (active === i) return;
    clear();
    setActive(i);
    setDone(false);
    timers.current = [
      setTimeout(() => { setDone(true); if (url) openLink(url); }, 1100),
      setTimeout(() => { setActive(null); setDone(false); }, 2400),
    ];
  };

  const scale = Math.max(0.5, Math.min(1, (viewport.vh - 420) / 320));

  return (
    <main className="contact">
      <div className="banner banner-blue"><span>CONTACT</span></div>
      <h2>Let&apos;s build something together.</h2>
      <p>Open to internships and collaborations in AI engineering and frontend development. Flip a switch to connect.</p>
      <div className="switch-grid">
        {CONTACTS.map((c, i) => {
          const sw = SWITCHES[i];
          const on = active === i;
          const lamp = on ? 14 : 0;
          const status = on ? (!done ? 'SWITCH ON…' : c.url ? 'LAUNCH ✓' : 'NOT SET YET') : `SWITCH 0${i + 1}`;
          return (
            <button
              type="button"
              key={c.label}
              className="switch-card"
              onClick={() => flip(i, c.url)}
              style={{ boxShadow: `0 0 ${on ? 28 : 0}px ${on ? `${sw.glow}66` : 'transparent'}` }}
            >
              <span className="switch-box" style={{ width: Math.round(120 * scale), height: Math.round(190 * scale) }} aria-hidden="true">
                <span className="switch" style={{ transform: `scale(${scale.toFixed(3)}) translateY(${on ? -10 : 0}px)` }}>
                  <span className="switch-top" style={{ transformOrigin: sw.origin, transform: `perspective(300px) ${on ? sw.on : ''}`, transition: on ? sw.onTransition : sw.offTransition }}>
                    {sw.parts.map((style, j) => <span key={j} className="switch-part" style={style} />)}
                  </span>
                  <span className="switch-collar" style={sw.collar} />
                  <span className="switch-body">
                    <span className="switch-slot" />
                    <span className="switch-arrow" style={{ borderTopColor: on ? '#FF4A3D' : '#B02A22', filter: `drop-shadow(0 0 ${lamp}px #FF4A3D)` }} />
                    <span className="switch-panel" style={{ background: sw.panel, boxShadow: `0 0 ${lamp}px ${sw.glow}` }}>
                      <span className="switch-progress" style={{ width: on ? '100%' : 0, transition: `width ${on ? 1000 : 0}ms linear` }} />
                      <span className="switch-play" />
                      <span className="switch-numbox" style={sw.numBox} />
                      <span className="switch-num">{i + 1}</span>
                    </span>
                    <span className="switch-vent" />
                  </span>
                  <span className="switch-foot" />
                </span>
              </span>
              <span className="switch-text">
                <span className="switch-status" style={{ color: on ? sw.status : '#8C94AB' }}>{status}</span>
                <span className="switch-label">{c.label}</span>
                <span className="switch-value">{c.value}</span>
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
