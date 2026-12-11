// Demo-mode notice: pinned to the bottom of the page, with sample photos to try the wizard.
const bar = document.createElement('div');
bar.setAttribute('role', 'note');
bar.style.cssText =
  'position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;' +
  'padding:8px 14px;background:#10302a;color:#e8f3ef;font:600 13px/1.4 Manrope,system-ui,sans-serif;text-align:center;';
bar.innerHTML =
  '<span>Mode demo: pembayaran, AI dan reviewer disimulasikan di browser. Pesanan hilang saat dimuat ulang.</span>' +
  '<span>Belum punya foto produk? ' +
  '<a style="color:#ffb199" href="examples/airpods-sebelum.jpg" download>contoh 1</a> · ' +
  '<a style="color:#ffb199" href="examples/baseus-sebelum.jpg" download>contoh 2</a></span>';
document.body.append(bar);

// The bar wraps to more lines on narrow screens, so reserve exactly its height at the bottom of the
// page (and keep it in sync on resize) instead of a fixed amount, or it would cover the last content.
const reserve = () => {
  document.body.style.paddingBottom = `${bar.offsetHeight}px`;
};
reserve();
new ResizeObserver(reserve).observe(bar);
