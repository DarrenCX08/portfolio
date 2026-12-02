import { PROJECTS, TINTS, shortName } from '../data.js';
import MedalWheel from '../components/MedalWheel.jsx';
import TajaSpinner from '../components/TajaSpinner.jsx';

// Di bawah tinggi ini kartu screenshot menabrak footer, jadi disembunyikan.
const SHOT_MIN_HEIGHT = 680;
const WHEEL_ITEMS = PROJECTS.map((p) => ({ key: p.key, c: p.c, label: p.short }));

// Taja Spinner beserta status dan tombolnya. Repo/website baru terbuka setelah discan.
function Scanner({ project, number, scanner, scale }) {
  const { spin, insert, close, scan, eject } = scanner;
  const width = Math.round(240 * scale);
  const status = {
    idle: 'DRAG OR CLICK THE MEDAL IN',
    loaded: 'MEDAL SET · CLOSE THE LID',
    closed: 'LID CLOSED · USE THE O SCANNER',
    scanning: 'SCANNING…',
    done: `${shortName(project).toUpperCase()}!`,
  }[spin];

  return (
    <div className="scanner">
      <TajaSpinner project={project} number={number} scanner={scanner} scale={scale} />
      <span className="scan-status" style={{ color: spin === 'done' ? '#F2B630' : '#8C94AB' }} aria-live="polite">{status}</span>
      <div className="scan-actions" style={{ width: `max(180px, ${width}px)` }}>
        {spin === 'idle' && <button type="button" className="btn btn-insert" onClick={insert}>INSERT MEDAL</button>}
        {spin === 'loaded' && <button type="button" className="btn btn-insert" onClick={close}>CLOSE LID</button>}
        {spin === 'closed' && <button type="button" className="btn btn-scan" onClick={scan}>SCAN ⟳</button>}
        {spin === 'done' && (
          <>
            <a className="btn btn-repo" href={project.url} target="_blank" rel="noreferrer">GITHUB REPO ↗</a>
            {project.web
              ? <a className="btn btn-web" href={project.web} target="_blank" rel="noreferrer">WEBSITE ↗</a>
              : <span className="btn btn-web is-disabled">NO WEBSITE YET</span>}
          </>
        )}
        {(spin === 'loaded' || spin === 'closed' || spin === 'done') && (
          <button type="button" className="btn btn-eject" onClick={eject}>EJECT</button>
        )}
      </div>
    </div>
  );
}

export default function Projects({ wheel, scanner, compact, viewport }) {
  const project = PROJECTS[wheel.index];
  const number = String(wheel.index + 1).padStart(2, '0');
  const scale = compact ? 0.85 : Math.max(0.55, Math.min(1, (viewport.vh - 362) / 400));

  return (
    <main className="wheel-screen projects">
      <MedalWheel
        items={WHEEL_ITEMS}
        index={wheel.index}
        turn={wheel.turn}
        compact={compact}
        busy={wheel.busy}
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
          {project.web && project.shot && viewport.vh >= SHOT_MIN_HEIGHT && (
            <a className="project-shot" href={project.web} target="_blank" rel="noreferrer" aria-label={`${project.name} website preview`}>
              <img src={project.shot} alt={`Screenshot of ${project.name}`} loading="lazy" />
              <span>{project.web.replace(/^https?:\/\//, '')} ↗</span>
            </a>
          )}
        </div>
        <Scanner project={project} number={number} scanner={scanner} scale={scale} />
      </div>
    </main>
  );
}
