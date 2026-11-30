import { COLORS, PROJECTS, TINTS, shortName } from '../data.js';
import MedalWheel from '../components/MedalWheel.jsx';

const WHEEL_ITEMS = PROJECTS.map((p) => ({ key: p.key, c: p.c, label: p.short }));

const SOCKETS = Array.from({ length: 7 }, (_, i) => {
  const a = ((-150 + i * 20) * Math.PI) / 180;
  return { x: Math.round(120 + 100 * Math.cos(a)), y: Math.round(150 - 100 * Math.sin(-a)) };
});

function Scanner({ project, number, scanner, scale }) {
  const { spin, rotation, insert, scan, eject } = scanner;
  const lit = spin === 'scanning' || spin === 'done';
  const loaded = spin !== 'idle';
  const width = Math.round(240 * scale);
  const status = {
    idle: 'DRAG OR CLICK THE MEDAL IN',
    loaded: 'MEDAL SET · PRESS SCAN',
    scanning: 'SCANNING…',
    done: `${shortName(project).toUpperCase()}!`,
  }[spin];

  return (
    <div className="scanner">
      <div style={{ width, height: Math.round(330 * scale) }}>
        <div
          className="device"
          style={{ transform: `scale(${scale.toFixed(3)})` }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); insert(); }}
        >
          <div className="dev-top" />
          <div className="dev-window" />
          <div className="dev-knob" style={{ left: 60 }} />
          <div className="dev-knob" style={{ left: 158 }} />
          <div className="dev-neck" />
          <div className="dev-base" />
          <div className="dev-shell" style={{ boxShadow: `inset 0 0 0 3px #8A6A1E, 0 14px 40px rgba(0,0,0,.5), 0 0 ${lit ? 30 : 0}px rgba(255,90,70,.7)` }} />
          <div className="dev-disc" style={{ transform: `rotate(${rotation}deg)` }}>
            <div />
            <div />
            <div />
          </div>
          {SOCKETS.map((s, i) => {
            const delay = lit ? i * 150 : 0;
            return (
              <div
                key={i}
                className="dev-socket"
                style={{
                  left: s.x,
                  top: s.y,
                  background: lit ? '#FFD45A' : '#5A1014',
                  boxShadow: `0 0 ${lit ? 10 : 0}px #F2B630`,
                  transition: `background 200ms ${delay}ms, box-shadow 200ms ${delay}ms`,
                }}
              />
            );
          })}
          <div className="dev-core" />
          <div
            className="dev-beam"
            style={{
              top: spin === 'scanning' ? 250 : 46,
              opacity: spin === 'scanning' ? 1 : 0,
              transition: spin === 'scanning' ? 'top 1300ms linear, opacity 150ms' : 'opacity 200ms',
            }}
          />
          <button
            type="button"
            draggable="true"
            className="token"
            aria-label={`Insert ${project.name} medal`}
            onDragStart={(e) => e.dataTransfer.setData('text/plain', 'medal')}
            onClick={insert}
            style={{ left: loaded ? 82 : -54, top: loaded ? 112 : 236, background: COLORS[project.c], transform: `rotate(${rotation}deg)` }}
          >
            <span className="token-num">{number}</span>
            <span className="token-label">{project.short}</span>
          </button>
        </div>
      </div>
      <span className="scan-status" style={{ color: spin === 'done' ? '#F2B630' : '#8C94AB' }} aria-live="polite">{status}</span>
      <div className="scan-actions" style={{ width: `max(180px, ${width}px)` }}>
        {spin === 'idle' && <button type="button" className="btn btn-insert" onClick={insert}>INSERT MEDAL</button>}
        {spin === 'loaded' && <button type="button" className="btn btn-scan" onClick={scan}>SCAN ⟳</button>}
        {spin === 'done' && (
          <>
            <a className="btn btn-repo" href={project.url} target="_blank" rel="noreferrer">GITHUB REPO ↗</a>
            {project.web
              ? <a className="btn btn-web" href={project.web} target="_blank" rel="noreferrer">WEBSITE ↗</a>
              : <span className="btn btn-web is-disabled">NO WEBSITE YET</span>}
            <button type="button" className="btn btn-eject" onClick={eject}>EJECT</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Projects({ wheel, scanner, compact, viewport }) {
  const project = PROJECTS[wheel.index];
  const number = String(wheel.index + 1).padStart(2, '0');
  const scale = compact ? 0.85 : Math.max(0.55, Math.min(1, (viewport.vh - 330) / 400));

  return (
    <main className="wheel-screen projects">
      <MedalWheel
        items={WHEEL_ITEMS}
        index={wheel.index}
        turn={wheel.turn}
        compact={compact}
        onPick={(i, isSelected) => { if (!isSelected) wheel.pick(i); }}
      />
      <div className="project-body">
        <div className="project-info">
          <div className="project-tags">
            <span className="project-count">MEDAL {number} / {String(PROJECTS.length).padStart(2, '0')}</span>
            {project.tracks.map((t) => (
              <span key={t} className="chip" style={{ background: t === 'AI' ? TINTS.red : TINTS.blue }}>{t}</span>
            ))}
            <span className="chip chip-outline">{project.role}</span>
          </div>
          <h2>{project.name}</h2>
          <p>{project.desc}</p>
          <div className="project-stack">{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
          <span className="project-full">{project.full}</span>
        </div>
        <Scanner project={project} number={number} scanner={scanner} scale={scale} />
      </div>
    </main>
  );
}
