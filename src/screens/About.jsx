import { useEffect, useRef, useState } from 'react';
import { COLORS, FAVORITES, PROFILE, TINTS } from '../data.js';
import ImageSlot from '../components/ImageSlot.jsx';

// Satu lagu diputar pada satu waktu; piringan berputar saat lagu diputar.
function Disc({ item, tint, playing, volume, onToggle }) {
  const audio = useRef(null);
  useEffect(() => { if (audio.current) audio.current.volume = volume * (item.gain ?? 1); }, [volume, item.gain]);
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (playing) { el.currentTime = item.start ?? 0; el.play().catch(() => onToggle(false)); }
    else el.pause();
  }, [playing]);
  return (
    <>
      <button type="button" className={`disc${playing ? ' is-playing' : ''}`} style={{ background: tint }} aria-pressed={playing} aria-label={`${playing ? 'Pause' : 'Play'} ${item.name}`} onClick={() => onToggle(!playing)}>
        <span className="disc-spin"><ImageSlot src={item.img} alt="" placeholder="Cover" /></span>
        <span className="disc-hole" />
        <span className="disc-icon" aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
      </button>
      <audio ref={audio} src={item.audio} preload="none" onEnded={() => onToggle(false)} onTimeUpdate={(e) => { if (item.end && e.currentTarget.currentTime >= item.end) onToggle(false); }} />
    </>
  );
}

export default function About({ fav, onFav }) {
  const category = FAVORITES[fav];
  const [playing, setPlaying] = useState(null);
  const [volume, setVolume] = useState(0.1);
  useEffect(() => setPlaying(null), [fav]);
  return (
    <main className="about">
      <section className="about-me">
        <div className="banner banner-green"><span>ABOUT ME</span></div>
        <div className="about-photo">
          <ImageSlot src={PROFILE.photo} alt={PROFILE.name} placeholder="Your photo" />
        </div>
        <h2>{PROFILE.name}</h2>
        <span className="about-roles">{PROFILE.roles}</span>
        <p>{PROFILE.bio}</p>
        <div className="about-facts">
          <span>GITHUB</span>
          <a href={`https://github.com/${PROFILE.github}`} target="_blank" rel="noreferrer">{PROFILE.github}</a>
          <span>STATUS</span>
          <span>{PROFILE.status}</span>
          <span>PATH</span>
          <span>{PROFILE.path}</span>
        </div>
        {PROFILE.cv
          ? <a className="cv" href={PROFILE.cv} download>DOWNLOAD CV ↓</a>
          : <span className="cv is-disabled">CV COMING SOON</span>}
      </section>
      <section className="collection">
        <div className="collection-head">
          <span>COLLECTION</span>
          <h3>Things I love</h3>
        </div>
        <div className="fav-tabs">
          {FAVORITES.map((t, i) => (
            <button type="button" key={t.label} className="fav-tab" aria-pressed={i === fav} onClick={() => onFav(i)}>
              <span style={{ background: COLORS[t.c] }} />
              {t.label}
            </button>
          ))}
        </div>
        <div className="fav-grid">
          {category.items.map((item, i) => (
            <div key={`${category.label}-${i}`} className={`fav-card fav-${category.shape}`}>
              {item.audio
                ? <Disc item={item} tint={TINTS[category.c]} playing={playing === i} volume={volume} onToggle={(on) => setPlaying((cur) => (on ? i : cur === i ? null : cur))} />
                : <div className="fav-art" style={{ background: TINTS[category.c] }}>
                    <ImageSlot src={item.img} alt={item.name} placeholder="Cover" />
                  </div>}
              <span className="fav-name">{item.name}</span>
              <span className="fav-note">{item.note}</span>
            </div>
          ))}
        </div>
        {category.shape === 'disc' && (
          <label className="vol">
            <span>VOLUME</span>
            <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Music volume" />
            <span>{Math.round(volume * 100)}%</span>
          </label>
        )}
        <div className="fav-blurb" style={{ background: TINTS[category.c] }}>{category.blurb}</div>
      </section>
    </main>
  );
}
