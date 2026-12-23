'use strict';
const KEY = 'dietapp-v1';
const SLOT = { c: 'Colazione', p: 'Pranzo', s: 'Spuntino', d: 'Cena', x: 'Dolce' };
const ORDER = ['c', 'p', 's', 'd', 'x'];
const SHARE = { c: .22, p: .36, s: .10, d: .32, x: .08 };
const DAYS = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
const DIFF = ['', 'Facile', 'Media', 'Impegnativa'];
const DIETS = { onnivoro: ['Onnivora', ''], pesce: ['Pescetariana', 'MP'], veg: ['Vegetariana', 'MPFK'], vegan: ['Vegana', 'MPFKLUH'] };
const ALLERG = { G: 'Glutine', L: 'Latte (allergia: niente latticini)', D: 'Lattosio (intolleranza: uso prodotti senza lattosio)', U: 'Uova', N: 'Frutta a guscio', A: 'Arachidi', S: 'Soia', E: 'Sesamo', F: 'Pesce', K: 'Molluschi e crostacei', Y: 'Reflusso / acidità (evito cibi acidi e irritanti)' };
const ACT = { 1.2: 'Sedentario', 1.375: 'Leggero (1-3 allenamenti)', 1.55: 'Moderato (3-5 allenamenti)', 1.725: 'Intenso (6-7 allenamenti)' };
const GOALS = { dimagrire: 'Dimagrire', mantenere: 'Mantenermi', massa: 'Mettere massa muscolare' };
const SLOTI = { c: '🥐', p: '🍝', s: '🍎', d: '🍽️', x: '🍰' };
// Reflusso (flag Y): niente pomodoro, agrumi, kiwi, frutti di bosco, cipolla, aglio, cioccolato/cacao, curry, pesto, peperoncino, aceto e simili
['pomodoro', 'passata', 'limone', 'arancia', 'kiwi', 'fragole', 'frutti', 'cipolla', 'cioccolato', 'cacao', 'fondente85', 'curry', 'pesto', 'aglio', 'lime', 'peperoncino', 'paprika', 'pepe', 'menta', 'aceto', 'balsamico', 'senape', 'ketchup', 'concentrato', 'pelati', 'vinobianco'].forEach(k => { if (ING[k] && !ING[k].flags.includes('Y')) ING[k].flags += 'Y'; });
// Liquidi: in ricetta e nella spesa si mostrano in ml (valore = densità rispetto all'acqua)
const LIQ = { latte: 1, bevsoia: 1, bevriso: 1, passata: 1, brodo: 1, salsasoia: 1, olio: .92, oliosemi: .92, aceto: 1, balsamico: 1.1, vinobianco: 1, panna: 1, latteint: 1, lattecocco: 1, caffe: 1 };
const gnum = v => v < 1 ? v.toFixed(1).replace('.', ',') : Math.round(v >= 50 ? Math.round(v / 5) * 5 : v);
const frac = n => { const w = Math.floor(n); return (w ? w : '') + (n - w >= .5 ? '½' : '') || '0'; };
function amount(k, g) {
  const i = ING[k];
  if (!(g > 0)) return 'q.b.'; // ingrediente senza grammatura: quanto basta
  if (LIQ[k]) {
    const v = g / LIQ[k];
    let s = `${gnum(v)} ml`;
    if (k === 'olio' && v >= 4) { const t = Math.round(v / 15 * 2) / 2; if (t >= .5) s += ` (≈ ${frac(t)} ${t <= 1 ? 'cucchiaio' : 'cucchiai'})`; }
    return s;
  }
  if (i.pz) { const n = Math.round(g / i.pz * 2) / 2; if (n >= .5) return `${frac(n)} pz · ${gnum(g)} g`; }
  return `${gnum(g)} g`;
}

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const opts = (o, sel) => Object.entries(o).map(([v, t]) => `<option value="${v}"${String(v) === String(sel) ? ' selected' : ''}>${Array.isArray(t) ? t[0] : t}</option>`).join('');

const DEFAULTS = () => ({
  people: [], plans: {}, favs: {}, custom: [], have: {}, extra: {},
  prefs: { meals: { c: true, p: true, s: true, d: true, x: false }, wMin: 40, wDiff: 2, eMin: 180, eDiff: 3, season: true, disliked: [], blocked: [] }
});
let S = DEFAULTS(), draft = null; // draft = nuovo piano in anteprima, non ancora salvato (vedi generate)
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw) S = { ...S, ...raw, prefs: { ...S.prefs, ...raw.prefs } }; } catch (e) { }
const save = fromSync => {
  if (fromSync !== true) { S._ts = Date.now(); schedulePush(); } // _ts = ora dell'ultima modifica, serve alla sincronizzazione
  try { localStorage.setItem(KEY, JSON.stringify(draft ? { ...S, plans: { ...S.plans, [draft.week]: draft.prev }, have: { ...S.have, [draft.week]: draft.prevHave || {} } } : S)); } catch (e) { alert('Impossibile salvare i dati su questo browser.'); } // finché il nuovo piano è solo in anteprima, su disco resta quello precedente
};

/* ---------- Ricette ---------- */
function parseBase() {
  return (BASE + '\n' + (typeof BASE2 === 'string' ? BASE2 : '')).split('\n').filter(Boolean).map(l => {
    const [id, name, meals, min, diff, ing, steps] = l.split('|');
    return { id, name, meals, min: +min, diff: +diff, ing: ing.split(',').map(x => { const [k, g] = x.split(':'); return [k, +g]; }), steps: steps.split(';') };
  }).filter(r => r.ing.every(([k]) => ING[k]) || console.warn('Ricetta ignorata:', r.id));
}
const DRESS = [
  { id: 'olio', n: 'alle erbe', ing: [['olio', 10]], t: 'Condisci con olio a crudo ed erbe aromatiche.' },
  { id: 'limone', n: 'al limone', ing: [['olio', 10], ['limone', 30]], t: 'Condisci con olio e succo di limone.' },
  { id: 'pesto', n: 'al pesto', ing: [['pesto', 22]], t: 'Condisci con il pesto.' },
  { id: 'curry', n: 'al curry', ing: [['olio', 10], ['curry', 3]], t: "Insaporisci con curry sciolto nell'olio." },
  { id: 'soia', n: 'soia e sesamo', ing: [['olio', 5], ['salsasoia', 12], ['sesamo', 6]], t: 'Condisci con salsa di soia, olio e sesamo.' }
];
const cap = s => s[0].toUpperCase() + s.slice(1);
const DRY = ['ceci', 'lenticchie', 'fagioli', 'feta', 'mozzarella', 'tonno', 'sgombro'];
const prepProt = p => DRY.includes(p.k) ? `Scola ${p.n} e tieni da parte.` : p.k === 'uova' ? 'Rassoda le uova per 9 minuti e tagliale.' : `Cuoci ${p.n} in padella o alla griglia fino a cottura completa.`;
function combos() {
  const out = [];
  for (const c of CEREALI) for (const p of PROTEINE) for (const v of VERDURE) for (const d of DRESS) {
    if (['feta', 'mozzarella'].includes(p.k) && (d.id === 'curry' || d.id === 'soia')) continue;
    out.push({ id: `b:${c.k}:${p.k}:${v.k}:${d.id}`, name: `${cap(c.n)} con ${p.n} e ${v.n} ${d.n}`, meals: 'pd', min: c.k.includes('int') || c.k === 'farro' ? 40 : 25, diff: 1, combo: true,
      ing: [[c.k, c.g], [p.k, p.g], [v.k, v.g], ...d.ing],
      steps: [`Cuoci ${c.n} seguendo i tempi sulla confezione.`, `Pulisci e cuoci ${v.n} in padella con un filo d'acqua (le verdure tenere puoi lasciarle crude).`, prepProt(p), 'Unisci tutto in una ciotola. ' + d.t] });
  }
  const SIDES = [['patate', 220, 'patate', 'Taglia le patate a cubetti e cuocile in forno a 200 °C per 30 minuti.', 40], ['pane', 80, 'pane', 'Tosta il pane.', 25], ['polenta', 60, 'polenta', 'Prepara la polenta.', 30], ['piadina', 80, 'piadina', 'Scalda la piadina.', 25]];
  for (const p of PROTEINE) for (const v of VERDURE) for (const [k, g, n, t, min] of SIDES) for (const d of DRESS.slice(0, 2)) {
    out.push({ id: `s:${p.k}:${v.k}:${k}:${d.id}`, name: `${cap(p.n)} ${d.n} con ${v.n} e ${n}`, meals: 'pd', min, diff: min > 30 ? 2 : 1, combo: true,
      ing: [[p.k, p.g], [v.k, v.g], [k, g], ...d.ing], steps: [t, `Pulisci e cuoci ${v.n}.`, prepProt(p), 'Componi il piatto. ' + d.t] });
  }
  for (const b of BASI) for (const f of FRUTTA) for (const t of TOPPING) {
    out.push({ id: `c:${b.k}:${f.k}:${t.k}`, name: `${b.n} con ${f.n}, avena e ${t.n}`, meals: 'c', min: 5, diff: 1, combo: true,
      ing: [[b.k, b.g], [f.k, f.g], ['avena', 35], [t.k, t.g]], steps: [`Versa la base in una ciotola.`, `Aggiungi ${f.n}, avena e ${t.n}.`] });
    out.push({ id: `m:${b.k}:${f.k}:${t.k}`, name: `${b.n} con ${f.n} e ${t.n}`, meals: 's', min: 3, diff: 1, combo: true,
      ing: [[b.k, b.g * .7], [f.k, f.g * .7], [t.k, t.g * .7]], steps: [`Unisci tutto in una ciotola.`] });
  }
  return out;
}
const FIXED = [...parseBase(), ...combos()];
/* ---------- Insalatona (composta dall'utente) ---------- */
// L'insalatona non è una ricetta fissa: l'id contiene le scelte (i:basi:legumi:animale:semi) e la ricetta si ricostruisce al volo.
// I grammi dei gruppi base e legumi sono il totale, diviso tra gli ingredienti scelti.
const SAL = {
  base: comp('iceberg 150 iceberg,romana 150 romana,insalata 150 mista,rucola 150 rucola,songino 150 songino,radicchio 150 radicchio,spinaci 150 spinaci novelli'),
  veg: comp('ceci 130 ceci,fagioli 130 cannellini,borlotti 130 borlotti,lenticchie 130 lenticchie,piselli 100 piselli'),
  animal: comp('tonno 80 tonno,pollo 110 pollo,tacchino 110 tacchino,gamberi 120 gamberi,salmone 100 salmone,sgombro 80 sgombro,uova 110 uova sode,mozzarella 70 mozzarella,feta 50 feta,bresaola 50 bresaola'),
  seed: comp('semi 10 semi misti,sesamo 6 sesamo,mandorle 10 mandorle,noci 10 noci')
};
const listIt = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '';
function saladRecipe(id) {
  const [, b = '', v = '', a = '-', s = '-'] = id.split(':');
  const pk = (list, ks) => ks.split('+').filter(Boolean).map(k => list.find(x => x.k === k)).filter(Boolean);
  const bs = pk(SAL.base, b), vs = pk(SAL.veg, v), an = pk(SAL.animal, a)[0], sd = pk(SAL.seed, s)[0];
  if (!bs.length || !(vs.length || an)) return null;
  const dry = vs.filter(x => x.k !== 'piselli'), st = [`Lava, asciuga e spezzetta ${listIt(bs.map(x => x.n))}.`];
  if (dry.length) st.push(`Scola e sciacqua ${listIt(dry.map(x => x.n))} (già cotti).`);
  if (vs.some(x => x.k === 'piselli')) st.push('Scongela i piselli in acqua calda e scolali.');
  if (an) st.push(an.k === 'bresaola' ? 'Affetta la bresaola a strisce.' : prepProt(an));
  st.push(`Componi l'insalatona in una ciotola grande${sd ? `, completa con ${sd.n} come decorazione` : ''} e condisci con olio.`);
  return {
    id, salad: true, meals: 'pd', diff: 1, min: an && ['pollo', 'tacchino', 'gamberi', 'salmone', 'uova'].includes(an.k) ? 20 : 10,
    name: `Insalatona ${listIt(bs.map(x => x.n))}${vs.length || an ? ' con ' + listIt([...vs.map(x => x.n), ...(an ? [an.n] : [])]) : ''}`,
    ing: [...bs.map(x => [x.k, x.g / bs.length]), ...vs.map(x => [x.k, x.g / vs.length]), ...(an ? [[an.k, an.g]] : []), ...(sd ? [[sd.k, sd.g]] : []), ['olio', 8]],
    steps: st
  };
}
class RecipeMap extends Map { // come una Map normale, ma sa ricostruire le insalatone dal loro id
  get(k) {
    const r = super.get(k);
    if (r || typeof k !== 'string' || !k.startsWith('i:')) return r;
    const s = saladRecipe(k); if (s) super.set(k, s);
    return s || undefined;
  }
  has(k) { return super.has(k) || (typeof k === 'string' && k.startsWith('i:') && !!saladRecipe(k)); }
}
let ALL, BYID;
function reindex() {
  BYID = new RecipeMap(FIXED.map(r => [r.id, r]));
  Object.values(S.favs).forEach(r => BYID.set(r.id, r));
  S.custom.forEach(r => BYID.set(r.id, r));
  ALL = [...BYID.values()];
}
reindex();

