import { useEffect, useRef, useState } from 'react';
import { COLORS, LIBRARY, PROJECTS, TINTS, inLibrary, shortName } from '../data.js';
import { GaiaMemory, memoryLetter } from '../components/GaiaMemory.jsx';

// Di bawah tinggi ini foto barang bukti menabrak memory case, jadi disembunyikan.
const SHOT_MIN_HEIGHT = 700;
const pad = (n) => String(n).padStart(2, '0');
// Caption under the screenshot: the host for an external site, "live demo" for one served from /sites.
const webLabel = (url) => (url.startsWith('/') ? 'live demo' : url.replace(/^https?:\/\//, ''));

// Sisi Cyclone (kiri, hijau): berkas kasus, yaitu apa project-nya.
function CaseFile({ project, number, showShot }) {
  return (
    <section className="wcase-half wcase-cyclone" aria-label="Case file">
      <div className="wcase-file">
        <div className="wcase-stamp">
          <span>CASE FILE No.{number}</span>
          <span>/ {pad(PROJECTS.length)}</span>
        </div>
        <h2>{project.name}</h2>
        <div className="project-tags">
          {project.tracks.map((t) => (
            <span key={t} className="chip" style={{ background: t === 'AI' ? TINTS.red : TINTS.blue }}>{t}</span>
          ))}
          <span className="chip chip-outline">{project.role}</span>
        </div>
        <p>{project.desc}</p>
        <span className="project-full">{project.full}</span>
        {showShot && (
          <a className="wcase-evidence" href={project.web} target="_blank" rel="noreferrer" aria-label={`${project.name} website preview`}>
            <span className="wcase-evidence-tag">EVIDENCE</span>
            <img src={project.shot} alt={`Screenshot of ${project.name}`} loading="lazy" />
            <span>{webLabel(project.web)} ↗</span>
          </a>
        )}
      </div>
    </section>
  );
}

// Sisi kanan (hitam): link ke repo GitHub dan website, plus stack.
function Links({ project }) {
  return (
    <section className="wcase-half wcase-joker" aria-label="Project links">
      <div className="wcase-joker-scroll">
        <div className="wcase-links">
          <div className="wcase-actions">
            <a className="btn btn-repo" href={project.url} target="_blank" rel="noreferrer">GITHUB REPO ↗</a>
            {project.web && <a className="btn btn-web" href={project.web} target="_blank" rel="noreferrer">WEBSITE ↗</a>}
          </div>
          <div className="wcase-stack">
            <span>BUILT WITH</span>
            <div>{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Gaia Library: pilih kata kunci, memory yang tidak cocok diredupkan.
function Library({ keyword, onSearch }) {
  const left = PROJECTS.filter((p) => inLibrary(p, keyword)).length;
  return (
    <div className="gaia-library" role="group" aria-label="Gaia Library search">
      <div className="gaia-library-head">
        <span>GAIA LIBRARY · KEYWORD</span>
        <span>{left} {left === 1 ? 'BOOK' : 'BOOKS'} LEFT</span>
      </div>
      <div className="gaia-library-books">
        <button type="button" aria-pressed={!keyword} onClick={() => onSearch(null)}>ALL</button>
        {LIBRARY.map((k) => (
          <button type="button" key={k} aria-pressed={keyword === k} onClick={() => onSearch(keyword === k ? null : k)}>{k}</button>
        ))}
      </div>
    </div>
  );
}

// Memory case: satu Gaia Memory per project. Memory yang sedang di driver meninggalkan slot kosong.
function MemoryCase({ index, keyword, onPick, library, onLibrary }) {
  const row = useRef(null);
  // Di layar sempit barisnya bisa digeser: bawa memory terpilih ke area yang terlihat.
  // Hanya baris ini yang digeser (bukan scrollIntoView), supaya halaman tidak ikut loncat.
  useEffect(() => {
    const box = row.current.getBoundingClientRect();
    const item = row.current.querySelector('[aria-current="true"]').getBoundingClientRect();
    if (item.left < box.left) row.current.scrollLeft -= box.left - item.left + 10;
    else if (item.right > box.right) row.current.scrollLeft += item.right - box.right + 10;
  }, [index]);

  return (
    <nav className="memory-case" aria-label="Projects">
      <div className="memory-case-row" ref={row}>
        {PROJECTS.map((p, i) => {
          const selected = i === index;
          const match = inLibrary(p, keyword);
          return (
            <button
              type="button"
              key={p.key}
              className="memory-btn"
              aria-label={p.name}
              aria-current={selected}
              disabled={!match}
              style={{ '--mem': COLORS[p.c] }}
              onClick={() => onPick(i, selected)}
            >
              <svg viewBox="0 0 52 172" aria-hidden="true"><GaiaMemory letter={memoryLetter(p)} name={shortName(p).toUpperCase()} color={COLORS[p.c]} /></svg>
              <span>{shortName(p)}</span>
            </button>
          );
        })}
      </div>
      <button type="button" className="memory-case-library" aria-expanded={library} onClick={onLibrary}>
        <span aria-hidden="true">❖</span> {library ? 'CLOSE LIBRARY' : 'SEARCH LIBRARY'}
      </button>
    </nav>
  );
}

export default function Projects({ wheel, viewport, keyword, onSearch }) {
  const [library, setLibrary] = useState(Boolean(keyword));
  const project = PROJECTS[wheel.index];
  const showShot = Boolean(project.web && project.shot) && viewport.vh >= SHOT_MIN_HEIGHT;

  return (
    <main className="wcase" style={{ '--case': COLORS[project.c] }}>
      <div className="wcase-split">
        <CaseFile project={project} number={pad(wheel.index + 1)} showShot={showShot} />
        <div className="wcase-seam" aria-hidden="true" />
        <Links project={project} />
      </div>
      <div className="wcase-bottom">
        {library && <Library keyword={keyword} onSearch={onSearch} />}
        <MemoryCase
          index={wheel.index}
          keyword={keyword}
          onPick={(i, selected) => { if (!selected) wheel.pick(i); }}
          library={library}
          onLibrary={() => setLibrary((v) => !v)}
        />
      </div>
    </main>
  );
}
