import { COLORS, MENU, TINTS } from '../data.js';
import MedalWheel from '../components/MedalWheel.jsx';

export default function Menu({ wheel, compact, onEnter }) {
  const selected = MENU[wheel.index];
  return (
    <main className="wheel-screen menu">
      <MedalWheel
        items={MENU}
        index={wheel.index}
        turn={wheel.turn}
        compact={compact}
        busy={wheel.busy}
        onPick={(i, isSelected) => (isSelected ? onEnter(MENU[i].key) : wheel.pick(i))}
      />
      <div className="menu-info">
        <div className="banner banner-light banner-lg"><span>MAIN MENU</span></div>
        <div className="menu-path">
          <span style={{ background: COLORS[selected.c] }} />
          <span>{selected.path}</span>
        </div>
        <h2>{selected.title}</h2>
        <p>{selected.desc}</p>
        <div className="menu-items">
          {selected.items.map((item) => (
            <span key={item} style={{ background: TINTS[selected.c] }}>{item}</span>
          ))}
        </div>
        <button type="button" className="enter" onClick={() => onEnter(selected.key)}>
          <span style={{ background: COLORS[selected.c] }} />
          ENTER
          <small>↵</small>
        </button>
      </div>
    </main>
  );
}