/* ---------- Fabbisogno e porzioni ---------- */
function needs(p) {
  const w = +p.weight, h = +p.height, a = +p.age, m = p.sex === 'M', bmi = w / (h / 100) ** 2;
  let bmr = 10 * w + 6.25 * h - 5 * a + (m ? 5 : -161), goal = p.goal, note = '';
  if (a < 18) { // Schofield per 10-17 anni
    bmr = m ? 17.7 * w + 657 : 13.4 * w + 692;
    goal = 'mantenere'; note = 'Minorenne: nessun deficit o surplus. Fai validare il piano dal pediatra.';
  } else if (goal === 'dimagrire' && bmi < 18.5) { goal = 'mantenere'; note = 'IMC sotto 18,5: non applico un deficit. Parlane con un medico.'; }
  const tdee = bmr * +p.act;
  let kcal = tdee * (goal === 'dimagrire' ? .83 : goal === 'massa' ? 1.1 : 1);
  if (goal === 'dimagrire') kcal = Math.max(kcal, bmr, m ? 1500 : 1200);
  // Con IMC alto le proteine si calcolano su un peso di riferimento (IMC 25)
  const ref = Math.min(w, 25 * (h / 100) ** 2);
  const prot = ref * (goal === 'massa' ? 1.8 : goal === 'dimagrire' ? 1.6 : 1.2);
  return { kcal: Math.round(kcal / 10) * 10, prot: Math.round(prot), bmi, note };
}
const PROT_KEYS = new Set([...PROTEINE.map(x => x.k), 'macinato', 'manzo', 'maiale', 'bresaola', 'prosciutto', 'orata', 'calamari', 'cozze', 'tempeh', 'yogurt', 'yogurtsoia', 'fiocchi', 'ricotta', 'borlotti', ...(typeof EXTRA_PROT !== 'undefined' ? EXTRA_PROT : [])]);
const isVeg = k => ING[k].cat === 'Ortofrutta' && !['patate', 'banana'].includes(k) || k === 'passata';
function nutr(ing) {
  return ing.reduce((t, [k, g]) => { const i = ING[k]; t.kcal += i.kcal * g / 100; t.p += i.p * g / 100; return t; }, { kcal: 0, p: 0 });
}
function portion(r, person, slot) {
  const n = needs(person), m = S.prefs.meals;
  const on = ORDER.filter(k => m[k]);
  const share = SHARE[slot] / (on.reduce((t, k) => t + SHARE[k], 0) || 1);
  const target = n.kcal * share;
  const boost = slot === 's' || slot === 'x' ? 1 : Math.min(1.35, Math.max(.85, n.prot / n.kcal / .052));
  let fixed = 0, prot = 0, rest = 0;
  r.ing.forEach(([k, g]) => { const v = ING[k].kcal * g / 100; if (isVeg(k)) fixed += v; else if (PROT_KEYS.has(k)) prot += v; else rest += v; });
  const f = Math.min(2.2, Math.max(.45, (target - fixed) / (prot * boost + rest || 1)));
  const ing = r.ing.map(([k, g]) => [k, isVeg(k) ? g : g * f * (PROT_KEYS.has(k) ? boost : 1)]);
  return { ing, ...nutr(ing) };
}

/* ---------- Filtri ---------- */
function forbidden() {
  const flags = new Set();
  S.people.forEach(p => { [...DIETS[p.diet || 'onnivoro'][1], ...(p.allerg || [])].forEach(f => flags.add(f)); });
  return flags;
}
const safe = (r, flags = forbidden()) => r.ing.every(([k]) => ![...ING[k].flags].some(f => flags.has(f)));
const likes = r => !S.prefs.blocked.includes(r.id) && !r.ing.some(([k]) => S.prefs.disliked.includes(k));
const inSeason = (r, month) => r.ing.every(x => !seasonal(x) || ING[x[0]].mesi.includes(month));
function mainProt(r) {
  let best = null, max = 6;
  r.ing.forEach(([k, g]) => { const v = ING[k].p * g / 100; if (PROT_KEYS.has(k) && v > max) { max = v; best = k; } });
  if (!best) return 'altro';
  const f = ING[best].flags;
  if (f.includes('P')) return 'salumi';
  if (f.includes('R')) return 'carne rossa';
  if (f.includes('M')) return 'carne bianca';
  if (/[FK]/.test(f)) return 'pesce';
  if (f.includes('U')) return 'uova';
  if (['ceci', 'lenticchie', 'fagioli', 'borlotti', 'tofu', 'tempeh', 'seitan', 'edamame'].includes(best)) return 'legumi';
  return 'latticini';
}
const STAPLE = new Set(['olio', 'cipolla', 'passata', 'parmigiano', 'pane', 'pasta', 'riso', 'avena', 'latte', 'farina', 'limone', 'brodo', 'curry', 'salsasoia', 'sesamo', 'semi', 'miele']);
const LF = new Set(['latte', 'yogurt', 'ricotta', 'mozzarella', 'fiocchi', 'scamorza', 'stracchino', 'skyr', 'budinopro', 'gelatopro', 'proteine']); // prodotti che esistono anche senza lattosio
const lactoseFree = () => S.people.some(p => (p.allerg || []).includes('D'));
const iname = k => ING[k].n + (lactoseFree() && LF.has(k) ? ' (senza lattosio)' : '');
const FRUITY = new Set(['mela-forno', 'banana-cioccolato', 'frutti-ricotta', 'banana-forno-mandorle', 'pere-cotte-noci']);
const LIMIT = { 'salumi': 1, 'carne rossa': 2, 'carne bianca': 3, 'pesce': 4, 'uova': 3, 'latticini': 3, 'legumi': 6 };

