import { useEffect, useRef, useState } from 'react';
import { FAVORITES, MENU, PROJECTS } from './data.js';
import useScanner from './hooks/useScanner.js';
import useViewport, { COMPACT_WIDTH } from './hooks/useViewport.js';
import SpaceBackground from './components/SpaceBackground.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Wipe from './components/Wipe.jsx';
import Title from './screens/Title.jsx';
import Menu from './screens/Menu.jsx';
import Projects from './screens/Projects.jsx';
import About from './screens/About.jsx';
import Stack from './screens/Stack.jsx';
import Archives from './screens/Archives.jsx';
import Contact from './screens/Contact.jsx';

const wrap = (i, n) => ((i % n) + n) % n;

// Posisi roda: `index` = medali terpilih, `turn` = total langkah putaran.
function useWheelState(length) {
  const [state, setState] = useState({ index: 0, turn: 0 });
  const cycle = (d) => setState((s) => ({ index: wrap(s.index + d, length), turn: s.turn + d }));
  const pick = (i) =>
    setState((s) => {
      let diff = i - s.index;
      if (diff > length / 2) diff -= length;
      if (diff < -length / 2) diff += length;
      return { index: i, turn: s.turn + diff };
    });
  return { ...state, cycle, pick };
}

export default function App() {
  const [screen, setScreen] = useState('title');
  const [wipeKey, setWipeKey] = useState(0);
  const [fav, setFav] = useState(0);
  const menu = useWheelState(MENU.length);
  const proj = useWheelState(PROJECTS.length);
  const scanner = useScanner();
  const viewport = useViewport();
  const compact = viewport.vw < COMPACT_WIDTH;
  const busy = useRef(false);

  const go = (next) => {
    if (busy.current) return;
    busy.current = true;
    setWipeKey((k) => k + 1);
    // Layar diganti saat wipe menutupi seluruh tampilan.
    setTimeout(() => {
      setScreen(next);
      window.scrollTo(0, 0);
      setTimeout(() => { busy.current = false; }, 420);
    }, 420);
  };

  const back = () => {
    if (screen === 'menu') go('title');
    else if (screen !== 'title') go('menu');
  };

  const cycleProj = (d) => { scanner.eject(); proj.cycle(d); };
  const pickProj = (i) => { scanner.eject(); proj.pick(i); };

  const onKey = useRef(null);
  onKey.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || ['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key) || /^F\d+$/.test(e.key)) return;
    // Biarkan tombol/link yang sedang fokus menangani Enter & Spasi sendiri.
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a, button')) return;
    if (screen === 'title') { go('menu'); return; }
    const up = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
    const down = e.key === 'ArrowDown' || e.key === 'ArrowRight';
    const step = up ? -1 : down ? 1 : 0;
    if (e.key === 'Escape') back();
    else if (screen === 'menu') {
      if (step) menu.cycle(step);
      if (e.key === 'Enter') go(MENU[menu.index].key);
    } else if (screen === 'projects') {
      if (step) cycleProj(step);
      if (e.key === 'Enter') {
        if (scanner.spin === 'idle') scanner.insert();
        else if (scanner.spin === 'loaded') scanner.scan();
        else if (scanner.spin === 'done') window.open(PROJECTS[proj.index].url, '_blank', 'noopener');
      }
    } else if (screen === 'about' && step) {
      setFav((f) => wrap(f + step, FAVORITES.length));
    }
  };

  useEffect(() => {
    const listener = (e) => onKey.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  // Klik mouse tidak memindahkan fokus, supaya pintasan keyboard tetap jalan.
  const keepFocus = (e) => {
    const button = e.target.closest('button');
    if (!button || button.draggable) return;
    e.preventDefault();
    document.activeElement?.blur();
  };

  const inGame = screen !== 'title';

  return (
    <div className="app" onMouseDown={keepFocus}>
      <SpaceBackground />
      {screen === 'title' && <Title onStart={() => go('menu')} />}
      {inGame && <Header screen={screen} onTitle={() => go('title')} onBack={back} />}
      {screen === 'menu' && <Menu wheel={menu} compact={compact} onEnter={go} />}
      {screen === 'projects' && (
        <Projects wheel={{ ...proj, pick: pickProj }} scanner={scanner} compact={compact} viewport={viewport} />
      )}
      {screen === 'about' && <About fav={fav} onFav={setFav} />}
      {screen === 'stack' && <Stack />}
      {screen === 'archives' && <Archives />}
      {screen === 'contact' && <Contact viewport={viewport} />}
      {inGame && <Footer />}
      <Wipe wipeKey={wipeKey} />
    </div>
  );
}
