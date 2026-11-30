import { useEffect, useRef, useState } from 'react';

const HALF_WIPE = 420; // layar diganti saat wipe menutupi seluruh tampilan
const SCREENS = ['title', 'menu', 'about', 'projects', 'stack', 'archives', 'contact'];

const depth = (screen) => (screen === 'title' ? 0 : screen === 'menu' ? 1 : 2);
const urlFor = (screen) => (screen === 'title' ? window.location.pathname + window.location.search : `#/${screen}`);
const screenFromUrl = () => {
  const name = window.location.hash.replace(/^#\/?/, '');
  return SCREENS.includes(name) ? name : 'title';
};

// Layar aktif disimpan di URL (#/projects), sehingga tombol Back browser/HP
// berfungsi dan tiap halaman bisa dibagikan lewat link.
export default function useScreenRouter() {
  const [screen, setScreen] = useState(screenFromUrl);
  const [wipeKey, setWipeKey] = useState(0);
  const shown = useRef(screen); // layar yang sedang tampil
  const target = useRef(screen); // layar tujuan (beda dari `shown` selama wipe)
  const busy = useRef(false);
  const timers = useRef([]);

  const transition = (next, updateHistory) => {
    timers.current.forEach(clearTimeout);
    target.current = next;
    busy.current = true;
    setWipeKey((k) => k + 1);
    timers.current = [
      setTimeout(() => {
        const from = shown.current;
        shown.current = next;
        setScreen(next);
        window.scrollTo(0, 0);
        updateHistory?.(from);
      }, HALF_WIPE),
      setTimeout(() => { busy.current = false; }, HALF_WIPE * 2),
    ];
  };

  const go = (next) => {
    if (busy.current || next === target.current) return;
    transition(next, (from) => {
      const { history } = window;
      if (history.state?.from === next) history.back(); // kembali ke entri sebelumnya
      else if (depth(next) > depth(from)) history.pushState({ from }, '', urlFor(next));
      else history.replaceState(null, '', urlFor(next));
    });
  };

  const onPop = useRef(null);
  onPop.current = () => {
    const next = screenFromUrl();
    if (next !== target.current) transition(next);
  };

  useEffect(() => {
    const listener = () => onPop.current();
    window.history.scrollRestoration = 'manual';
    window.addEventListener('popstate', listener);
    return () => window.removeEventListener('popstate', listener);
  }, []);

  return { screen, wipeKey, go };
}