/* ---------- Settimane e piano ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const monday = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
let week = monday(new Date()), tab = S.people.length ? 'piano' : 'persone', book = { q: '', only: 'cat', meal: '', diff: 3, min: 999, all: false, n: 40 }, fromDay = 0, toDay = 6;
const wk = () => iso(week);
const limits = day => day > 4 ? [S.prefs.eMin, S.prefs.eDiff] : [S.prefs.wMin, S.prefs.wDiff];

function candidates(slot, day, only) {
  const flags = only ? personFlags(only) : forbidden(), month = addDays(week, day).getMonth() + 1, [min, diff] = limits(day);
  const ok = ALL.filter(r => r.meals.includes(slot) && safe(r, flags) && likes(r) && available(r, month));
  const fit = ok.filter(r => r.min <= min && r.diff <= diff);
  return fit.length ? fit : ok; // tempo e difficoltà si allentano, allergie e dieta mai
}
function recentIds() {
  const ids = new Map();
  for (let w = 1; w <= 4; w++) {
    const plan = S.plans[iso(addDays(week, -7 * w))];
    plan?.forEach(d => Object.values(d).forEach(m => ids.set(m.id, Math.max(ids.get(m.id) || 0, 5 - w))));
  }
  return ids;
}
function pick(slot, day, ctx, repeat) {
  const key = r => (slot === 'x' ? 'x:' : '') + r.id; // il dolce ha un elenco suo: un dolce usato come spuntino non "consuma" il dolce
  let pool = candidates(slot, day).filter(r => repeat || !ctx.used.has(key(r)));
  if (repeat && pool.length) { const cnt = ctx.cnt || {}, m = Math.min(...pool.map(r => cnt[key(r)] || 0)); pool = pool.filter(r => (cnt[key(r)] || 0) === m); } // se bisogna ripetere, ruota: prima quelli usati meno
  if (!pool.length) return null;
  const classic = pool.filter(r => !r.combo), combo = pool.filter(r => r.combo);
  const sample = [];
  for (let i = 0; i < 80; i++) {
    const src = (Math.random() < .8 && classic.length) || !combo.length ? classic : combo;
    sample.push(src[Math.random() * src.length | 0]);
  }
  pool.filter(r => S.favs[r.id]).forEach(r => sample.push(r));
  let best, bs = -1e9;
  for (const r of sample) {
    const cat = mainProt(r), main = slot === 'p' || slot === 'd';
    let s = Math.random() * 10 - (ctx.recent.get(r.id) || 0) * 4;
    if (S.favs[r.id]) s += 4;
    if (S.prefs.season && !inSeason(r, addDays(week, day).getMonth() + 1)) s -= 12;
    if (slot === 'x' && FRUITY.has(r.id) && (ctx.fruity || 0) >= 1) s -= 30; // al massimo un dolce a base di frutta a settimana
    for (const [k] of r.ing) { if (STAPLE.has(k)) continue; const n = ctx.week[k] || 0; s -= n >= 2 ? 15 : n * (main ? 6 : 3); }
    if (main) {
      if ((ctx.cats[cat] || 0) >= (LIMIT[cat] ?? 9)) s -= 20;
      if (cat === ctx.last) s -= 8;
      s -= r.ing.filter(([k]) => ctx.ings.has(k) && !['olio', 'cipolla', 'passata', 'parmigiano'].includes(k)).length * 3;
    }
    if (s > bs) { bs = s; best = r; }
  }
  return best;
}
function note(ctx, slot, r) {
  const key = (slot === 'x' ? 'x:' : '') + r.id;
  ctx.used.add(key);
  ctx.cnt = ctx.cnt || {};
  ctx.cnt[key] = (ctx.cnt[key] || 0) + 1;
  r.ing.forEach(([k]) => ctx.week[k] = (ctx.week[k] || 0) + 1);
  if (slot === 'x' && FRUITY.has(r.id)) ctx.fruity = (ctx.fruity || 0) + 1;
  if (slot === 'p' || slot === 'd') { const c = mainProt(r); ctx.cats[c] = (ctx.cats[c] || 0) + 1; ctx.last = c; r.ing.forEach(([k]) => ctx.ings.add(k)); }
}
function generate() {
  if (!draft && S.plans[wk()]) draft = { week: wk(), prev: JSON.parse(JSON.stringify(S.plans[wk()])), prevHave: S.have[wk()] && JSON.parse(JSON.stringify(S.have[wk()])) }; // rigenerare un piano esistente: prima anteprima, poi si decide
  const old = S.plans[wk()] || [], ctx = { used: new Set(), cats: {}, last: '', ings: new Set(), week: {}, recent: recentIds() };
  old.forEach(d => Object.entries(d).forEach(([slot, m]) => { if (m.lock && BYID.has(m.id)) note(ctx, slot, BYID.get(m.id)); }));
  S.plans[wk()] = DAYS.map((_, day) => {
    const out = {};
    ctx.ings = new Set();
    for (const slot of ORDER) {
      if (!S.prefs.meals[slot]) continue;
      const prev = old[day]?.[slot];
      if (prev?.lock && BYID.has(prev.id)) { out[slot] = prev; BYID.get(prev.id).ing.forEach(([k]) => ctx.ings.add(k)); continue; }
      const r = pick(slot, day, ctx) || pick(slot, day, ctx, true); // se le ricette nuove finiscono, ne riuso una: il pasto c'è sempre
      if (r) { out[slot] = { id: r.id, ...keepWho(prev) }; note(ctx, slot, r); } // chi c'è / pasti al sacco restano anche se rigeneri
    }
    return out;
  });
  S.have[wk()] = {}; if (draft) return render();
  save(); render();
}

/* ---------- Viste ---------- */
const stars = r => `<button class="star${S.favs[r.id] ? ' on' : ''}" data-act="fav" data-id="${esc(r.id)}" aria-label="Preferito">${S.favs[r.id] ? '★' : '☆'}</button>`;
/* ---------- Stagionalità ---------- */
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const FESTIVE = new Set(['panettone']); // prodotti che si trovano solo nel periodo giusto: fuori stagione il piano non li propone mai
// Ingredienti che contano per la stagione: frutta e verdura se in quantità rilevante (>= 80 g), tutto il resto sempre
const seasonal = ([k, g]) => ING[k].mesi && (ING[k].cat !== 'Ortofrutta' || g >= 80);
const available = (r, month) => r.ing.every(([k]) => !FESTIVE.has(k) || ING[k].mesi.includes(month));
function monthRange(ms) {
  const set = new Set(ms), out = [];
  if (set.size >= 12) return "tutto l'anno";
  for (const m of ms) {
    if (set.has(m === 1 ? 12 : m - 1)) continue; // non è l'inizio di un periodo
    let e = m;
    while (set.has(e === 12 ? 1 : e + 1)) e = e === 12 ? 1 : e + 1;
    out.push(e === m ? MESI[m - 1] : `${MESI[m - 1]}–${MESI[e - 1]}`);
  }
  return out.join(', ');
}
function seasonInfo(r) {
  const s = r.ing.filter(seasonal);
  if (!s.length) return null;
  let ms = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  s.forEach(([k]) => ms = ms.filter(m => ING[k].mesi.includes(m)));
  return { keys: s.map(x => x[0]), months: ms }; // months = mesi in cui tutti gli ingredienti stagionali sono di stagione
}
const seasonIcon = keys => keys.some(k => FESTIVE.has(k)) ? '🎄' : '🌿';
const seasonText = si => si.months.length ? monthRange(si.months) : 'stagioni diverse';
const seasonTag = r => { const si = seasonInfo(r); return si ? ` · ${seasonIcon(si.keys)} ${seasonText(si)}` : ''; };
function seasonNote(r) {
  const s = r.ing.filter(seasonal);
  if (!s.length) return '';
  return `<p class="muted small">${seasonIcon(s.map(x => x[0]))} Ingredienti stagionali: ${s.map(([k]) => `${ING[k].n} (${monthRange(ING[k].mesi)})`).join(', ')}.</p>`;
}
// Chip di stagione: mostrato accanto al nome del piatto (titleRow), non più nella riga dei chip, così la ✕ non va a capo
const seasonChip = (r, month = new Date().getMonth() + 1) => {
  const si = seasonInfo(r);
  return si ? `<span class="chip ${si.months.includes(month) ? 'in' : 'out'}">${seasonIcon(si.keys)} ${seasonText(si)}</span>` : '';
};
const titleRow = (r, attrs = '', month) => `<div class="titlerow"><button class="title" data-act="open" data-id="${esc(r.id)}" ${attrs}>${esc(r.name)}</button>${seasonChip(r, month)}</div>`;
const metaM = (r, month = new Date().getMonth() + 1, noSeason) => {
  const si = seasonInfo(r);
  const chip = noSeason ? '' : seasonChip(r, month);
  return `${String(r.id).startsWith('u:') ? '<span class="chip mine" title="Ricetta creata da te">✏️ Mia</span>' : ''}<span class="chip">⏱ ${r.min} min</span><span class="chip d${r.diff}">${DIFF[r.diff]}</span>${chip}`;
};
const meta = r => metaM(r, undefined, true);

