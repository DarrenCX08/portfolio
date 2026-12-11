// Front end for the handwriting recogniser. It replays the saved predictions of the real baseline
// model (results/baseline_error_analysis.csv in the project repo) for six test samples, and
// redraws the model's input with the same preprocessing rules as src/htr_common.py.
const HEIGHT = 128;
const WIDTH = 1024;

const $ = (id) => document.getElementById(id);
const percent = (x) => `${(x * 100).toFixed(1)}%`;

// Preprocessing from preprocess_image(): grayscale, scale to height 128 (or to width 1024 when
// that is wider), white canvas, left aligned and vertically centred.
function drawModelInput(img) {
  const canvas = $('input');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  let scale = HEIGHT / img.naturalHeight;
  let w = Math.floor(img.naturalWidth * scale);
  let h = HEIGHT;
  if (w > WIDTH) {
    scale = WIDTH / img.naturalWidth;
    w = WIDTH;
    h = Math.floor(img.naturalHeight * scale);
  }
  const y = Math.floor((HEIGHT - h) / 2);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, y, w, h);
  // Grayscale by hand (ITU-R 601 luma, like PIL's "L" mode): ctx.filter is not supported everywhere.
  const pixels = ctx.getImageData(0, y, w, h);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const luma = Math.round(data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
    data[i] = data[i + 1] = data[i + 2] = luma;
  }
  ctx.putImageData(pixels, 0, y);
}

// Character-level alignment of the prediction against the reference, so wrong characters can be
// highlighted. Returns the prediction as markup: substitutions and insertions in <mark>,
// characters the model dropped as a small marker.
function diff(prediction, reference) {
  const a = [...prediction];
  const b = [...reference];
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  const out = [];
  let wrong = 0;
  for (let i = a.length, j = b.length; i > 0 || j > 0; ) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      const same = a[i - 1] === b[j - 1];
      if (!same) wrong++;
      out.push({ ch: a[i - 1], bad: !same });
      i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      wrong++;
      out.push({ ch: a[i - 1], bad: true });
      i--;
    } else {
      wrong++;
      out.push({ ch: '', miss: true });
      j--;
    }
  }
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const html = out.reverse().map((p) => {
    if (p.miss) return '<mark class="miss" title="dropped character">▾</mark>';
    return p.bad ? `<mark class="bad">${esc(p.ch === ' ' ? ' ' : p.ch)}</mark>` : esc(p.ch);
  }).join('');
  return { html, wrong };
}

function show(sample) {
  const src = `examples/${sample.file}`;
  $('photo').src = src;
  $('photo').alt = `Handwritten line: ${sample.reference}`;
  $('photo2').src = src;
  $('photo2').alt = '';
  const probe = new Image();
  probe.onload = () => drawModelInput(probe);
  probe.src = src;

  const { html, wrong } = diff(sample.prediction, sample.reference);
  $('pred').innerHTML = html;
  $('ref').textContent = sample.reference;
  $('cer').textContent = percent(sample.cer);
  $('wrong').textContent = `${wrong} / ${[...sample.reference].length}`;
  $('exact').textContent = sample.exact ? 'Yes' : 'No';
  document.querySelectorAll('.sample').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.file === sample.file)));
}

async function init() {
  const samples = await fetch('examples.json').then((r) => r.json());
  const list = $('samples');
  for (const sample of samples) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sample';
    button.dataset.file = sample.file;
    button.setAttribute('aria-pressed', 'false');
    const thumb = document.createElement('span');
    thumb.className = 'thumb';
    const img = document.createElement('img');
    img.src = `examples/${sample.file}`;
    img.alt = '';
    thumb.append(img);
    const title = document.createElement('b');
    title.textContent = sample.reference;
    const meta = document.createElement('small');
    meta.textContent = `CER ${percent(sample.cer)}`;
    button.append(thumb, title, meta);
    button.addEventListener('click', () => show(sample));
    list.append(button);
  }
  show(samples[0]);
}

init();
