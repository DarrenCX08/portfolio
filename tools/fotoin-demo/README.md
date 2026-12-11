# FOTOIN demo layer

Source for the demo served at `public/sites/fotoin/app/`. It runs the real front end of
[gretil3/fotoin](https://github.com/gretil3/fotoin) (MIT) with the API replaced by an in-browser mock,
so no server is needed. Only the built output is served; this folder is what produced it.

Built from upstream commit `d0daad0ca7e2d82524758cfb02b6ed1fb0b3a3d9` (2026-12-02).

## What it changes (without editing upstream files)

- `src/demo/client.demo.js` replaces `web/src/api/client.js`. The catalog is the real one, orders live
  in memory, and "generation" is a canvas composite of the visitor's photo on each style's background.
  There is no AI and no background removal; payment and the reviewer are simulated.
- `vite.demo.config.js` swaps the client in, turns `BrowserRouter` into `HashRouter`, makes the
  `/examples/...` paths relative, and injects `src/demo/banner.js` (the demo notice with sample photos).
- `src/demo/catalog.json` is generated from the upstream `catalog.js` by `gen-catalog.mjs`.

## Rebuild

```bash
git clone https://github.com/gretil3/fotoin.git && cd fotoin && git checkout d0daad0
# Work on a copy of web/ outside the monorepo so only the web dependencies are installed.
cp -r web ../fotoin-web && cd ../fotoin-web
cp -r <this folder>/src/demo src/demo
cp <this folder>/vite.demo.config.js .
npm install --ignore-scripts
npx vite build -c vite.demo.config.js        # -> dist-demo/
```

Then replace `public/sites/fotoin/app/` with `dist-demo/`. To refresh the catalog after an upstream
change: `node <this folder>/gen-catalog.mjs <path-to-fotoin-checkout> src/demo/catalog.json`.
