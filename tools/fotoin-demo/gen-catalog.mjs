// Regenerates src/demo/catalog.json from the FOTOIN server's data/catalog.js, using the same shape
// the real GET /api/v1/catalog returns (hidden prompt fragments removed).
//
//   node gen-catalog.mjs <path-to-fotoin-checkout> [out.json]
//
// catalog.js is plain data with no imports, so it is safe to load directly.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [repo, out = 'src/demo/catalog.json'] = process.argv.slice(2);
if (!repo) {
  console.error('usage: node gen-catalog.mjs <path-to-fotoin-checkout> [out.json]');
  process.exit(1);
}

const m = await import(pathToFileURL(path.resolve(repo, 'server/src/data/catalog.js')).href);
const strip = ({ prompt: _hidden, ...rest }) => rest;

const catalog = {
  categories: m.CATEGORIES.map((c) => ({
    ...strip(c),
    productTypes: (c.productTypes || []).map(strip),
    styles: c.styles.map(strip),
  })),
  briefQuestions: m.BRIEF_QUESTIONS.map((q) => (q.options ? { ...q, options: q.options.map(strip) } : q)),
  marketplaces: m.MARKETPLACES,
  packs: m.PACKS,
  paymentMethods: m.PAYMENT_METHODS,
  limits: { maxFiles: 5, maxSizeMb: 8, allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'] },
};

fs.writeFileSync(out, JSON.stringify(catalog));
console.log(`wrote ${out}`);
