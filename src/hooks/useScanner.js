import { useEffect, useRef, useState } from 'react';

// Lama scan di halaman Projects. O Scanner tiba di atas (arrive), diam sebentar,
// lalu berputar makin cepat dari start sampai end. Nilainya bagian dari SCAN_MS dan
// harus sama dengan keyframes tajaOrbit & tajaTrail.
export const SCAN_MS = 1900;
export const ORBIT = { arrive: 0.12, start: 0.38, end: 0.74 };

// State Taja Spinner: idle → loaded → closed → scanning → done.
export default function useScanner() {
  const [spin, setSpin] = useState('idle');
  const [rotation, setRotation] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const insert = () => setSpin((s) => (s === 'idle' ? 'loaded' : s));

  const close = () => setSpin((s) => (s === 'loaded' ? 'closed' : s));

  const scan = () => {
    if (spin !== 'closed') return;
    setSpin('scanning');
    setRotation((r) => r + 720);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSpin('done'), SCAN_MS);
  };

  const eject = () => {
    clearTimeout(timer.current);
    setSpin('idle');
  };

  return { spin, rotation, insert, close, scan, eject };
}
