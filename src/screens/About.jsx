import { COLORS, FAVORITES, PROFILE, TINTS } from '../data.js';
import ImageSlot from '../components/ImageSlot.jsx';

export default function About({ fav, onFav }) {
  const category = FAVORITES[fav];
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
            <div key={`${category.label}-${i}`} className="fav-card">
              <div style={{ background: TINTS[category.c] }}>
                <ImageSlot src={item.img} alt={item.name} placeholder="Cover" />
              </div>
              <span className="fav-name">{item.name}</span>
              <span className="fav-note">{item.note}</span>
            </div>
          ))}
        </div>
        <div className="fav-blurb" style={{ background: TINTS[category.c] }}>{category.blurb}</div>
      </section>
    </main>
  );
}