function viewPeople() {
  const cards = S.people.map((p, i) => {
    const n = needs(p);
    return `<article class="card"><h3><span class="av${p.icon ? ' emo' : ''}">${esc(avatar(p))}</span>${esc(p.name)}</h3><p class="muted">${p.age} anni · ${p.height} cm · ${p.weight} kg · ${GOALS[p.goal]} · dieta ${DIETS[p.diet][0].toLowerCase()}</p>
      <div class="stats"><div><b>${n.kcal}</b>kcal al giorno</div><div><b>${n.prot} g</b>proteine</div><div><b>${n.bmi.toFixed(1)}</b>IMC</div></div>
      ${n.note ? `<p class="warn">${n.note}</p>` : ''}${(p.allerg || []).includes('Y') ? '<p class="muted small">🔥 Reflusso: evito pomodoro, agrumi, kiwi, frutti di bosco, cipolla, cioccolato e cacao, curry, pesto, aglio, peperoncino e aceto. Aiuta anche: pasti piccoli, non sdraiarsi subito dopo mangiare. Se i sintomi persistono parlane con il medico.</p>' : ''}<button data-act="edit" data-i="${i}">Modifica</button> <button class="ghost" data-act="delp" data-i="${i}">Elimina</button></article>`;
  }).join('');
  const pr = S.prefs;
  const mins = { 15: '15 min', 25: '25 min', 40: '40 min', 60: '1 ora', 180: 'Illimitato' }, diffs = { 1: 'Facile', 2: 'Media', 3: 'Anche difficile' };
  const seg = (name, o, sel) => `<div class="seg">${Object.entries(o).map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${+v === +sel ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
  const cats = {};
  Object.entries(ING).forEach(([k, i]) => (cats[i.cat] ||= []).push([k, i]));
  const dis = Object.keys(cats).sort().map(c => `<div class="cat"><h4>${c}</h4><div class="tags">${cats[c].sort((a, b) => a[1].n.localeCompare(b[1].n)).map(([k, i]) => `<label class="tag"><input type="checkbox" name="dis" value="${k}"${pr.disliked.includes(k) ? ' checked' : ''}><span>${i.n}</span></label>`).join('')}</div></div>`).join('');
  return `<h2>Chi segue la dieta <span class="muted">(${S.people.length})</span></h2>${cards || '<p>Aggiungi la prima persona per creare il piano.</p>'}
  <button class="primary" data-act="edit" data-i="-1">+ Aggiungi persona</button>
  <h2>Personalizza il piano</h2><form id="prefs">
  <section class="card pref"><h3>🍴 Pasti del giorno</h3><p class="muted small">Tocca per attivare o disattivare. Il fabbisogno viene diviso tra i pasti scelti.</p>
  <div class="pills">${ORDER.map(k => `<label class="pill"><input type="checkbox" name="meal" value="${k}"${pr.meals[k] ? ' checked' : ''}><span><i>${SLOTI[k]}</i>${SLOT[k]}</span></label>`).join('')}</div></section>
  <details class="card pref"><summary>⏱ Tempo e difficoltà</summary>
  <h4>🗓 Lunedì – venerdì</h4><p class="lbl">Tempo massimo</p>${seg('wMin', mins, pr.wMin)}<p class="lbl">Difficoltà</p>${seg('wDiff', diffs, pr.wDiff)}
  <h4>🏖 Sabato e domenica</h4><p class="lbl">Tempo massimo</p>${seg('eMin', mins, pr.eMin)}<p class="lbl">Difficoltà</p>${seg('eDiff', diffs, pr.eDiff)}</details>
  <section class="card pref"><label class="switch"><input type="checkbox" name="season"${pr.season ? ' checked' : ''}><span class="sw"></span><span><b>🌿 Frutta e verdura di stagione</b><small>Preferisco i prodotti del mese</small></span></label></section>
  <details class="card pref"><summary>🚫 Ingredienti da evitare <span class="badge" id="discount">${pr.disliked.length}</span></summary><p class="muted small">Tocca per escluderli dal piano. Allergie, intolleranze e reflusso si impostano nella scheda della persona.</p>
  <input type="search" id="dissearch" placeholder="Cerca un ingrediente…" autocomplete="off"><div id="distags">${dis}</div></details>
  ${pr.blocked.length ? `<p><button type="button" class="ghost" data-act="unblock">Ripristina le ${pr.blocked.length} ricette escluse</button></p>` : ''}</form>
  
  
  
  <p class="muted small">Le stime (formula di Mifflin-St Jeor) sono indicative e non sostituiscono medico o nutrizionista, soprattutto in gravidanza, allattamento, con patologie o disturbi alimentari. Per le allergie controlla sempre le etichette.</p>`;
}

// Menu in alto (☰): sincronizzazione tra dispositivi e backup
function settingsHtml() {
  return `<div id="settings"><h2>Sincronizzazione e backup</h2><h3>Sincronizzazione tra dispositivi</h3>${syncHtml()}
  <details class="card"><summary>💾 Backup manuale (facoltativo)</summary><p class="muted small">${typeof sync !== 'undefined' && sync ? 'I dati sono già salvati su GitHub e sincronizzati: questo è solo una copia di sicurezza in più.' : 'Senza sincronizzazione i dati restano solo su questo dispositivo: fai ogni tanto un backup.'}</p>
  <button data-act="export">Esporta backup</button> <label class="btn">Importa backup<input type="file" id="import" accept=".json" hidden></label></details></div>`;
}
const openSettings = () => modal(settingsHtml());
const refreshSettings = () => { if (dlg.open && dlg.querySelector('#settings')) openSettings(); }; // ridisegna il menu se è aperto (dopo collega/scollega)

function weekNav() {
  const end = addDays(week, 6), f = d => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
  return `<div class="weeknav"><button data-act="week" data-n="-7" aria-label="Settimana precedente">‹</button><strong>${f(week)} – ${f(end)}</strong><button data-act="week" data-n="7" aria-label="Settimana successiva">›</button></div>`;
}
const draftBar = () => draft ? `<div class="card draft"><p><b>Nuovo piano generato.</b> Non è ancora salvato: se lo salvi sostituisce quello precedente su tutti i dispositivi.</p><div class="row"><button class="primary" data-act="dsave">Salva il nuovo piano</button><button data-act="dcancel">Tieni il precedente</button></div></div>` : '';
function draftSave() { if (!draft) return; draft = null; save(); render(); }
function draftCancel() {
  if (!draft) return;
  S.plans[draft.week] = draft.prev; S.have[draft.week] = draft.prevHave || {}; draft = null;
  render(); schedulePush();
}
function settleDraft() { // chiamata quando si lascia la pagina del piano con un'anteprima aperta
  if (!draft) return;
  if (confirm('Hai un nuovo piano non ancora salvato.\n\nOK = salva il nuovo piano\nAnnulla = tieni il piano precedente')) draftSave(); else draftCancel();
}
/* ---------- Chi mangia (icone persone) e pasti al sacco ---------- */
const fixIds = () => S.people.forEach((p, i) => { if (!p.id) p.id = 'p' + i; }); // id stabile per persona (serve a ricordare chi c'è in ogni pasto)
// Icona della persona: emoji scelta (p.icon) oppure iniziale. Se due persone hanno la stessa iniziale, si aggiunge la prima lettera che le distingue.
const gr = s => { s = String(s || '').trim(); if (!s) return ''; return typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)][0].segment : [...s][0]; };
const avatar = p => {
  if (p.icon) return p.icon;
  const a = [...(p.name || '').trim()], ini = (a[0] || '?').toUpperCase();
  const same = S.people.filter(q => q !== p && !q.icon && [...(q.name || '').trim()][0]?.toLowerCase() === a[0]?.toLowerCase());
  if (!same.length || a.length < 2) return ini;
  let idx = 1;
  same.forEach(q => { const b = [...q.name.trim()]; let j = 1; while (j < a.length && j < b.length && a[j].toLowerCase() === b[j].toLowerCase()) j++; idx = Math.max(idx, j); });
  return ini + a[Math.min(idx, a.length - 1)].toLowerCase();
};
const EMOJIS = ['🙂', '😎', '🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🦄', '🌸', '🌻', '⭐', '💪', '🍀', '🔥', '🚀'];
const personFlags = p => new Set([...DIETS[p.diet || 'onnivoro'][1], ...(p.allerg || [])]);
// Ricetta che mangia la persona p in questo pasto: quella del piano, quella al sacco, oppure nessuna se non c'è
const recipeFor = (m, p) => {
  if (!m || m.skip) return null;
  const base = BYID.get(m.id);
  if (!(m.away || []).includes(p.id)) return base;
  const b = (m.bag || {})[p.id];
  return b ? (b === '=' ? base : BYID.get(b)) : null;
};
const keepWho = m => ({ ...(m?.away ? { away: m.away } : {}), ...(m?.bag ? { bag: m.bag } : {}) });
function todayKeys() { // ingredienti che servono oggi (solo se oggi è nella settimana mostrata)
  const out = new Set(), plan = S.plans[wk()], idx = (new Date().getDay() + 6) % 7;
  if (!plan || iso(addDays(week, idx)) !== iso(new Date())) return out;
  ORDER.forEach(s => { const m = plan[idx]?.[s]; S.people.forEach(p => recipeFor(m, p)?.ing.forEach(([k]) => out.add(k))); });
  return out;
}
// Un preferito va "in cima" ai cambi solo se è bilanciato con il resto della GIORNATA. Non conta se si ripete nei giorni o nella settimana.
// Controllo: proteina e base di carboidrati diverse dall'altro pasto principale del giorno, e kcal/proteine del giorno in linea con il fabbisogno.
const CARB = new Set(['pasta', 'pastaint', 'riso', 'risoint', 'farro', 'orzo', 'couscous', 'gnocchi', 'polenta', 'patate', 'piadina', 'tortilla', 'ravioli', 'farina']);
function balanced(r, slot, day, only) {
  const d = S.plans[wk()]?.[day];
  if (!d) return true;
  if (slot === 'p' || slot === 'd') {
    const mine = r.ing.map(x => x[0]), cat = mainProt(r);
    for (const s of ['p', 'd']) {
      const o = s !== slot && d[s] && !d[s].skip && BYID.get(d[s].id);
      if (!o) continue;
      if (cat !== 'altro' && mainProt(o) === cat) return false; // stessa proteina a pranzo e a cena
      if (o.ing.some(([k]) => CARB.has(k) && mine.includes(k))) return false; // stessa base di carboidrati (es. pasta due volte)
      if (o.ing.filter(([k]) => !STAPLE.has(k) && mine.includes(k)).length >= 2) return false; // troppi ingredienti in comune
    }
  }
  const m = d[slot], who = only ? [only] : S.people.filter(p => !(m?.away || []).includes(p.id) || (m?.bag || {})[p.id] === '=');
  const en = ORDER.filter(s => S.prefs.meals[s]), tot = en.reduce((t, s) => t + SHARE[s], 0) || 1;
  return who.every(p => {
    let kc = 0, pt = 0, share = 0;
    en.forEach(s => {
      const x = s === slot ? r : recipeFor(d[s], p);
      if (!x) return; // pasto saltato o persona assente: non conta nel fabbisogno atteso
      const q = portion(x, p, s);
      kc += q.kcal; pt += q.p; share += SHARE[s] / tot;
    });
    const n = needs(p);
    return kc >= .8 * n.kcal * share && kc <= 1.2 * n.kcal * share && pt >= .8 * n.prot * share;
  });
}
const whoIcons = (m, s, day) => !S.people.length ? '' : `<span class="whos">${S.people.map(p => {
  const off = (m.away || []).includes(p.id);
  return `<button class="who${off ? ' off' : ''}${p.icon ? ' emo' : ''}" data-act="who" data-day="${day}" data-slot="${s}" data-pid="${esc(p.id)}" aria-pressed="${!off}" title="${esc(p.name)}: ${off ? "non c'è" : 'a tavola'}">${esc(avatar(p))}</button>`;
}).join('')}</span>`;
const bagHtml = (m, s, day) => (m.away || []).map(id => S.people.find(p => p.id === id)).filter(Boolean).map(p => {
  const b = (m.bag || {})[p.id], r = b && (b === '=' ? BYID.get(m.id) : BYID.get(b)), nm = esc(p.name), dat = `data-day="${day}" data-slot="${s}" data-pid="${esc(p.id)}"`;
  if (!r) return `<div class="bag"><span class="muted small">${nm} non c'è.</span> <button class="ghost small" data-act="bagadd" ${dat}>🧳 Aggiungi ${SLOT[s].toLowerCase()} al sacco</button></div>`;
  return `<div class="bag"><div class="slot">🧳 ${SLOT[s]} al sacco · ${nm}${b === '=' ? ' · stesso piatto' : ''}</div>
    ${titleRow(r, `data-day="${day}" data-slot="${s}"`, addDays(week, day).getMonth() + 1)}
    <div class="row">${metaM(r, addDays(week, day).getMonth() + 1, true)}<span class="grow"></span><button class="icon" data-act="bagswap" ${dat} title="Scegli un altro piatto">⇄</button><button class="icon" data-act="bagdel" ${dat} title="Togli il pasto al sacco">✕</button></div></div>`;
}).join('');
function viewPlan() {
  if (!S.people.length) return `<p>Prima aggiungi almeno una persona.</p><button class="primary" data-act="tab" data-tab="persone">Vai a Persone</button>`;
  const plan = S.plans[wk()], flags = forbidden();
  if (!plan) return weekNav() + `<div class="card center"><p>Nessun piano per questa settimana.</p><button class="primary" data-act="gen">Crea il piano della settimana</button></div>`;
  const days = plan.map((d, i) => {
    const date = addDays(week, i), meta = r => metaM(r, date.getMonth() + 1, true), ttl = (r, a) => titleRow(r, a, date.getMonth() + 1); // il chip di stagione si confronta con il mese di quel giorno
    const totals = S.people.map(p => {
      let kc = 0, pt = 0;
      ORDER.forEach(s => { const r = recipeFor(d[s], p); if (r) { const x = portion(r, p, s); kc += x.kcal; pt += x.p; } });
      return `<span>${esc(p.name)}: <b>${Math.round(kc)}</b> / ${needs(p).kcal} kcal · ${Math.round(pt)} g prot.</span>`;
    }).join('');
    const meals = ORDER.filter(s => d[s]).map(s => {
      const m = d[s], r = BYID.get(m.id);
      if (!r) return '';
      return `<div class="meal${m.skip ? ' skip' : ''}"><div class="slotrow"><div class="slot">${SLOT[s]}</div>${whoIcons(m, s, i)}</div>
        ${ttl(r, `data-day="${i}" data-slot="${s}"`)}
        ${safe(r, flags) ? '' : '<p class="warn">Non compatibile con diete o allergie attuali: cambiala.</p>'}
        <div class="row">${meta(r)}<span class="grow"></span>${stars(r)}
        <button class="icon" data-act="swap" data-day="${i}" data-slot="${s}" title="Cambia ricetta">⇄</button>
        <button class="icon${m.lock ? ' on' : ''}" data-act="lock" data-day="${i}" data-slot="${s}" title="Blocca: resta anche se rigeneri">${m.lock ? '🔒' : '🔓'}</button>
        <button class="icon${m.skip ? ' on' : ''}" data-act="skip" data-day="${i}" data-slot="${s}" title="Salto o mangio fuori">✕</button></div>${bagHtml(m, s, i)}</div>`;
    }).join('');
    const isToday = iso(date) === iso(new Date()), open = (!onlyToday || isToday) !== flip.has(i), title = `${DAYS[i]} ${date.getDate()}`; // con l'occhio acceso: aperto solo oggi, gli altri giorni si aprono toccandoli
    const head = onlyToday ? `<h3 class="dayh"><button class="dayhead" data-act="toggleday" data-day="${i}" aria-expanded="${open}"><span>${title}${isToday ? ' · oggi' : ''}</span><span class="chev">${open ? '▾' : '▸'}</span></button></h3>` : `<h3>${title}</h3>`;
    return `<article class="card day${isToday ? ' today' : ''}${open ? '' : ' closed'}">${head}${open ? meals + `<div class="totals">${totals}</div>` : ''}</article>`;
  }).join('');
  return weekNav() + draftBar() + `<p class="row"><button class="primary" data-act="gen">Rigenera</button><span class="muted small">⇄ cambia · 🔓 blocca · ✕ salta</span></p><div class="days">${days}</div>`;
}

