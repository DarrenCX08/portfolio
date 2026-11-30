import { useState } from 'react';

// Gambar bulat; menampilkan placeholder kalau `src` kosong atau gagal dimuat.
export default function ImageSlot({ src, alt, placeholder }) {
  const [failed, setFailed] = useState(null);
  if (src && failed !== src) {
    return <img className="slot" src={src} alt={alt} onError={() => setFailed(src)} />;
  }
  return (
    <div className="slot slot-empty">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span>{placeholder}</span>
    </div>
  );
}
