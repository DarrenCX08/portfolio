import { loadModel, predict } from './sentiment.js';

const $ = (id) => document.getElementById(id);
const LABELS = ['negative', 'neutral', 'positive'];
const LABEL_ID = { negative: 'Negatif', neutral: 'Netral', positive: 'Positif' };
const MEDAL = { negative: '#e0342f', neutral: '#f2c230', positive: '#3fb54a' };
const BLUE = '#2a78d6';
const ORANGE = '#eb6834';
const EXAMPLES = [
  'pengirimannya cepat, packing rapi, barang original. mantap!',
  'barangnya sesuai deskripsi',
  'toko ini buka jam 9 pagi sampai jam 9 malam.',
  'aplikasinya sering error dan lemot, tolong diperbaiki',
  'wah hebat banget, pesanan saya hilang dua kali',
];

// Numbers from reports/comparison.md of the project (SmSA test split, 500 reviews).
const F1 = {
  negative: [84.4, 94.6],
  neutral: [59.6, 78.2],
  positive: [83.7, 93.1],
};
const CONFUSION = {
  baseline: { name: 'TF-IDF + LogReg', color: '42,120,214', strongText: '#fff', rows: [[195, 5, 4], [30, 45, 13], [33, 13, 162]] },
  indobert: { name: 'IndoBERT (fine-tuned)', color: '235,104,52', strongText: '#0b0b0f', rows: [[201, 0, 3], [14, 61, 13], [6, 7, 195]] },
};

const pct = (x, digits = 1) => `${(x * 100).toFixed(digits)}%`.replace('.', ',');
const num = (x) => String(x).replace('.', ',');

// ---- result card -------------------------------------------------------------------------
function renderCoins(probabilities, label) {
  $('coins').innerHTML = LABELS.map((l) => {
    const on = l === label;
    const glow = on ? `;box-shadow:inset 0 0 0 5px rgba(0,0,0,.22),0 0 20px ${MEDAL[l]}99` : '';
    return `<div class="coin-row${on ? ' on' : ''}"><span class="coin" style="background:${MEDAL[l]}${glow}"></span>` +
      `<span class="coin-label">${LABEL_ID[l]}<b>${pct(probabilities[l])}</b></span></div>`;
  }).join('');
}

function show(model, text) {
  if (!text.trim()) {
    $('verdict').textContent = '-';
    $('verdict').className = 'verdict-label';
    $('conf').textContent = 'Tulis sebuah review untuk melihat prediksinya.';
    $('conf-bar').style.width = '0';
    $('note').textContent = '';
    $('latency').textContent = '';
    renderCoins({ negative: 0, neutral: 0, positive: 0 }, null);
    return;
  }
  const start = performance.now();
  const result = predict(model, text);
  const ms = performance.now() - start;
  renderCoins(result.probabilities, result.label);
  $('verdict').textContent = LABEL_ID[result.label];
  $('verdict').className = `verdict-label ${result.label}`;
  $('conf').textContent = `Keyakinan ${pct(result.confidence)}`;
  $('conf-bar').style.width = `${result.confidence * 100}%`;
  $('latency').textContent = `${num(ms.toFixed(2))} ms`;
  $('note').textContent = result.knownTerms === 0
    ? 'Tidak ada kata yang dikenal model, jadi hasilnya hanya tebakan dari bias kelas.'
    : `${result.knownTerms} kata/frasa dikenali model.`;
}

// ---- comparison tab ----------------------------------------------------------------------
function renderBars() {
  $('bars').innerHTML = LABELS.map((l) => {
    const [base, bert] = F1[l];
    const line = (value, color, name) =>
      `<div class="bar-line" title="${name}"><div class="track"><i style="width:${value}%;background:${color}"></i></div><span>${num(value.toFixed(1))}%</span></div>`;
    return `<div class="bar-group"><b>F1 ${LABEL_ID[l].toLowerCase()}</b><div class="bar-pair">${line(base, BLUE, 'TF-IDF + LogReg')}${line(bert, ORANGE, 'IndoBERT')}</div></div>`;
  }).join('') + '<p class="muted small"><i class="swatch" style="background:#2a78d6"></i>TF-IDF + LogReg &nbsp; <i class="swatch" style="background:#eb6834"></i>IndoBERT</p>';
}

function renderConfusion() {
  const head = `<div></div>${LABELS.map((l) => `<div class="h"><span class="dot-coin" style="background:${MEDAL[l]}"></span>${LABEL_ID[l]}</div>`).join('')}`;
  $('cms').innerHTML = Object.values(CONFUSION).map((cm) => {
    const rows = cm.rows.map((row, i) => {
      const total = row.reduce((a, b) => a + b, 0);
      const cells = row.map((v) => {
        const share = v / total;
        const strong = share > 0.55;
        return `<div class="c" style="background:rgba(${cm.color},${(0.12 + share * 0.88).toFixed(2)});color:${strong ? cm.strongText : 'var(--text)'}">${v}</div>`;
      }).join('');
      return `<div class="r"><span class="dot-coin" style="background:${MEDAL[LABELS[i]]}"></span>${LABEL_ID[LABELS[i]]}</div>${cells}`;
    }).join('');
    return `<div class="cm-card"><h4>${cm.name}</h4><div class="cm">${head}${rows}</div><p class="cm-note">Baris = label asli, kolom = prediksi.</p></div>`;
  }).join('');
}

// ---- tabs --------------------------------------------------------------------------------
function initTabs() {
  const tabs = [$('tab-try'), $('tab-compare')];
  const panels = [$('panel-try'), $('panel-compare')];
  const select = (index) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  };
  if (location.hash === '#perbandingan') select(1);
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
}

// ---- boot --------------------------------------------------------------------------------
async function init() {
  initTabs();
  renderBars();
  renderConfusion();

  const textarea = $('text');
  const buttons = EXAMPLES.map((example) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = example.length <= 34 ? example : `${example.slice(0, 32)}…`;
    button.title = example;
    button.setAttribute('aria-pressed', 'false');
    $('examples').append(button);
    return { button, example };
  });
  textarea.value = EXAMPLES[0];

  let model = null;
  const sync = () => {
    buttons.forEach(({ button, example }) => button.setAttribute('aria-pressed', String(textarea.value === example)));
    if (model) show(model, textarea.value);
  };
  buttons.forEach(({ button, example }) => button.addEventListener('click', () => { textarea.value = example; sync(); }));
  textarea.addEventListener('input', sync);
  renderCoins({ negative: 0, neutral: 0, positive: 0 }, null);

  try {
    model = await loadModel('model.json');
    $('status').textContent = `Baseline dimuat di browser (${model.terms.length.toLocaleString('id-ID')} fitur)`;
    $('status-dot').className = 'dot ok';
    sync();
  } catch (error) {
    $('status').textContent = 'Model gagal dimuat';
    $('status-dot').className = 'dot err';
    $('conf').textContent = error.message;
  }
}

init();
