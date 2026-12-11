/**
 * Demo-mode replacement for api/client.js, swapped in at build time by vite.demo.config.js.
 * Everything runs in the browser: the catalog is the real one (generated from the server's
 * catalog.js), orders live in memory, and "generation" is a canvas composite of the visitor's
 * photo on each style's background. There is no AI and no background removal in the demo.
 */
import catalog from './catalog.json';

export class ApiError extends Error {
  constructor(message, { status, code, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const STATUS_LABELS = {
  draft: 'Draf',
  menunggu_pembayaran: 'Menunggu Pembayaran',
  diproses_ai: 'Sedang Diproses AI',
  menunggu_review: 'Menunggu Cek Reviewer',
  revisi: 'Sedang Direvisi',
  gagal: 'Kendala Teknis',
  selesai: 'Selesai',
  dibatalkan: 'Dibatalkan',
};

const REVIEW_DELAY_MS = 6000;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const uid = () => Math.random().toString(36).slice(2, 10);
const rupiah = (n) => `Rp${n.toLocaleString('id-ID')}`;
const find = (list, id) => list.find((item) => item.id === id);

const orders = new Map();
const photoFiles = new Map(); // photo id -> object URL of the visitor's file

const normalizeWhatsapp = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
};

const planImages = (order) => {
  const pack = find(catalog.packs, order.packId);
  const photos = order.photos.map((_, photoIndex) => photoIndex);
  const images = order.styleIds.flatMap((styleId) =>
    photos.map((photoIndex) => ({ photoIndex, styleId, variant: 'single' })),
  );
  if (pack.duoShot) {
    images.push(...photos.map((photoIndex) => ({ photoIndex, styleId: order.styleIds[0], variant: 'duo' })));
  }
  return images.slice(0, pack.photoCount);
};

const planOutputs = (order) =>
  planImages(order).flatMap((image) =>
    order.marketplaceIds.flatMap((marketplaceId) =>
      find(catalog.marketplaces, marketplaceId).outputs.map((spec) => ({ ...image, marketplaceId, spec })),
    ),
  );

const publicOrder = (order) => {
  const pack = find(catalog.packs, order.packId);
  const category = find(catalog.categories, order.product.categoryId);
  return {
    ...order,
    statusLabel: STATUS_LABELS[order.status],
    packName: pack.name,
    priceFormatted: rupiah(order.priceIdr),
    styleNames: order.styleIds.map((id) => find(category.styles, id)?.name || id),
    marketplaceNames: order.marketplaceIds.map((id) => find(catalog.marketplaces, id).name),
    plannedOutputs: planImages(order).length,
    briefSummary: null,
    timeline: order.timeline.map((entry) => ({ ...entry, label: STATUS_LABELS[entry.status] })),
  };
};

const move = (order, status, note = null) => {
  order.status = status;
  order.updatedAt = new Date().toISOString();
  order.timeline.push({ status, at: order.updatedAt, note });
};

const loadImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Foto tidak bisa dibaca.'));
    img.src = url;
  });

const paintBackground = (ctx, w, h, background) => {
  const colors = background.colors;
  if (background.type === 'solid' || colors.length === 1) {
    ctx.fillStyle = colors[0];
  } else {
    // A studio sweep: lighter "wall" at the top bending into a darker "floor".
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[colors.length - 1]);
    ctx.fillStyle = gradient;
  }
  ctx.fillRect(0, 0, w, h);
};

const drawProduct = (ctx, img, box, { blur = 0, alpha = 1 } = {}) => {
  const scale = Math.min(box.w / img.width, box.h / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  const x = box.x + (box.w - w) / 2;
  const y = box.y + (box.h - h) / 2;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.filter = blur ? `blur(${blur}px)` : 'none';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = Math.round(box.w * 0.05);
  ctx.shadowOffsetY = Math.round(box.w * 0.025);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(w, h) * 0.04);
  ctx.clip();
  ctx.drawImage(img, x, y, w, h);
  ctx.restore();
};

