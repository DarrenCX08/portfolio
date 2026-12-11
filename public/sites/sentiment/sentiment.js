// TF-IDF + Logistic Regression in plain JavaScript. It reproduces scikit-learn's
// TfidfVectorizer(lowercase=True, ngram_range=(1, 2), sublinear_tf=True) followed by a
// multinomial LogisticRegression, using the parameters exported from the trained model
// (models/baseline_tfidf_lr.joblib in the project repo).

// sklearn's default token pattern (?u)\b\w\w+\b: runs of two or more word characters.
const TOKEN = /[\p{L}\p{N}_]{2,}/gu;

export async function loadModel(url) {
  const raw = await fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Model gagal dimuat (${r.status}).`);
    return r.json();
  });
  const index = new Map(raw.terms.map((term, i) => [term, i]));
  return { ...raw, index };
}

function featurize(model, text) {
  const tokens = text.toLowerCase().match(TOKEN) || [];
  const counts = new Map();
  const add = (term) => {
    const i = model.index.get(term);
    if (i !== undefined) counts.set(i, (counts.get(i) || 0) + 1);
  };
  for (let k = 0; k < tokens.length; k++) {
    add(tokens[k]);
    if (k + 1 < tokens.length) add(`${tokens[k]} ${tokens[k + 1]}`);
  }
  const weights = [];
  let norm = 0;
  for (const [i, count] of counts) {
    const w = (1 + Math.log(count)) * model.idf[i]; // sublinear tf x idf
    weights.push([i, w]);
    norm += w * w;
  }
  norm = Math.sqrt(norm);
  return { weights, norm, known: counts.size };
}

export function predict(model, text) {
  const { weights, norm, known } = featurize(model, text);
  const logits = model.intercept.map((b, c) => {
    if (!norm) return b;
    let sum = 0;
    for (const [i, w] of weights) sum += model.coef[c][i] * (w / norm);
    return sum + b;
  });
  const peak = Math.max(...logits);
  const exps = logits.map((x) => Math.exp(x - peak));
  const total = exps.reduce((a, b) => a + b, 0);
  const probabilities = Object.fromEntries(model.classes.map((c, i) => [c, exps[i] / total]));
  const label = model.classes.reduce((best, c) => (probabilities[c] > probabilities[best] ? c : best));
  return { label, confidence: probabilities[label], probabilities, knownTerms: known };
}
