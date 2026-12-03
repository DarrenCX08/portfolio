import { PROFILE } from '../data.js';
import CoreMedal, { MEDALS, MedalDefs, PUTOTYRA } from '../components/CoreMedal.jsx';
import ElementRing, { ELEMENTS, useRingCycle } from '../components/ElementRing.jsx';

export default function Title({ onStart }) {
  const [first, ...rest] = PROFILE.name.toUpperCase().split(' ');
  const ring = useRingCycle();
  const secret = ring.stage && ring.stage !== 'break';
  const topMedals = ring.stage === 'invade' || ring.stage === 'berserk' ? PUTOTYRA : MEDALS;
  return (
    <div className="title" onClick={onStart}>
      <div className="title-rings" aria-hidden="true">
        <div>
          <div className="ring-dashed" />
          <div className="ring-thin" />
          <ElementRing index={ring.index} stage={ring.stage} crowd={ring.crowd} />
        </div>
      </div>

      <span className="title-edition">PORTFOLIO</span>
      {/* Ikut jadi PuToTyra saat easter egg; hanya menyala saat retakan langka. */}
      <div className={ring.stage === 'break' ? 'title-medals is-break' : 'title-medals'} aria-hidden="true">
        {topMedals.map((medal, i) => (
          <svg key={medal.id} viewBox="-85 -85 170 170" style={{ animationDelay: `${250 + i * 180}ms` }}>
            <defs><MedalDefs prefix={`title-${medal.id}`} /></defs>
            <CoreMedal medal={medal} prefix={`title-${medal.id}`} />
          </svg>
        ))}
      </div>
      <div className="title-name">
        <h1><span>{first}</span> <span>{rest.join(' ')}</span></h1>
        {/* Klik di sini hanya mengganti combo cincin, tidak memulai. */}
        <div className={secret ? 'title-stripes is-secret' : 'title-stripes'} role="group" aria-label="Ring combo" onClick={(e) => e.stopPropagation()}>
          {ELEMENTS.map(({ id, name, color }, i) => (
            <button key={id} type="button" aria-label={name} aria-pressed={!secret && i === ring.index} title={name} onClick={() => ring.select(i)}>
              <span style={{ background: color }} />
            </button>
          ))}
        </div>
        <span className="title-roles">{PROFILE.roles}</span>
      </div>
      <button type="button" className="press-start">
        <span />
        PRESS ANY BUTTON
      </button>
      <span className="title-credit">© {PROFILE.year} {PROFILE.name} · github.com/{PROFILE.github}</span>
    </div>
  );
}
