import { COLORS, PROFILE } from '../data.js';
import CoreMedal, { MEDALS, MedalDefs } from '../components/CoreMedal.jsx';

const ORBITERS = [COLORS.red, COLORS.yellow, COLORS.green, COLORS.blue];

export default function Title({ onStart }) {
  const [first, ...rest] = PROFILE.name.toUpperCase().split(' ');
  return (
    <div className="title" onClick={onStart}>
      <div className="title-rings" aria-hidden="true">
        <div>
          <div className="ring-color" />
          <div className="ring-dashed" />
          <div className="ring-thin" />
          {ORBITERS.map((color, i) => (
            <div key={color} className="ring-orbit" style={{ animationDelay: `-${i * 7.5}s` }}>
              <span style={{ background: color }} />
            </div>
          ))}
        </div>
      </div>

      <span className="title-edition">PORTFOLIO · CLIMAX EDITION</span>
      <div className="title-medals" aria-hidden="true">
        {MEDALS.map((medal, i) => (
          <svg key={medal.id} viewBox="-85 -85 170 170" style={{ animationDelay: `${250 + i * 180}ms` }}>
            <defs><MedalDefs prefix={`title-${medal.id}`} /></defs>
            <CoreMedal medal={medal} prefix={`title-${medal.id}`} />
          </svg>
        ))}
      </div>
      <div className="title-name">
        <h1><span>{first}</span> <span>{rest.join(' ')}</span></h1>
        <div className="title-stripes">{ORBITERS.map((color) => <span key={color} style={{ background: color }} />)}</div>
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
