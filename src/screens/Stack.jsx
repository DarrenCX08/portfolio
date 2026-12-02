import { useEffect, useState } from 'react';
import { SKILL_CATEGORIES, SKILL_DEEP, SKILL_FILL, SKILL_PAGES, projectsUsing, shortName } from '../data.js';
import SkillIcon from '../components/SkillIcon.jsx';

const SLOTS = 12;

const medalFill = (color) => `radial-gradient(circle at 34% 28%, rgba(255,255,255,.6) 0, ${SKILL_FILL[color]} 42%, ${SKILL_DEEP[color]} 100%)`;

const usedIn = (skill) => {
  const projects = projectsUsing(skill);
  return projects.length ? `used in ${projects.map(shortName).join(', ')}` : skill.note ?? 'coursework & practice';
};

function BinderPage({ page, offset, open, settled, focus, selected, onPick }) {
  return (
    <div className="binder-grid">
      <span className="binder-heading">{page.heading}</span>
      {Array.from({ length: SLOTS }, (_, i) => {
        const skill = page.skills[i];
        const active = open && skill?.name === selected;
        const delay = open && !settled ? 700 + (offset + i) * 55 : 0;
        const lit = !focus || skill?.color === focus;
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
                  boxShadow: `inset 0 0 0 2px rgba(0,0,0,.25), 0 4px 10px rgba(0,0,0,.6), 0 0 0 ${active ? 3 : 0}px #36D6F2${focus && lit ? ', 0 0 16px 4px rgba(255,255,255,.55)' : ''}`,
                  opacity: open ? (lit ? 1 : 0.2) : 0,
                  transform: `scale(${open ? (focus && lit ? 1.1 : active ? 1.08 : lit ? 1 : 0.88) : 0.4})`,
                  transition: `opacity 300ms ${delay}ms, transform 420ms cubic-bezier(.3,1.5,.5,1) ${delay}ms, box-shadow 200ms`,
                }}
              >
                <SkillIcon icon={skill.icon} />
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
  const [settled, setSettled] = useState(false); // entrance animation selesai -> highlight tanpa delay
  const [hover, setHover] = useState(null); // pointer
  const [focused, setFocused] = useState(null); // keyboard focus
  const [pinned, setPinned] = useState(null);
  const focus = hover ?? focused ?? pinned;
  const pickSkill = (name) => { setSettled(true); setSelected(name); }
  const enter = (setter, color) => { setSettled(true); setter(color); }; // interaksi pertama mengakhiri delay masuk
  const [left, right] = SKILL_PAGES;

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 650);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) { setSettled(false); return undefined; }
    const t = setTimeout(() => setSettled(true), 2100);
    return () => clearTimeout(t);
  }, [open]);

  const toggle = () => setOpen((o) => !o);
  const group = SKILL_PAGES.find((p) => p.skills.some((s) => s.name === selected)) ?? left;
  const skill = group.skills.find((s) => s.name === selected) ?? group.skills[0];

  return (
    <main className="stack">
      <div className="stack-head">
        <div className="banner banner-yellow"><span>STACK &amp; SKILLS</span></div>
        <button type="button" className="binder-toggle" onClick={toggle}>{open ? 'CLOSE BINDER' : 'OPEN BINDER'}</button>
      </div>
      <div className="stack-body">
      <div className="binder-stage">
        <div className="binder" style={{ transform: `translateX(${open ? 0 : -25}%)` }}>
          <div className="binder-right">
            <BinderPage page={right} offset={6} open={open} settled={settled} focus={focus} selected={selected} onPick={pickSkill} />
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
              <BinderPage page={left} offset={0} open={open} settled={settled} focus={focus} selected={selected} onPick={pickSkill} />
            </div>
          </div>
        </div>
      </div>
      <aside className="skill-legend" aria-hidden={!open} style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }} aria-label="Medal colors">
        <span className="legend-title">MEDAL COLORS</span>
        {SKILL_CATEGORIES.map((cat) => {
          const count = SKILL_PAGES.flatMap((p) => p.skills).filter((sk) => sk.color === cat.color).length;
          return (
            <button
              key={cat.color}
              type="button"
              className="legend-item"
              aria-pressed={pinned === cat.color}
              tabIndex={open ? 0 : -1}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') enter(setHover, cat.color); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(null); }}
              onFocus={() => enter(setFocused, cat.color)}
              onBlur={() => setFocused(null)}
              onClick={() => setPinned((c) => (c === cat.color ? null : cat.color))}
            >
              <span className="legend-dot" style={{ background: medalFill(cat.color) }} />
              <span className="legend-text">
                <span>{cat.label} <em>{count}</em></span>
                <span>{cat.note}</span>
              </span>
            </button>
          );
        })}
      </aside>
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
