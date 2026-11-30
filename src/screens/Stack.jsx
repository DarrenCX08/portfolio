import { useEffect, useState } from 'react';
import { COLORS, PROJECTS, SKILL_PAGES, shortName } from '../data.js';

const DEEP = { red: '#8E1F18', green: '#145C34', yellow: '#9A6A08', blue: '#163E7A', silver: '#6E7584' };
const FILL = { ...COLORS, silver: '#C8CDD8' };
const SLOTS = 12;

const medalFill = (color) => `radial-gradient(circle at 34% 28%, rgba(255,255,255,.6) 0, ${FILL[color]} 42%, ${DEEP[color]} 100%)`;

const usedIn = (skill) => {
  const match = skill.match ?? [skill.name];
  const projects = PROJECTS.filter((p) => p.stack.some((s) => match.includes(s)));
  return projects.length ? `used in ${projects.map(shortName).join(', ')}` : 'coursework & practice';
};

function BinderPage({ page, offset, open, selected, onPick }) {
  return (
    <div className="binder-grid">
      <span className="binder-heading">{page.heading}</span>
      {Array.from({ length: SLOTS }, (_, i) => {
        const skill = page.skills[i];
        const active = open && skill?.name === selected;
        const delay = open ? 700 + (offset + i) * 55 : 0;
        return (
          <div key={i} className="binder-slot">
            <div className="binder-clip" />
            <div className="binder-hole" />
            {skill && (
              <button
                type="button"
                className="skill-medal"
                aria-label={skill.name}
                aria-pressed={active}
                tabIndex={open ? 0 : -1}
                onClick={(e) => { e.stopPropagation(); onPick(skill.name); }}
                style={{
                  background: medalFill(skill.color),
                  boxShadow: `inset 0 0 0 2px rgba(0,0,0,.25), 0 4px 10px rgba(0,0,0,.6), 0 0 0 ${active ? 3 : 0}px #36D6F2`,
                  opacity: open ? 1 : 0,
                  transform: `scale(${open ? (active ? 1.08 : 1) : 0.4})`,
                  transition: `opacity 300ms ${delay}ms, transform 420ms cubic-bezier(.3,1.5,.5,1) ${delay}ms, box-shadow 200ms`,
                }}
              >
                <span>{skill.ab}</span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Stack() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(SKILL_PAGES[0].skills[0].name);
  const [left, right] = SKILL_PAGES;

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 650);
    return () => clearTimeout(t);
  }, []);

  const toggle = () => setOpen((o) => !o);
  const group = SKILL_PAGES.find((p) => p.skills.some((s) => s.name === selected)) ?? left;
  const skill = group.skills.find((s) => s.name === selected) ?? group.skills[0];

  return (
    <main className="stack">
      <div className="stack-head">
        <div className="banner banner-green"><span>STACK &amp; SKILLS</span></div>
        <button type="button" className="binder-toggle" onClick={toggle}>{open ? 'CLOSE BINDER' : 'OPEN BINDER'}</button>
      </div>
      <div className="binder-stage">
        <div className="binder" style={{ transform: `translateX(${open ? 0 : -25}%)` }}>
          <div className="binder-right">
            <BinderPage page={right} offset={6} open={open} selected={selected} onPick={setSelected} />
            <div className="binder-spine" />
          </div>
          <div className="binder-flip" onClick={toggle} style={{ transform: `rotateY(${open ? -180 : 0}deg)` }}>
            <div className="binder-cover">
              <div className="cover-stripes" />
              <div className="cover-disc" />
              <div className="cover-core" />
              <div className="cover-slash" />
              <div className="cover-arc cover-arc-top" />
              <div className="cover-arc cover-arc-bottom" />
              <span>MEDAL BINDER · OPEN</span>
              <div className="cover-latch" />
            </div>
            <div className="binder-left">
              <BinderPage page={left} offset={0} open={open} selected={selected} onPick={setSelected} />
            </div>
          </div>
        </div>
      </div>
      <div className="skill-detail" style={{ opacity: open ? 1 : 0 }} aria-live="polite">
        <div className="skill-dot" style={{ background: medalFill(skill.color) }} />
        <div className="skill-text">
          <span>{skill.name}</span>
          <span>{group.group} · {usedIn(skill)}</span>
        </div>
      </div>
    </main>
  );
}
