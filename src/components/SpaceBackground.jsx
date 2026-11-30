import { memo } from 'react';
import { COLORS } from '../data.js';
import Rocket from './Rocket.jsx';

// Posisi bintang acak tapi tetap sama di setiap kunjungan (seeded).
const STARS = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const accents = [COLORS.red, COLORS.yellow, COLORS.green, COLORS.blue];
  return Array.from({ length: 110 }, (_, i) => {
    const big = rnd() > 0.85;
    return {
      left: `${rnd() * 100}%`,
      top: `${rnd() * 100}%`,
      width: big ? 5 : 2.5,
      height: big ? 5 : 2.5,
      background: big ? accents[i % 4] : '#A9B3CC',
      animation: `twinkle ${2 + rnd() * 4}s ease-in-out ${-rnd() * 6}s infinite`,
    };
  });
})();

const stars = () => STARS.map((style, i) => <span key={i} className="star" style={style} />);

function SpaceBackground() {
  return (
    <div className="space" aria-hidden="true">
      <div className="starfield">
        <div style={{ inset: '0 50% 0 0' }}>{stars()}</div>
        <div style={{ inset: '0 0 0 50%' }}>{stars()}</div>
      </div>
      <div className="moon">
        <span style={{ left: '30%', top: '52%', width: '14%', height: '14%' }} />
        <span style={{ left: '58%', top: '30%', width: '9%', height: '9%' }} />
        <span style={{ left: '55%', top: '64%', width: '6%', height: '6%' }} />
      </div>
      <div className="orbit orbit-moon"><span /></div>
      <div className="orbit orbit-plain" />
      <div className="orbit orbit-low"><span /></div>
      <div className="rocket-path" style={{ left: '-12vmax', bottom: '-24vmax', animation: 'fly 26s linear 1s infinite' }}>
        <Rocket />
      </div>
      <div className="rocket-path" style={{ right: '-12vmax', bottom: '-30vmax', opacity: 0.8, animation: 'flyl 38s linear 9s infinite' }}>
        <Rocket s={0.6} />
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          className="shooting-star"
          style={{ right: `${-5 + i * 30}%`, top: `${8 + i * 22}%`, animation: `shoot ${11 + i * 6}s ease-out ${3 + i * 5}s infinite` }}
        />
      ))}
    </div>
  );
}

export default memo(SpaceBackground);
