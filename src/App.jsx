import { useEffect, useRef, useState } from 'react';
import { FAVORITES, MENU, PROJECTS, inLibrary } from './data.js';
import useScanner from './hooks/useScanner.js';
import useScreenRouter from './hooks/useScreenRouter.js';
import useViewport, { COMPACT_WIDTH } from './hooks/useViewport.js';
import SpaceBackground from './components/SpaceBackground.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScanTransition from './components/ScanTransition.jsx';
import Title from './screens/Title.jsx';
import Menu from './screens/Menu.jsx';
import Projects from './screens/Projects.jsx';
import About from './screens/About.jsx';
import Stack from './screens/Stack.jsx';
import Archives from './screens/Archives.jsx';
import Contact from './screens/Contact.jsx';
import { WHEEL_SPIN_MS } from './components/MedalWheel.jsx';

const wrap = (i, n) => ((i % n) + n) % n;

// Posisi roda: `index` = medali terpilih, `turn` = total langkah putaran.
// Medali bergeser selama roda berputar, jadi klik saat itu akan mengenai medali lain.
// Setiap putaran (klik maupun keyboard) mengunci klik sampai transisinya selesai.
function useWheelState(length) {
  const [state, setState] = useState({ index: 0, turn: 0 });
  const [busy, setBusy] = useState(false);
  const lockedUntil = useRef(0);
  const timer = useRef(0);
  const spin = () => {
    lockedUntil.current = Date.now() + WHEEL_SPIN_MS;
    setBusy(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setBusy(false), WHEEL_SPIN_MS);
  };
  const cycle = (d) => {
    spin();
    setState((s) => ({ index: wrap(s.index + d, length), turn: s.turn + d }));
  };
  // `force` melewati kunci: memory case di Projects tidak bergeser, jadi klik tak perlu ditahan.
  const pick = (i, force) => {
    if (!force && Date.now() < lockedUntil.current) return false;
    spin();
    setState((s) => {
      let diff = i - s.index;
      if (diff > length / 2) diff -= length;
      if (diff < -length / 2) diff += length;
      return { index: i, turn: s.turn + diff };
    });
    return true;
  };
  return { ...state, busy, cycle, pick };
}

export default function App() {
  const { screen, scan, go } = useScreenRouter();
  const [fav, setFav] = useState(0);
  const menu = useWheelState(MENU.length);
  const proj = useWheelState(PROJECTS.length);
  const scanner = useScanner();
  const viewport = useViewport();
  const compact = viewport.vw < COMPACT_WIDTH;

  const back = () => {
    if (screen === 'menu') go('title');
    else if (screen !== 'title') go('menu');
  };

  const [keyword, setKeyword] = useState(null);
  const pickProj = (i) => { proj.pick(i, true); scanner.eject(); };
  // Dengan kata kunci Gaia Library aktif, ←→ hanya melompati project yang cocok.
  const cycleProj = (d) => {
    if (!keyword) { scanner.eject(); proj.cycle(d); return; }
    const matches = PROJECTS.flatMap((p, i) => (inLibrary(p, keyword) ? [i] : []));
    const pos = matches.indexOf(proj.index);
    const next = matches[wrap((pos < 0 ? (d > 0 ? -1 : 0) : pos) + d, matches.length)];
    if (next !== proj.index) pickProj(next);
  };
  const search = (kw) => {
    setKeyword(kw);
    if (!inLibrary(PROJECTS[proj.index], kw)) pickProj(PROJECTS.findIndex((p) => inLibrary(p, kw)));
  };

  const onKey = useRef(null);
  onKey.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || ['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key) || /^F\d+$/.test(e.key)) return;
    // Enter/Esc yang ditahan tidak boleh berulang (membuka banyak tab, layar bolak-balik).
    if (e.repeat && !e.key.startsWith('Arrow')) {
      if (e.key === 'Enter') e.preventDefault();
      return;
    }
    // Biarkan tombol/link yang sedang fokus menangani Enter & Spasi sendiri.
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a, button')) return;
    if (screen === 'title') { go('menu'); return; }
    // Di About hanya ←→ yang mengganti tab, supaya ↑↓ tetap menggulir halaman.
    const keys = screen === 'about'
      ? { ArrowLeft: -1, ArrowRight: 1 }
      : { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };
    const step = ['menu', 'projects', 'about'].includes(screen) ? (keys[e.key] ?? 0) : 0;
    if (step) {
      e.preventDefault();
      // Medali/tab yang masih fokus akan merebut Enter berikutnya, jadi lepaskan.
      e.target.closest?.('.medal, .fav-tab, .memory-btn, .memory-case-library, .gaia-library button')?.blur();
    }
    if (e.key === 'Escape') back();
    else if (screen === 'menu') {
      if (step) menu.cycle(step);
      if (e.key === 'Enter') go(MENU[menu.index].key);
    } else if (screen === 'projects') {
      if (step) cycleProj(step);
      if (e.key === 'Enter') {
        if (scanner.spin === 'idle') scanner.insert();
        else if (scanner.spin === 'loaded') scanner.close();
        else if (scanner.spin === 'closed') scanner.scan();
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
        <Projects wheel={{ ...proj, pick: pickProj }} scanner={scanner} viewport={viewport} keyword={keyword} onSearch={search} />
      )}
      {screen === 'about' && <About fav={fav} onFav={setFav} />}
      {screen === 'stack' && <Stack />}
      {screen === 'archives' && <Archives />}
      {screen === 'contact' && <Contact viewport={viewport} />}
      {inGame && <Footer screen={screen} />}
      <ScanTransition scan={scan} />
    </div>
  );
}