const render = async (order, planned, index) => {
  const { image, spec } = planned;
  const category = find(catalog.categories, order.product.categoryId);
  const style = find(category.styles, image.styleId);
  const img = await loadImage(order.photos[image.photoIndex].url);
  const canvas = document.createElement('canvas');
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext('2d');
  paintBackground(ctx, spec.width, spec.height, style.background);
  const side = Math.min(spec.width, spec.height);
  const main = { x: (spec.width - side * 0.74) / 2, y: (spec.height - side * 0.74) / 2, w: side * 0.74, h: side * 0.74 };
  if (image.variant === 'duo') {
    drawProduct(ctx, img, { ...main, x: main.x + side * 0.2, y: main.y - side * 0.04, w: side * 0.6, h: side * 0.6 }, { blur: side * 0.012, alpha: 0.75 });
    drawProduct(ctx, img, { ...main, x: main.x - side * 0.08, w: side * 0.66, h: side * 0.66 });
  } else {
    drawProduct(ctx, img, main);
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
  return {
    id: `${order.id}-${index}`,
    url: URL.createObjectURL(blob),
    label: spec.label + (image.variant === 'duo' ? ' (duo)' : ''),
    width: spec.width,
    height: spec.height,
    styleId: image.styleId,
    styleName: style.name + (image.variant === 'duo' ? ' · duo' : ''),
    marketplaceId: planned.marketplaceId,
    marketplaceName: find(catalog.marketplaces, planned.marketplaceId).name,
    approved: true,
  };
};

const generate = async (order) => {
  const planned = planOutputs(order).map(({ marketplaceId, spec, ...image }) => ({ image, marketplaceId, spec }));
  order.progress = { done: 0, total: planned.length };
  const results = [];
  try {
    for (const [index, item] of planned.entries()) {
      await wait(40);
      results.push(await render(order, item, index));
      order.progress = { done: index + 1, total: planned.length };
    }
  } catch {
    move(order, 'gagal', 'Demo: foto tidak bisa dirender.');
    return;
  }
  order.results = results;
  order.progress = null;
  move(order, 'menunggu_review', 'Hasil AI siap, menunggu reviewer.');
  // The real product holds the order until a person approves it. The demo plays that
  // reviewer after a short wait so the flow can be seen end to end.
  await wait(REVIEW_DELAY_MS);
  if (order.status === 'menunggu_review') {
    order.review = { reviewer: 'demo', note: null, at: new Date().toISOString() };
    order.deliveredAt = new Date().toISOString();
    move(order, 'selesai', 'Lolos pengecekan reviewer (demo).');
  }
};

const getOrder = (id) => {
  const order = orders.get(id) || [...orders.values()].find((row) => row.code === id);
  if (!order) throw new ApiError('Pesanan tidak ditemukan. Di mode demo, pesanan hilang saat halaman dimuat ulang.', { status: 404, code: 'ORDER_NOT_FOUND' });
  return order;
};

const fail = (message, code) => {
  throw new ApiError(message, { status: 422, code });
};

export const api = {
  async health() {
    return { status: 'ok', service: 'fotoin-demo' };
  },
  async catalog() {
    return structuredClone(catalog);
  },

  async uploadPhotos(files) {
    if (!files.length) fail('Minimal unggah 1 foto produk.', 'NO_PHOTOS');
    const photos = files.map((file) => {
      const id = uid();
      const url = URL.createObjectURL(file);
      photoFiles.set(id, url);
      return { id, filename: `${id}.jpg`, originalName: file.name, mimeType: file.type, size: file.size, url };
    });
    return { photos };
  },

  async createOrder(input) {
    const pack = find(catalog.packs, input.packId) || fail('Paket tidak dikenal.', 'UNKNOWN_PACK');
    const category = find(catalog.categories, input.categoryId) || fail('Kategori produk tidak dikenal.', 'UNKNOWN_CATEGORY');
    if (!input.photos?.length) fail('Minimal unggah 1 foto produk.', 'NO_PHOTOS');
    if (input.photos.length > pack.maxPhotos) fail(`${pack.name} hanya mencakup ${pack.maxPhotos} foto.`, 'TOO_MANY_PHOTOS');
    const styleIds = [...new Set(input.styleIds || [])];
    if (!styleIds.length) fail('Pilih minimal 1 gaya foto.', 'NO_STYLES');
    if (styleIds.length > pack.maxStyles) fail(`${pack.name} hanya mencakup ${pack.maxStyles} gaya.`, 'TOO_MANY_STYLES');
    const marketplaceIds = [...new Set(input.marketplaceIds || [])];
    if (!marketplaceIds.length) fail('Pilih minimal 1 marketplace tujuan.', 'NO_MARKETPLACE');
    if (marketplaceIds.length > pack.maxMarketplaces) fail(`${pack.name} hanya mencakup ${pack.maxMarketplaces} marketplace.`, 'TOO_MANY_MARKETPLACES');

    const id = uid() + uid();
    const now = new Date().toISOString();
    const method = find(catalog.paymentMethods, 'qris');
    const order = {
      id,
      code: `FTN-${uid().slice(0, 6).toUpperCase()}`,
      status: 'menunggu_pembayaran',
      createdAt: now,
      updatedAt: now,
      seller: { name: input.sellerName?.trim() || 'UMKM', whatsapp: normalizeWhatsapp(input.whatsapp), storeName: input.storeName?.trim() || null },
      product: { name: input.productName?.trim() || 'Produk', categoryId: category.id, notes: input.notes?.trim() || null },
      packId: pack.id,
      priceIdr: pack.priceIdr,
      styleIds,
      marketplaceIds,
      photos: input.photos,
      payment: {
        id: uid(),
        provider: 'demo',
        methodId: method.id,
        methodName: method.name,
        amountIdr: pack.priceIdr,
        status: 'pending',
        qrPayload: `00020101021226FOTOIN5204581253033605802ID5906FOTOIN54${pack.priceIdr}.0062DEMO6304`,
      },
      results: [],
      review: null,
      progress: null,
      deliveredAt: null,
      dueAt: new Date(Date.now() + pack.turnaroundHours * 3600_000).toISOString(),
      timeline: [{ status: 'draft', at: now, note: 'Pesanan dibuat.' }, { status: 'menunggu_pembayaran', at: now, note: null }],
    };
    orders.set(id, order);
    return { order: publicOrder(order) };
  },

  async listOrders({ whatsapp } = {}) {
    const normalized = normalizeWhatsapp(whatsapp);
    const rows = [...orders.values()].filter((order) => !normalized || order.seller.whatsapp === normalized);
    return { orders: rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(publicOrder) };
  },
  async getOrder(id) {
    return { order: publicOrder(getOrder(id)) };
  },
  async payOrder(id) {
    const order = getOrder(id);
    if (order.status !== 'menunggu_pembayaran') throw new ApiError('Pesanan ini tidak sedang menunggu pembayaran.', { status: 409, code: 'INVALID_TRANSITION' });
    order.payment = { ...order.payment, status: 'paid', paidAt: new Date().toISOString() };
    move(order, 'diproses_ai', 'Pembayaran diterima (demo).');
    generate(order);
    return { order: publicOrder(order) };
  },
  async cancelOrder(id, reason) {
    const order = getOrder(id);
    move(order, 'dibatalkan', reason || null);
    return { order: publicOrder(order) };
  },
  async getResults(id) {
    return { results: getOrder(id).results };
  },
  async messages() {
    return { messages: [] };
  },

  // The reviewer console is not part of the demo: the demo plays the reviewer itself.
  review: {
    async queue() {
      return { queue: [], failed: [], pipeline: { running: 0, waiting: 0 } };
    },
    async retry() {
      return {};
    },
    async get(id) {
      return { order: publicOrder(getOrder(id)) };
    },
    async approve() {
      return {};
    },
    async reject() {
      return {};
    },
  },
};

export default api;
