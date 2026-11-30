import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run preview` memakai security header yang sama dengan production (vercel.json).
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
const headers = Object.fromEntries(vercel.headers[0].headers.map((h) => [h.key, h.value]));

// Preview link (WhatsApp, LinkedIn, dll.) butuh URL gambar yang absolut.
// Vercel mengisi VERCEL_PROJECT_PRODUCTION_URL saat build.
function socialImage() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = `${host ? `https://${host}` : ''}/og.png`;
  return {
    name: 'social-image',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { property: 'og:image', content: url }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
    ],
  };
}

export default defineConfig({
  plugins: [react(), socialImage()],
  preview: { headers },
});
