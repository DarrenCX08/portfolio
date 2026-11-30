import { useEffect, useState } from 'react';

// Di bawah lebar ini roda medali pindah ke atas (lihat styles/responsive.css).
export const COMPACT_WIDTH = 860;

const read = () => ({ vw: window.innerWidth, vh: window.innerHeight });

export default function useViewport() {
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}
