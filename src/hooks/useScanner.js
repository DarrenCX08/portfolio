import { useEffect, useRef, useState } from 'react';

// State mesin scan di halaman Projects: idle → loaded → scanning → done.
export default function useScanner() {
  const [spin, setSpin] = useState('idle');
  const [rotation, setRotation] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const insert = () => setSpin((s) => (s === 'idle' ? 'loaded' : s));

  const scan = () => {
    if (spin !== 'loaded') return;
    setSpin('scanning');
    setRotation((r) => r + 720);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSpin('done'), 1450);
  };

  const eject = () => {
    clearTimeout(timer.current);
    setSpin('idle');
  };

  return { spin, rotation, insert, scan, eject };
}
