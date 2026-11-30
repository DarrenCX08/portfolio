import { ARCHIVE_EXTRA, COLORS, PROJECTS } from '../data.js';

const REPOS = [...PROJECTS, ...ARCHIVE_EXTRA];

export default function Archives() {
  return (
    <main className="archives">
      <div className="archives-head">
        <div className="banner banner-light"><span>ARCHIVES</span></div>
        <p>Every repository I own or have committed to.</p>
      </div>
      <div className="repo-list">
        {REPOS.map((r, i) => (
          <a key={r.key} className="repo" href={r.url} target="_blank" rel="noreferrer">
            <span className="repo-num" style={{ background: COLORS[r.c] }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="repo-name">
              <span>{r.name}</span>
              <span>{r.full}</span>
            </div>
            <span className="repo-lang">{r.lang}</span>
            <span className="chip chip-outline">{r.role}</span>
            <span className="repo-arrow">↗</span>
          </a>
        ))}
      </div>
    </main>
  );
}