function shopping() {
  const sum = {};
  (S.plans[wk()] || []).forEach((d, i) => {
    if (i < fromDay || i > toDay) return;
    ORDER.forEach(s => {
      const m = d[s], r = m && !m.skip && BYID.get(m.id);
      S.people.forEach(p => { const rp = recipeFor(m, p); if (rp) portion(rp, p, s).ing.forEach(([k, g]) => sum[k] = (sum[k] || 0) + g); });
    });
  });
  return sum;
}
function qty(k, g) {
  const i = ING[k];
  if (!(g > 0)) return 'q.b.';
  if (i.pz) { const n = Math.ceil(g / i.pz - .15) || 1; return `${n} pz`; }
  if (LIQ[k]) { const v = g / LIQ[k], r = v < 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v / 10) * 10; return r >= 1000 ? `${(r / 1000).toLocaleString('it-IT')} l` : `${r} ml`; }
  if (g < 1) return `${g.toFixed(1)} g`;
  const r = g < 100 ? Math.ceil(g / 5) * 5 : Math.ceil(g / 10) * 10;
  return r >= 1000 ? `${(r / 1000).toLocaleString('it-IT')} kg` : `${r} g`;
}
function viewShop() {
  const sum = shopping(), have = S.have[wk()] || {}, extra = S.extra[wk()] || [], need = todayKeys();
  const cats = {};
  Object.keys(sum).forEach(k => (cats[ING[k].cat] ||= []).push(k));
  const list = ['Ortofrutta', 'Panetteria', 'Carne e pesce', 'Salumi e formaggi', 'Frigo', 'Surgelati', 'Dispensa', 'Spezie'].filter(c => cats[c]).map(c =>
    `<article class="card"><h3>${c}</h3>${cats[c].sort((a, b) => ING[a].n.localeCompare(ING[b].n)).map(k => `<label class="item${need.has(k) ? ' need' : ''}"><input type="checkbox" data-have="${k}"${have[k] ? ' checked' : ''}><span>${iname(k)}</span><b>${qty(k, sum[k])}</b></label>`).join('')}</article>`).join('');
  return weekNav() + `<div class="grid"><label>Spesa da<select id="from">${opts(Object.fromEntries(DAYS.map((d, i) => [i, d])), fromDay)}</select></label><label>fino a<select id="to">${opts(Object.fromEntries(DAYS.map((d, i) => [i, d])), toDay)}</select></label></div>
  <p class="muted small">Spunta ciò che hai preso o hai già in casa. <span class="needkey">Barra verde</span>: serve oggi. Pasta, riso, carne e pesce: peso a crudo. Legumi: peso cotto e sgocciolato. Sale, acqua e aromi compaiono qui solo se li usi in una tua ricetta (puoi spuntarli se li hai già in casa).</p>
  ${list || '<p>Crea prima il piano di questa settimana.</p>'}
  <article class="card"><h3>Altro</h3>${extra.map((x, i) => `<div class="item"><input type="checkbox" data-extra="${i}"${x.done ? ' checked' : ''}><span>${esc(x.t)}</span><button class="icon" data-act="delx" data-i="${i}">✕</button></div>`).join('')}
  <form id="addx" class="row"><input name="t" placeholder="Es. caffè, detersivo" required><button>Aggiungi</button></form></article>
  <button data-act="share">Copia o condividi la lista</button>`;
}
async function shareList() {
  const sum = shopping(), have = S.have[wk()] || {};
  const lines = Object.keys(sum).filter(k => !have[k]).sort((a, b) => ING[a].cat.localeCompare(ING[b].cat)).map(k => `- ${iname(k)}: ${qty(k, sum[k])}`)
    .concat((S.extra[wk()] || []).filter(x => !x.done).map(x => '- ' + x.t));
  const text = 'Lista della spesa\n' + lines.join('\n');
  try {
    if (navigator.share) await navigator.share({ text });
    else { await navigator.clipboard.writeText(text); alert('Lista copiata.'); }
  } catch (e) { if (e.name !== 'AbortError') prompt('Copia la lista:', text); }
}

