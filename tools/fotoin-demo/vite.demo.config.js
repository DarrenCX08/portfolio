import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the FOTOIN web app (gretil3/fotoin, web/) in demo mode without touching its source files:
// the API client is swapped for the in-browser mock, BrowserRouter becomes HashRouter (so the static
// host needs no SPA rewrites), root-absolute public asset paths become relative, and a demo notice
// is added. Place this file in the upstream web/ folder; see README.md.
const here = path.dirname(fileURLToPath(import.meta.url));
const norm = (id) => id.replaceAll('\\', '/');

const demoPlugin = () => ({
  name: 'fotoin-demo',
  enforce: 'pre',
  resolveId(id, importer) {
    if (importer && /\/pages\/[^/]+$/.test(norm(importer)) && id === '../api/client.js') {
      return path.resolve(here, 'src/demo/client.demo.js');
    }
    return null;
  },
  transform(code, id) {
    const file = norm(id);
    if (file.endsWith('/src/main.jsx')) {
      return { code: code.replaceAll('BrowserRouter', 'HashRouter') + "\nimport './demo/banner.js';\n", map: null };
    }
    if (file.endsWith('/src/pages/HomePage.jsx')) {
      return { code: code.replaceAll("'/examples/", "'./examples/"), map: null };
    }
    return null;
  },
});

export default defineConfig({
  base: './',
  plugins: [demoPlugin(), react()],
  build: { outDir: 'dist-demo', sourcemap: false, emptyOutDir: true },
});
