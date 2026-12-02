import { useEffect, useRef, useState } from 'react';
import { colorOf } from '../data.js';

// Lama transisi O Scanner; halaman ber-combo lebih lama supaya efeknya (api Tajador,
// kecepatan Latorartar, alam Gatakiriba, gempa Sagohzo, laut Shauta) sempat terlihat.
const durationFor = (screen) => (['red', 'yellow', 'green', 'grey', 'blue'].includes(colorOf(screen)) ? 1900 : 1300);
const SWAP_AT = 0.68; // bagian durasi saat layar diganti (tampilan tertutup penuh)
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
  const [scan, setScan] = useState(null); // { key, to, duration } selama transisi berjalan
  const shown = useRef(screen); // layar yang sedang tampil
  const target = useRef(screen); // layar tujuan (beda dari `shown` selama transisi)
  const busy = useRef(false);
  const timers = useRef([]);
  const scanCount = useRef(0);

  const transition = (next, updateHistory) => {
    timers.current.forEach(clearTimeout);
    target.current = next;

    const swap = () => {
      const from = shown.current;
      shown.current = next;
      setScreen(next);
      window.scrollTo(0, 0);
      updateHistory?.(from);
    };
    const finish = () => {
      busy.current = false;
      setScan(null);
    };

    // Transisi hanya saat masuk lebih dalam; kembali (dan pengguna yang mematikan
    // animasi) langsung pindah halaman.
    const entering = depth(next) > depth(shown.current);
    if (!entering || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap();
      finish();
      return;
    }

    busy.current = true;
    scanCount.current += 1;
    const duration = durationFor(next);
    setScan({ key: scanCount.current, to: next, duration });
    timers.current = [setTimeout(swap, duration * SWAP_AT), setTimeout(finish, duration)];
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

  return { screen, scan, go };
}