function bookResults() {
  const q = book.q.toLowerCase().split(/\s+/).filter(Boolean);
  let src;
  if (book.only === 'fav') src = Object.values(S.favs);
  else if (book.only === 'mine') src = S.custom;
  else { const fl = forbidden(); src = ALL.filter(r => (book.all || !r.combo) && safe(r, fl) && likes(r)); } // catalogo: solo ciò che va bene per le persone inserite
  const found = src.filter(r => (!book.meal || r.meals.includes(book.meal)) && r.diff <= book.diff && r.min <= book.min && q.every(w => r.name.toLowerCase().includes(w))).sort((a, b) => a.name.localeCompare(b.name, 'it'));
  const rest = found.length - book.n, empty = { fav: 'Nessun preferito: tocca ☆ su un piatto per salvarlo qui.', mine: 'Non hai ancora creato ricette: usa "+ Nuova ricetta mia".' }[book.only] || 'Nessuna ricetta con questi filtri.';
  return `<p class="muted">${found.length.toLocaleString('it-IT')} ricette${book.only === 'cat' ? ' adatte a chi segue la dieta' : ''}</p>` +
    (found.slice(0, book.n).map(r => `<div class="card meal">${titleRow(r)}<div class="row">${meta(r)}<span class="grow"></span>${stars(r)}</div></div>`).join('') || `<p>${empty}</p>`) +
    (rest > 0 ? `<p class="center"><button id="morer" data-act="morer">Mostra altre (${rest.toLocaleString('it-IT')})</button></p>` : '');
}
// Scrivo i risultati e, se ce ne sono altri, li carico da solo quando arrivi in fondo alla lista
let bookIO;
function showBook() {
  const box = $('#results'); if (!box) return;
  box.innerHTML = bookResults();
  bookIO?.disconnect();
  const b = $('#morer');
  if (b && 'IntersectionObserver' in window) { bookIO = new IntersectionObserver(en => { if (en[0].isIntersecting) { book.n += 40; showBook(); } }, { rootMargin: '300px' }); bookIO.observe(b); }
}
function viewBook() {
  const tabs = { cat: '📚 Catalogo', fav: '★ Preferiti', mine: '✏️ Mie' };
  queueMicrotask(showBook);
  return `<h2>Ricettario</h2><div class="seg bookseg">${Object.entries(tabs).map(([v, t]) => `<label><input type="radio" name="bookonly" data-f="only" value="${v}"${book.only === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
  <label class="check" id="allrow"${book.only === 'cat' ? '' : ' hidden'}><input type="checkbox" data-f="all"${book.all ? ' checked' : ''}> Includi anche le combinazioni automatiche (migliaia)</label>
  <div class="grid" id="filters">
  <label>Pasto<select data-f="meal">${opts({ '': 'Tutti', ...SLOT }, book.meal)}</select></label>
  <label>Difficoltà<select data-f="diff">${opts({ 3: 'Tutte', 2: 'Fino a media', 1: 'Facile' }, book.diff)}</select></label>
  <label>Tempo<select data-f="min">${opts({ 999: 'Qualsiasi', 15: '15 min', 30: '30 min', 60: '1 ora' }, book.min)}</select></label></div>
  <input id="q" type="search" placeholder="Cerca: es. farro zucca" value="${esc(book.q)}">
  <p><button data-act="new">+ Nuova ricetta mia</button></p><div id="results"></div>`;
}

/* ---------- Finestre ---------- */
const dlg = $('#dlg');
function modal(html) { dlg.innerHTML = `<button class="close" data-act="close" aria-label="Chiudi">✕</button>${html}`; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
const q = s => encodeURIComponent(s);
// Tecnica del passaggio -> [regex, emoji, animazione, etichetta]
const TECH = [
  [/°c|forno|inforna|teglia|cartoccio/, '🔥', 'glow', 'In forno'],
  [/tosta il pane/, '🍞', 'pop', 'Tosta'],
  [/rosola|soffrigg|salta|trifola|padella|scotta|stufa|appassisci|strapazza|griglia|sfuma/, '🍳', 'shake', 'In padella'],
  [/impast|lievit|stendi|tira /, '🤲', 'knead', 'Impasta'],
  [/taglia|trita|affetta|cubetti|dadini|rondelle|sfiletta|pulisci|sbuccia|lava |bastoncini|strisce|spicchi/, '🔪', 'chop', 'Taglia'],
  [/frull/, '🌀', 'spin', 'Frulla'],
  [/lascia|riposo|raffredda/, '⏳', 'flip', 'Attendi'],
  [/lessa|bolli|cuoci|scalda|brodo|idrata|ammoll|rassoda/, '🍲', 'bubble', 'Cuoci'],
  [/scol|sgocc/, '🫗', 'tilt', 'Scola'],
  [/mescol|unisci|sbatti|condisci|aggiungi|manteca|spalma|versa|farcisci|componi|completa|amalgam|alterna|forma|riempi|chiudi|passa/, '🥣', 'stir', 'Mescola'],
  [/servi|accompagna|adagia|disponi/, '🍽️', 'pop', 'Impiatta']
];
const stepHtml = (s, i, name) => {
  const [, e, c, l] = TECH.find(t => t[0].test(s.toLowerCase())) || [0, '👨‍🍳', 'pop', 'Prepara'];
  return `<div class="step"><div class="anim" aria-hidden="true"><span class="${c}">${e}</span></div><div><small>${i + 1} · ${l}</small><p>${esc(s)}</p></div></div>`;
};
const links = r => {
  const base = (r.q || r.name).replace(/ (alle erbe|al limone|al pesto|al curry|soia e sesamo)/, '');
  const mine = r.url ? `<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener">${/youtu|vimeo|tiktok|instagram|facebook/i.test(r.url) ? '▶ Il mio video' : '🔗 La mia ricetta'}</a> ` : '';
  return mine + `<a class="btn" href="https://www.giallozafferano.it/ricerca-ricette/${q(base).replace(/%20/g, '+')}/" target="_blank" rel="noopener">📖 Ricetta su GialloZafferano</a>
    <a class="btn" href="https://www.youtube.com/results?search_query=${q('ricetta ' + base)}&sp=EgIQAQ%253D%253D" target="_blank" rel="noopener">▶ Video ricetta</a>`;
};
function openRecipe(id, day, slot) {
  const r = BYID.get(id), mm = day !== undefined && day !== '' && slot ? S.plans[wk()]?.[+day]?.[slot] : null, people = mm ? S.people.filter(p => recipeFor(mm, p)?.id === r.id) : S.people, mo = day !== undefined && day !== '' ? addDays(week, +day).getMonth() + 1 : undefined;
  const portions = people.map(p => portion(r, p, slot || r.meals[0]));
  const rows = r.ing.map(([k, g], j) => {
    const each = portions.map(x => x.ing[j][1]);
    return `<tr><td>${iname(k)}</td>${people.length ? each.map(v => `<td>${amount(k, v)}</td>`).join('') + `<td><b>${amount(k, each.reduce((a, b) => a + b, 0))}</b></td>` : `<td>${amount(k, g)}</td>`}</tr>`;
  }).join('');
  modal(`<h2>${esc(r.name)}</h2><p class="row">${metaM(r, mo)}${stars(r)}</p>${seasonNote(r)}<p class="row links">${links(r)}</p>
  <div class="scroll"><table><tr><th>Ingrediente</th>${people.length ? people.map(p => `<th>${esc(p.name)}</th>`).join('') + '<th>Totale</th>' : '<th>1 porzione</th>'}</tr>${rows}
  ${people.length ? `<tr class="muted"><td>kcal</td>${portions.map(x => `<td>${Math.round(x.kcal)}</td>`).join('')}<td></td></tr>` : ''}</table></div>
  <p class="muted small">Pasta, riso, carne e pesce: peso a crudo. Legumi: cotti e sgocciolati. Liquidi in ml, 1 cucchiaio = circa 15 ml.</p><h3>Preparazione</h3><div class="steps">${r.steps.map((s, i) => stepHtml(s, i, r.name)).join('')}</div>
  <p><button class="ghost" data-act="block" data-id="${esc(r.id)}">Non propormela più</button>${S.custom.some(c => c.id === r.id) ? ` <button class="ghost" data-act="editr" data-id="${esc(r.id)}">✏️ Modifica ricetta</button> <button class="ghost" data-act="delr" data-id="${esc(r.id)}">Elimina ricetta</button>` : ''}</p>`);
}
function openSwap(day, slot, pid) {
  const cur = S.plans[wk()][day][slot].id, bagP = pid ? S.people.find(p => p.id === pid) : null, good = r => S.favs[r.id] && balanced(r, slot, day, bagP);
  const pool = candidates(slot, day, bagP).filter(r => r.id !== cur);
  const chosen = new Set(pool.filter(good).slice(0, 5)); // in cima i preferiti, ma solo quelli bilanciati con il resto della giornata (si possono ripetere anche tutti i giorni)
  for (let i = 0; chosen.size < Math.min(10, pool.length) && i < 300; i++) chosen.add(pool[Math.random() * pool.length | 0]);
  const item = r => `<button class="choice" data-act="${pid ? 'usebag' : 'use'}" data-id="${esc(r.id)}" data-day="${day}" data-slot="${slot}" data-pid="${pid || ''}">${S.favs[r.id] ? '★ ' : ''}${esc(r.name)}<small>${r.min} min · ${DIFF[r.diff]}${seasonTag(r)}</small></button>`;
  modal(`<h2>${bagP ? `${esc(bagP.name)}: ${SLOT[slot].toLowerCase()} al sacco` : `Cambia ${SLOT[slot].toLowerCase()}`}</h2>${slot === 'p' || slot === 'd' ? `<button class="saladbtn" data-act="salad" data-day="${day}" data-slot="${slot}" data-pid="${pid || ''}">🥗 Crea un'insalatona</button>` : ''}<input id="swapq" type="search" placeholder="Cerca tra tutte le ricette adatte"><div id="swaplist">${[...chosen].map(item).join('') || '<p>Nessuna alternativa compatibile.</p>'}</div>
  <p><button data-act="swap" data-day="${day}" data-slot="${slot}" data-pid="${pid || ''}">Altre proposte</button></p>`);
  $('#swapq').oninput = e => {
    const q = e.target.value.toLowerCase().split(/\s+/).filter(Boolean);
    $('#swaplist').innerHTML = (q.length ? pool.filter(r => q.every(w => r.name.toLowerCase().includes(w))).sort((a, b) => !!good(b) - !!good(a)).slice(0, 30) : [...chosen]).map(item).join('') || '<p>Nessun risultato.</p>';
  };
}
/* ---------- Insalatona: scelta degli ingredienti ---------- */
const animalish = k => /[MFKP]/.test(ING[k].flags) || SAL.animal.some(x => x.k === k);
const animalName = k => SAL.animal.find(x => x.k === k)?.n || ING[k].n.toLowerCase();
// Proteina animale consigliata: evita quelle dei giorni vicini (ieri, domani, altro pasto di oggi) e quelle già molto presenti in settimana
function saladSuggest(day, slot, ok) {
  const dayPlan = d => S.plans[iso(addDays(week, 7 * Math.floor(d / 7)))]?.[((d % 7) + 7) % 7];
  const keysOf = (d, slots) => { const out = new Set(); slots.forEach(s => { const m = dayPlan(d)?.[s]; if (!m || m.skip || (d === day && s === slot)) return; BYID.get(m.id)?.ing.forEach(([k]) => out.add(k)); }); return out; };
  const near = new Set([...keysOf(day - 1, ['p', 'd']), ...keysOf(day + 1, ['p', 'd']), ...keysOf(day, ['p', 'd'])]), cnt = {};
  (S.plans[wk()] || []).forEach((d, i) => ['p', 'd'].forEach(s => { const m = d[s]; if ((i === day && s === slot) || !m || m.skip) return; BYID.get(m.id)?.ing.forEach(([k]) => cnt[k] = (cnt[k] || 0) + 1); }));
  const lab = d => [...keysOf(d, ['p', 'd'])].filter(animalish).map(animalName);
  const best = SAL.animal.filter(x => ok(x.k)).map((x, i) => ({ k: x.k, s: -i * .5 - (near.has(x.k) ? 10 : 0) - (cnt[x.k] || 0) * 2 })).sort((a, b) => b.s - a.s)[0];
  return { k: best?.k || '', prev: lab(day - 1), next: lab(day + 1) };
}
function openSalad(day, slot, pid) {
  const person = pid ? S.people.find(p => p.id === pid) : null, flags = person ? personFlags(person) : forbidden();
  const ok = k => ![...ING[k].flags].some(f => flags.has(f));
  const o = S.plans[wk()][day][slot], cur = (pid ? o.bag?.[pid] : o.id) || '';
  const sug = saladSuggest(day, slot, ok), sel = s => new Set((s || '').split('+').filter(Boolean));
  let bs, vs, animal, seed;
  if (cur.startsWith('i:')) { const [, b, v, a, s] = cur.split(':'); bs = sel(b); vs = sel(v); animal = a || '-'; seed = s || '-'; } // si riparte dall'insalatona attuale
  else { bs = new Set(['iceberg']); vs = new Set(['ceci']); animal = sug.k || '-'; seed = ok('semi') ? 'semi' : '-'; }
  if (animal !== '-' && !(SAL.animal.some(x => x.k === animal) && ok(animal))) animal = '-';
  if (seed !== '-' && !(SAL.seed.some(x => x.k === seed) && ok(seed))) seed = '-';
  const grp = (title, name, type, list, selected, extra = '') => `<fieldset><legend>${title}</legend><div class="pills">${extra}${list.filter(x => ok(x.k)).map(x => `<label class="pill"><input type="${type}" name="${name}" value="${x.k}"${selected.has(x.k) ? ' checked' : ''}><span>${esc(cap(x.n))}</span></label>`).join('')}</div></fieldset>`;
  const none = (name, on, t) => `<label class="pill"><input type="radio" name="${name}" value="-"${on ? ' checked' : ''}><span>${t}</span></label>`;
  const parts = [sug.prev.length ? 'ieri: ' + sug.prev.join(', ') : '', sug.next.length ? 'domani: ' + sug.next.join(', ') : ''].filter(Boolean);
  const tip = sug.k ? `<p class="tip">💡 ${parts.length ? `Nei giorni vicini hai ${parts.join(' · ')}. Per variare ti propongo <b>${animalName(sug.k)}</b>.` : `Ti propongo <b>${animalName(sug.k)}</b>.`} Puoi cambiarla come vuoi.</p>` : '';
  modal(`<h2>🥗 Insalatona</h2><p class="muted small">${SLOT[slot]}${person ? ' · ' + esc(person.name) : ''}: scegli tu gli ingredienti.</p>${tip}
  <div id="salad">${grp('Base (una o più)', 'sb', 'checkbox', SAL.base, bs)}${grp('Proteina vegetale (una o più)', 'sl', 'checkbox', SAL.veg, vs)}${grp('Proteina animale (facoltativa)', 'sa', 'radio', SAL.animal, new Set([animal]), none('sa', animal === '-', 'Nessuna'))}${grp('Semi per decorare', 'ss', 'radio', SAL.seed, new Set([seed]), none('ss', seed === '-', 'Nessuno'))}
  <p id="saladname" class="small"></p>
  <button class="primary" id="saladgo" data-act="${pid ? 'usebag' : 'use'}" data-day="${day}" data-slot="${slot}" data-pid="${pid || ''}" data-id="">Usa questa insalatona</button></div>`);
  updateSalad();
}
function updateSalad() {
  const box = $('#salad'); if (!box) return;
  const vals = n => [...box.querySelectorAll(`input[name="${n}"]:checked`)].map(x => x.value);
  const id = `i:${vals('sb').join('+')}:${vals('sl').join('+')}:${vals('sa')[0] || '-'}:${vals('ss')[0] || '-'}`, r = saladRecipe(id), go = $('#saladgo');
  go.disabled = !r; go.dataset.id = id;
  $('#saladname').innerHTML = r ? `<b>${esc(r.name)}</b>` : 'Scegli almeno una base e una proteina.';
}
function editPerson(i) {
  const p = S.people[i] || { name: '', sex: 'F', age: '', height: '', weight: '', act: 1.375, goal: 'mantenere', diet: 'onnivoro', allerg: [] };
  modal(`<h2>${i < 0 ? 'Nuova persona' : 'Modifica'}</h2><form id="person" data-i="${i}"><label>Nome<input name="name" required value="${esc(p.name)}"></label>
  <label>Icona <span class="muted small">(vuoto = lettera automatica)</span><input name="icon" placeholder="Scrivi un emoji o una lettera" autocomplete="off" value="${esc(p.icon || '')}"></label>
  <div class="emojis">${EMOJIS.map(e => `<button type="button" data-act="pickicon" data-v="${e}">${e}</button>`).join('')}<button type="button" class="ghost" data-act="pickicon" data-v="">Lettera</button></div>
  <div class="grid"><label>Sesso<select name="sex">${opts({ F: 'Donna', M: 'Uomo' }, p.sex)}</select></label><label>Età<input name="age" type="number" min="10" max="100" required value="${p.age}"></label>
  <label>Altezza (cm)<input name="height" type="number" min="120" max="230" required value="${p.height}"></label><label>Peso (kg)<input name="weight" type="number" min="30" max="250" step="0.1" required value="${p.weight}"></label></div>
  <label>Attività fisica<select name="act">${opts(ACT, p.act)}</select></label><label>Obiettivo<select name="goal">${opts(GOALS, p.goal)}</select></label>
  <label>Tipo di dieta<select name="diet">${opts(DIETS, p.diet)}</select></label>
  <fieldset><legend>Allergie, intolleranze e salute</legend>${Object.entries(ALLERG).map(([k, n]) => `<label class="check"><input type="checkbox" name="allerg" value="${k}"${p.allerg.includes(k) ? ' checked' : ''}> ${n}</label>`).join('')}</fieldset>
  <button class="primary">Salva</button></form>`);
}
// Elenco ingredienti per il menu a tendina: con un testo mostra solo quelli che lo contengono
function ingOpts(v = '', keep = '') {
  const f = v.toLowerCase().trim();
  const list = Object.entries(ING).filter(([k, i]) => !f || k === keep || i.n.toLowerCase().includes(f)).sort((a, b) => a[1].n.localeCompare(b[1].n));
  return `<option value="">${f && !list.length ? 'Nessun risultato' : '— scegli ingrediente —'}</option>` + list.map(([k, i]) => `<option value="${k}"${k === keep ? ' selected' : ''}>${i.n}</option>`).join('');
}
function newRecipe(id) {
  const old = typeof id === 'string' ? S.custom.find(x => x.id === id) : null; // con un id si modifica una ricetta creata da me
  const line = (k = '', g = '') => `<div class="ingrow"><input type="search" class="ingq" placeholder="🔍 Cerca ingrediente (es. pomodoro)" autocomplete="off"><div class="row ingline"><select name="k">${ingOpts('', k)}</select><input name="g" type="number" min="0" step="0.1" placeholder="q.b." value="${g}"></div></div>`;
  modal(`<h2>${old ? 'Modifica ricetta' : 'Nuova ricetta'}</h2><form id="recipe"${old ? ` data-edit="${esc(old.id)}"` : ''}><label>Nome<input name="name" required value="${esc(old?.name || '')}"></label>
  <fieldset><legend>Adatta per</legend>${ORDER.map(k => `<label class="check"><input type="checkbox" name="meal" value="${k}"${old?.meals.includes(k) ? ' checked' : ''}> ${SLOT[k]}</label>`).join('')}</fieldset>
  <div class="grid"><label>Minuti<input name="min" type="number" min="1" required value="${old?.min ?? 30}"></label><label>Difficoltà<select name="diff">${opts({ 1: 'Facile', 2: 'Media', 3: 'Impegnativa' }, old?.diff || 1)}</select></label></div>
  <label>Link alla ricetta o al video (facoltativo)<input name="url" inputmode="url" autocapitalize="off" autocorrect="off" placeholder="https://www.youtube.com/…" value="${esc(old?.url || '')}"></label>
  <h3>Ingredienti per 1 porzione (in grammi; per i liquidi 1 ml = 1 g; per spezie e aromi bastano pochi grammi, anche 0,5)</h3><p class="muted small">Se lasci vuota la quantità compare "q.b." (quanto basta), utile per sale, spezie o aromi.</p><div id="lines">${old ? old.ing.map(([k, g]) => line(k, g > 0 ? +(+g).toFixed(1) : '')).join('') + line() : line().repeat(4)}</div><button type="button" id="more">+ ingrediente</button>
  <label>Preparazione (un passaggio per riga)<textarea name="steps" rows="4" required>${esc(old ? old.steps.join('\n') : '')}</textarea></label><button class="primary">${old ? 'Salva modifiche' : 'Salva ricetta'}</button></form>`);
  $('#more').onclick = () => $('#lines').insertAdjacentHTML('beforeend', line());
}

/* ---------- Eventi ---------- */
// Occhio in alto (solo nella scheda Piano): con l'occhio acceso si vede solo il giorno corrente, gli altri si aprono toccandoli. Si ricorda anche dopo aver cambiato scheda o riaperto l'app (solo su questo dispositivo).
let onlyToday = false; try { onlyToday = localStorage.getItem('dietapp-eye') === '1'; } catch (e) { }
const flip = new Set(); // giorni aperti/chiusi a mano rispetto all'impostazione di base; si azzera cambiando scheda o settimana
const EYE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
function syncEye() {
  const b = $('#eye');
  b.hidden = tab !== 'piano';
  b.classList.toggle('on', onlyToday);
  b.setAttribute('aria-pressed', onlyToday);
  b.title = onlyToday ? 'Mostra tutti i giorni' : 'Mostra solo oggi';
  b.innerHTML = EYE + (onlyToday ? '' : '<path d="M3 3l18 18"/>') + '</svg>';
}
function render() {
  fixIds(); $('#main').innerHTML = { persone: viewPeople, piano: viewPlan, spesa: viewShop, ricette: viewBook }[tab]();
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab)); syncEye();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const { act, id, i, day, slot, n, pid } = b.dataset;
  const meal = () => S.plans[wk()][day][slot];
  const acts = {
    menu: openSettings,
    dsave: draftSave,
    eye: () => { onlyToday = !onlyToday; flip.clear(); try { localStorage.setItem('dietapp-eye', onlyToday ? '1' : '0'); } catch (e) { } render(); },
    toggleday: () => { flip.has(+day) ? flip.delete(+day) : flip.add(+day); render(); },
    dcancel: draftCancel,
    tab: () => { if (b.dataset.tab !== tab) { settleDraft(); flip.clear(); } tab = b.dataset.tab; render(); scrollTo(0, 0); },
    close: () => dlg.close(),
    edit: () => editPerson(+i),
    pickicon: () => { b.closest('form').elements.icon.value = b.dataset.v; },
    salad: () => openSalad(+day, slot, pid || undefined),
    delp: () => { if (confirm(`Eliminare ${S.people[i].name}?`)) { S.people.splice(i, 1); save(); render(); } },
    week: () => { settleDraft(); flip.clear(); week = addDays(week, +n); fromDay = 0; toDay = 6; render(); },
    gen: generate,
    open: () => openRecipe(id, day, slot),
    swap: () => openSwap(+day, slot, pid || undefined),
    who: () => { const m = meal(), a = m.away || (m.away = []), k = a.indexOf(pid); if (k < 0) a.push(pid); else { a.splice(k, 1); if (m.bag) delete m.bag[pid]; } save(); render(); },
    bagadd: () => { (meal().bag ||= {})[pid] = '='; save(); render(); },
    bagdel: () => { delete meal().bag?.[pid]; save(); render(); },
    bagswap: () => openSwap(+day, slot, pid),
    usebag: () => { (meal().bag ||= {})[pid] = id; save(); dlg.close(); render(); },
    use: () => { const o = S.plans[wk()][day][slot]; S.plans[wk()][day][slot] = { id, lock: true, ...keepWho(o) }; save(); dlg.close(); render(); },
    lock: () => { meal().lock = !meal().lock; save(); render(); },
    skip: () => { meal().skip = !meal().skip; save(); render(); },
    fav: () => {
      if (S.favs[id]) delete S.favs[id]; else S.favs[id] = BYID.get(id); // copia completa: resta salvata
      save(); reindex(); render();
      if (dlg.open) dlg.querySelectorAll('.star').forEach(x => { x.classList.toggle('on', !!S.favs[id]); x.textContent = S.favs[id] ? '★' : '☆'; });
    },
    block: () => { S.prefs.blocked.push(id); save(); dlg.close(); alert('Non verrà più proposta. Usa ⇄ per sostituirla nel piano.'); },
    unblock: () => { S.prefs.blocked = []; save(); render(); },
    delr: () => { if (confirm('Eliminare la ricetta?')) { S.custom = S.custom.filter(r => r.id !== id); delete S.favs[id]; save(); reindex(); dlg.close(); render(); } },
    new: () => newRecipe(),
    morer: () => { book.n += 40; showBook(); },
    editr: () => newRecipe(id),
    delx: () => { S.extra[wk()].splice(i, 1); save(); render(); },
    syncnow: () => syncNow(),
    synclink: () => syncLink(),
    unsync: () => { if (confirm('Scollegare da GitHub? I dati restano su questo dispositivo.')) { sync = null; try { localStorage.removeItem(SKEY); } catch (e) { } render(); refreshSettings(); } },
    share: shareList,
    export: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      a.download = `dietapp-backup-${iso(new Date())}.json`; a.click();
    }
  };
  acts[act]?.();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f);
  let reopen = null;
  if (f.id === 'syncform') { connectSync(d); return; }
  if (f.id === 'person') {
    const p = { ...Object.fromEntries(d), allerg: d.getAll('allerg') }, i = +f.dataset.i; p.icon = gr(p.icon); if (!p.icon) delete p.icon;
    p.id = i < 0 ? 'p' + Date.now().toString(36) : S.people[i].id || 'p' + i; if (i < 0) S.people.push(p); else S.people[i] = p;
    dlg.close();
  } else if (f.id === 'recipe') {
    const g = d.getAll('g'), ing = d.getAll('k').map((k, i) => [k, Math.max(0, +g[i] || 0)]).filter(x => x[0]), meals = d.getAll('meal').join(''); // senza grammi = q.b.
    if (!ing.length || !meals) return alert('Scegli almeno un pasto e almeno un ingrediente.');
    let url = (d.get('url') || '').trim(); if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    const base = { name: d.get('name'), meals, min: +d.get('min'), diff: +d.get('diff'), ing, steps: d.get('steps').split('\n').filter(x => x.trim()) }, eid = f.dataset.edit;
    if (eid) {
      const i = S.custom.findIndex(x => x.id === eid), r = { ...S.custom[i], ...base };
      if (url) r.url = url; else delete r.url;
      S.custom[i] = r; if (S.favs[eid]) S.favs[eid] = r; reopen = eid;
    } else { const r = { id: 'u:' + Date.now(), ...base }; if (url) r.url = url; S.custom.push(r); book.only = 'mine'; }
    reindex(); dlg.close();
  } else if (f.id === 'addx') (S.extra[wk()] ||= []).push({ t: d.get('t'), done: false });
  save(); render();
  if (reopen) openRecipe(reopen);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.closest('#prefs')) {
    const d = new FormData($('#prefs')), pr = S.prefs;
    pr.meals = Object.fromEntries(ORDER.map(k => [k, d.getAll('meal').includes(k)]));
    ['wMin', 'wDiff', 'eMin', 'eDiff'].forEach(k => pr[k] = +d.get(k));
    pr.season = d.has('season'); pr.disliked = d.getAll('dis'); save();
    const bd = $('#discount'); if (bd) bd.textContent = pr.disliked.length;
  } else if (t.closest('#salad')) { updateSalad(); }
  else if (t.dataset.have) { (S.have[wk()] ||= {})[t.dataset.have] = t.checked; save(); }
  else if (t.dataset.extra) { S.extra[wk()][t.dataset.extra].done = t.checked; save(); }
  else if (t.id === 'from') { fromDay = +t.value; if (toDay < fromDay) toDay = fromDay; render(); }
  else if (t.id === 'to') { toDay = +t.value; if (fromDay > toDay) fromDay = toDay; render(); }
  else if (t.dataset.f) {
    const f = t.dataset.f;
    book[f] = ['diff', 'min'].includes(f) ? +t.value : f === 'all' ? t.checked : t.value; book.n = 40;
    if (f === 'only') { const ar = $('#allrow'); if (ar) ar.hidden = t.value !== 'cat'; }
    showBook();
  }
  else if (t.id === 'import') {
    t.files[0].text().then(x => {
      const data = JSON.parse(x);
      if (!Array.isArray(data.people) || !data.prefs) throw 0;
      if (!confirm('Sostituire tutti i dati attuali con il backup?')) return;
      S = { ...DEFAULTS(), ...data }; draft = null; save(); reindex(); render();
    }).catch(() => alert('File di backup non valido.'));
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { book.q = e.target.value; book.n = 40; showBook(); }
  else if (e.target.classList.contains('ingq')) { // ricerca ingrediente nel modulo ricetta
    const sel = e.target.nextElementSibling.querySelector('select'), v = e.target.value;
    sel.innerHTML = ingOpts(v, v.trim() ? '' : sel.value);
    if (v.trim() && sel.options.length > 1) sel.selectedIndex = 1; // seleziona il primo risultato
  }
  else if (e.target.id === 'dissearch') {
    const v = e.target.value.toLowerCase().trim();
    document.querySelectorAll('#distags .tag').forEach(t => t.hidden = !t.textContent.toLowerCase().includes(v));
    document.querySelectorAll('#distags .cat').forEach(c => c.hidden = !c.querySelector('.tag:not([hidden])'));
  }
});
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
