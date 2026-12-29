'use strict';
const $ = id => document.getElementById(id), app = $('app');
const icon = n => { const f = I[n][0] === 'F';
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${f ? 'currentColor' : 'none'}" stroke="${f ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n].slice(1)}</svg>`; };

/* ---------- État : une pile d'écrans, chacun avec ses réponses ---------- */
const HOME = {v: 'accueil', a: {}};
let pile = [HOME];
const now = () => pile[pile.length - 1];
function save() { try { localStorage.guide = JSON.stringify({t: Date.now(), pile}); } catch {} }
function show(v, a) { pile.push({v, a: {...now().a, ...a}}); draw(); }
function back() { if (pile.length > 1) pile.pop(); draw(); }
function home() { pile = [HOME]; draw(); }

/* ---------- Vitesses ---------- */
const FAST = {4: 8, 8: 15, 15: 30, 30: 60, 60: 125}, SLOW = {8: 4, 15: 8, 30: 15, 60: 30, 125: 60};
const sec = v => { v = v.replace(' s', ''); return v.includes('/') ? 1 / v.split('/')[1] : +v; };
const isFrac = v => v.includes('/');
function faster(v) {
  if (isFrac(v)) { const d = +v.split('/')[1]; return d >= 4000 ? null : '1/' + (FAST[d] || Math.min(4000, d * 2)); }
  const s = parseFloat(v); return s === 1 ? '1/2' : (s === 30 ? 15 : s === 15 ? 8 : s / 2) + ' s';
}
function slower(v, max) {
  if (isFrac(v)) { const d = +v.split('/')[1]; return d <= 2 ? '1 s' : '1/' + (SLOW[d] || Math.round(d / 2)); }
  const s = parseFloat(v), n = s === 8 ? 15 : Math.min(s * 2, max); return s >= max ? null : Math.min(n, max) + ' s';
}
const canon = v => isFrac(v) ? v.replace(' s', '') : v.replace(' s', '').replace('.', '"') + (v.includes('.') ? '' : '"');

/* ---------- Luminosité, comptée en tiers comme sur le Canon ---------- */
const third = c => (c[0] === '-' ? -1 : 1) * c.replace(/^[+-]/, '').split(' ').reduce((n, p) => n + (p.includes('/') ? +p[0] : p * 3), 0);
function comp(n) {
  if (!n) return '0';
  const a = Math.abs(n), w = Math.floor(a / 3), r = a % 3;
  return (n < 0 ? '-' : '+') + [w || '', r ? r + '/3' : ''].filter(Boolean).join(' ');
}

/* ---------- Des réponses au réglage ---------- */
function sceneId(t, a) {
  const duo = a.cadre === 'duo';
  if (t === 'T:duo_bleue') return duo ? 'duo_bleue' : 'por_bleue';
  if (t === 'T:cj_portrait') return duo ? 'cj_duo' : 'cj_portrait';
  if (t === 'R:aurore') return a.ciel === 'etoiles' ? 'etoiles' : a.aurore;
  if (t === 'T:jour') return a.jour;
  return t.slice(2);
}
/* Ce que chaque bouton enregistre, par question puis par position */
const NOTE = {
  per_cadre: [{cadre: 'portrait'}, {cadre: 'duo'}],
  per_lum: a => { const p = a.cadre === 'duo' ? 'duo' : 'por'; return [{jour: p + '_soleil'}, {}, {jour: p + '_nuages'}, {}, {}, {}]; },
  pay_lum: [{jour: 'pay_soleil'}, {jour: 'pay_nuages'}, {}, {}, {}],
  vitesse: [{jour: 'mvt_marche'}, {jour: 'mvt_course'}, {jour: 'mvt_rapide'}],
  neige: [{neige: true}, {neige: false}],
  ciel: [{}, {ciel: 'etoiles'}, {}],
  aurore: [{aurore: 'aur_faible', ciel: 'aurore'}, {aurore: 'aur_moyenne', ciel: 'aurore'}, {aurore: 'aur_vive', ciel: 'aurore'}],
  devant: [{devant: true}, {devant: false}]
};
function answer(k, i) {
  const a = now().a, n = NOTE[k], extra = (typeof n === 'function' ? n(a) : n || [])[i] || {}, t = Q[k].opts[i].t;
  if (/^[TR]:/.test(t)) { const all = {...a, ...extra}; show('resultat', {...extra, r: make(sceneId(t, all), all)}); }
  else show(t, extra);
}
function make(id, a) {
  const r = {...R[id], n: 0};
  r.vitesse = r.vitesse === 'auto' ? 'auto' : isFrac(r.vitesse) ? r.vitesse.replace(' s', '') : r.vitesse;
  if (a.neige && r.correction !== '-') { r.correction = comp(third(r.correction) + 3); r.scene += ', neige partout'; }
  if (a.devant) r.scene += ", quelqu'un pose devant";
  r.devant = !!a.devant;
  if (a.ev != null) useLight(r, a.ev);
  return r;
}

/* ---------- Lumière mesurée dans la photo de l'iPhone ---------- */
const lightName = ev => ev >= 13 ? 'très forte' : ev >= 10 ? 'bonne' : ev >= 7 ? 'faible' : 'très faible';
function useLight(r, ev) {
  if (r.mode !== 'Av' || !/^(pay_(soleil|nuages|couleurs)|(por|duo)_(soleil|nuages)|cj_(portrait|duo))$/.test(r.id)) return;
  const f = +r.ouverture.slice(2), c = third(r.correction) / 3;
  const time = iso => f * f * 2 ** c / (2 ** ev * iso / 100);
  if (/^pay/.test(r.id)) {
    const t = time(100);
    r.trepied = t > 1 / 30 ? 'impératif' : t > 1 / 125 ? 'conseillé' : 'inutile';
    r.mesure = 'le trépied est choisi selon elle';
    return;
  }
  const goal = r.zoom === '55' ? 1 / 160 : 1 / 60;
  let iso = +r.iso;
  while (time(iso) > goal && iso < 3200) iso *= 2;
  if (time(iso) > goal) { r.trepied = 'impératif'; r.conseil = 'Il fait sombre : restez immobiles'; }
  else if (r.id === 'por_nuages') r.conseil = '';
  r.iso = String(iso);
  r.mesure = "l'ISO est choisi selon elle";
}
/* Lit ISO, durée et ouverture dans le fichier (JPEG ou HEIC), sans réseau */
function readExif(buf) {
  const b = new Uint8Array(buf), d = new DataView(buf);
  for (let i = 0; i < b.length - 14; i++) {
    if (b[i] !== 0x45 || b[i + 1] !== 0x78 || b[i + 2] !== 0x69 || b[i + 3] !== 0x66 || b[i + 4] || b[i + 5]) continue;
    const o = i + 6, le = b[o] === 0x49 && b[o + 1] === 0x49;
    if (!le && !(b[o] === 0x4D && b[o + 1] === 0x4D)) continue;
    try {
      if (d.getUint16(o + 2, le) !== 42) continue;
      const ifd = p => { const out = {}, n = d.getUint16(o + p, le);
        for (let k = 0; k < n; k++) { const e = o + p + 2 + k * 12; out[d.getUint16(e, le)] = e; } return out; };
      const ratio = e => { const p = o + d.getUint32(e + 8, le); return d.getUint32(p, le) / d.getUint32(p + 4, le); };
      const root = ifd(d.getUint32(o + 4, le));
      const x = ifd(d.getUint32(root[0x8769] + 8, le));
      const t = ratio(x[0x829A]), f = ratio(x[0x829D]);
      const iso = d.getUint16(x[0x8827] + 2, le) === 4 ? d.getUint32(x[0x8827] + 8, le) : d.getUint16(x[0x8827] + 8, le);
      const ev = Math.log2(f * f / t) - Math.log2(iso / 100);
      if (Number.isFinite(ev)) return {t, f, iso, ev};
    } catch {}
  }
  return null;
}
$('photo').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  let x = null; try { x = readExif(await file.arrayBuffer()); } catch {}
  show('mesure', {ev: x && x.ev >= 3 ? x.ev : null, x});
});

/* ---------- Correction après la photo test ---------- */
const NIGHT = /^(aur_|etoiles)/;
function fix(r, what) {
  const set = (name, k, to) => ({name, from: r[k], to, k});
  if (what === 'sombre' || what === 'claire') {
    const dark = what === 'sombre';
    if (r.mode !== 'M') {
      const n = third(r.correction) + (dark ? 3 : -3);
      return Math.abs(n) > 9 ? {stop: dark ? 'La luminosité est au maximum. Cherche un endroit plus éclairé.' : 'La luminosité est au minimum. Cherche un endroit moins éclairé.'}
        : set('Luminosité', 'correction', comp(n));
    }
    const iso = +r.iso, max = NIGHT.test(r.id) ? 15 : 30;
    if (dark) {
      if (iso < 6400) return set('ISO', 'iso', String(iso * 2));
      const v = slower(r.vitesse, max);
      return v ? set('Vitesse', 'vitesse', v) : {stop: "Tu es au maximum de ton appareil. Attends que le ciel soit plus lumineux."};
    }
    if (r.id === 'aur_vive' && sec(r.vitesse) > 2) return set('Vitesse', 'vitesse', faster(r.vitesse));
    if (iso > 100) return set('ISO', 'iso', String(iso / 2));
    const v = faster(r.vitesse);
    return v ? set('Vitesse', 'vitesse', v) : {stop: "Tu es au minimum de ton appareil."};
  }
  if (what === 'bouge') {
    if (r.trepied !== 'impératif') return {name: 'Stabilité', to: 'Trépied et retardateur 2 s', k: 'trepied', val: 'impératif'};
    return {name: 'Stabilité', to: "Retardateur 2 s, sans toucher l'appareil"};
  }
  if (what === 'sujet') {
    if (r.vitesse !== 'auto') { const v = faster(r.vitesse); return v ? set('Vitesse', 'vitesse', v) : {stop: "Tu es déjà à la vitesse la plus rapide."}; }
    if (r.iso === 'auto') return {name: 'Molette du dessus', to: 'Tv, puis 1/250', multi: {mode: 'Tv', vitesse: '1/250', ouverture: 'auto'}};
    return +r.iso < 6400 ? {...set('ISO', 'iso', String(r.iso * 2))} : {stop: "Il n'y a pas assez de lumière pour figer ce sujet."};
  }
  return {name: 'Netteté', to: focus(r)};
}
function applyFix(c) {
  const r = {...now().a.r};
  if (c.multi) Object.assign(r, c.multi); else if (c.k) r[c.k] = c.val || c.to;
  // On revient à la photo test, avec le nouveau réglage aussi dans la fiche de résultat.
  while (now().v !== 'test') pile.pop();
  pile = pile.map(e => e.a.r ? {...e, a: {...e.a, r}} : e);
  draw();
}

/* ---------- Écrans ---------- */
const focus = r => r.mise_au_point.replace(/^MF, /, 'manuelle (MF), ').replace(/^AF, /, 'automatique (AF), ').replace(/^AF$/, 'automatique (AF)').replace(/^AF continu/, 'automatique, continue');
const top_ = t => `<div class="top"><button data-do="back" aria-label="Retour">${icon('ArrowLeft')}</button><span>${t}</span><button data-do="home" aria-label="Accueil">${icon('Home')}</button></div>`;
const btn = (ic, l, s, act, cls = '') => `<button class="${cls}" data-do="${act}">${icon(ic)}<span><b>${l}</b>${s ? `<small>${s}</small>` : ''}</span></button>`;
const h1 = t => `<h1 tabindex="-1">${t}</h1>`;

function details(r) {
  const d = [['Netteté', focus(r)]];
  if (r.id === 'vil_feux') d.push(['Déclenchement', 'dès que la fusée monte']);
  else if (r.trepied === 'impératif') d.push(['Déclenchement', 'retardateur 2 s']);
  if (r.devant) d.push(['Pose', 'à 5 m ou plus, immobile'], ['Lampe', 'éclaire la personne très brièvement']);
  if (/^por_|^cj_portrait/.test(r.id)) d.push(['Distance', 'environ 1,50 m du visage'], ['Décor', 'le plus loin possible']);
  if (/^duo_|^cj_duo/.test(r.id)) d.push(['Distance', "environ 6 m de l'appareil"], ['Si tu poses aussi', 'retardateur 10 s']);
  if (r.conseil) d.push(['Conseil', r.conseil.charAt(0).toLowerCase() + r.conseil.slice(1)]);
  return d;
}
function steps(r) {
  const s = [], main = 'Molette près du déclencheur';
  s.push(['Zoom', r.zoom === 'libre' ? 'comme tu veux' : r.zoom.includes('à') ? 'entre ' + r.zoom.replace('à', 'et') : 'sur ' + r.zoom, 'zoom']);
  s.push(['Molette du dessus', 'sur ' + r.mode, 'mode']);
  if (r.mode === 'M' || r.mode === 'Tv') s.push([main, "jusqu'à " + canon(r.vitesse), 'main']);
  if (r.mode === 'Av') s.push([main, "jusqu'à " + r.ouverture, 'main']);
  if (r.mode === 'M') s.push(['Touche Av +/- maintenue', "tourne jusqu'à " + r.ouverture, 'av']);
  else s.push(['Touche Av +/- maintenue', 'tourne : luminosité sur ' + r.correction, 'av']);
  s.push(['Touche ISO', r.iso, 'iso']);
  s.push(["Bouton de l'objectif", /^MF/.test(r.mise_au_point) ? 'sur MF' : 'sur AF', 'afmf']);
  if (/AI Servo/.test(r.mise_au_point)) s.push(['Touche AF', 'AI Servo', 'af']);
  if (r.id === 'per_nuit') s.push(['Flash intégré', 'levé', 'flash']);
  if (r.trepied === 'impératif' && r.id !== 'vil_feux') s.push(['Retardateur', '2 secondes', 'timer']);
  return s;
}
const V = {
  accueil: () => `${h1('Que veux-tu faire ?')}
    ${btn('ListCheck', 'Décrire ma photo', 'Marche sans réseau', 'go:sujet', 'big main')}
    ${btn('Camera', 'Prendre une photo', 'Mesure la lumière', 'go:photo', 'big')}
    <h2>Tes photos préférées</h2>
    ${btn('Sparkles', 'Aurore boréale', '', 'aurore')}
    ${btn('UserCircle', 'Portrait serré', '', 'portrait')}
    ${btn('Mountain', 'Vous deux dans le paysage', '', 'duo')}
    ${btn('Bulb', 'Progresser en photo', '', 'go:progres')}
    <div id="etat" class="push"></div>`,
  photo: () => `${top_('Deux gestes')}${h1('Photographie la scène')}
    <ol><li><i>1</i><div><b>Ouvre l'appareil photo</b>Celui de ton iPhone. Prends la scène.</div></li>
    <li><i>2</i><div><b>Reviens ici</b>Touche le bouton, choisis ta photo.</div></li></ol>
    ${btn('Photo', 'Choisir ma photo', '', 'pick', 'big main')}
    <p class="note">Ta photo reste dans ton téléphone.</p>`,
  mesure: a => a.ev != null ? `${top_('Ta photo')}${h1("J'ai mesuré la lumière")}
    <div class="mes">Lumière mesurée : ${lightName(a.ev)}</div>
    <p class="note">Ton iPhone a utilisé ISO ${Math.round(a.x.iso)}, ${a.x.t < 1 ? '1/' + Math.round(1 / a.x.t) : Math.round(a.x.t)} s et f/${a.x.f.toFixed(1)}.</p>
    ${btn('ListCheck', 'Décrire le reste', 'Quelques questions', 'go:sujet', 'big main')}`
    : `${top_('Ta photo')}${h1(a.x ? 'Il fait trop sombre pour mesurer' : 'Pas de mesure dans cette photo')}
    <p>${a.x ? "La nuit, la mesure de l'iPhone n'est pas fiable. Les questions feront mieux." : "Elle ne contient pas les informations de lumière. Choisis une photo prise avec l'appareil photo de l'iPhone, ou réponds aux questions."}</p>
    ${btn('ListCheck', 'Répondre aux questions', '', 'go:sujet', 'big main')}
    ${btn('Photo', 'Choisir une autre photo', '', 'pick', 'big')}`,
  resultat: ({r, ev}) => {
    const c = [['Mode', r.mode], ['Ouverture', r.ouverture], ['Vitesse', r.vitesse], ['ISO', r.iso], ['Zoom', r.zoom], ['Luminosité', r.correction === '-' ? 'sans objet' : r.correction]];
    return `${top_('Tes réglages')}<h1 class="scene" tabindex="-1">${r.scene}</h1>
    <div class="tri ${r.trepied === 'impératif' ? 'imp' : ''}">Trépied ${r.trepied}</div>
    <div class="cells">${c.map(([k, v]) => `<div><span>${k}</span><strong class="${v.length > 8 ? 's' : v.length > 5 ? 'm' : ''}">${v}</strong></div>`).join('')}</div>
    <div class="tips">${details(r).map(([k, v]) => `<p><b>${k} :</b> ${v}</p>`).join('')}
    ${r.mesure ? `<p><b>Lumière mesurée :</b> ${lightName(ev)}, ${r.mesure}</p>` : ''}</div>
    <div class="push opts">${btn('Adjustments', 'Où régler ?', '', 'go:aide')}${btn('Bulb', 'Comprendre et progresser', '', 'go:comprendre')}${btn('Check', "J'ai fait une photo test", '', 'go:test', 'main')}</div>`;
  },
  aide: ({r}) => `${top_('Où régler ?')}<ol>${steps(r).map(([a, b], i) => `<li><i>${i + 1}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol>
    ${r.vitesse !== 'auto' ? `<p class="note">Sur le Canon, 10" veut dire 10 secondes, alors que 10 tout court veut dire 1/10.</p>` : ''}
    ${schema(steps(r))}`,
  comprendre: ({r}) => `${top_('Comprendre et progresser')}<h1 class="scene" tabindex="-1">${r.scene}</h1>
    <h2>Si tu changes un réglage</h2><div class="eff">${effects(r).map(([a, b]) => `<p><b>${a}</b>${b}</p>`).join('')}</div>
    <h2>Astuces pour cette photo</h2><ol>${tips(r).map(([i, a, b]) => `<li>${icon(i)}<div><b>${a}</b><small>${b}</small></div></li>`).join('')}</ol>`,
  test: () => `${top_('Photo test')}${h1('Comment est-elle ?')}<div class="opts few">
    ${btn('BrightnessDown', 'Trop sombre', '', 'fix:sombre')}${btn('BrightnessUp', 'Trop claire', '', 'fix:claire')}
    ${btn('Blur', 'Floue', '', 'go:floue')}${btn('Check', "C'est bon", '', 'home', 'main')}</div>`,
  floue: () => `${top_('Photo floue')}${h1("Qu'est-ce qui est flou ?")}<div class="opts few">
    ${btn('Blur', 'Toute la photo', "L'appareil a bougé", 'fix:bouge')}
    ${btn('Run', 'Le sujet, il bougeait', 'Il faut une vitesse plus rapide', 'fix:sujet')}
    ${btn('Focus2', 'Le sujet, il ne bougeait pas', 'La netteté est mal placée', 'fix:nettete')}</div>`,
  corrige: ({r, what}) => { const c = fix(r, what);
    return `${top_({sombre: 'Trop sombre', claire: 'Trop claire'}[what] || 'Photo floue')}` + (c.stop
      ? `${h1('On est à la limite')}<p>${c.stop}</p>${btn('ArrowLeft', 'Retour', '', 'back', 'big')}`
      : `${h1('Change une seule chose')}<div class="chg"><span>${c.name}</span><strong class="${c.from ? '' : 't'}">${c.from ? `${c.from} &gt; ${c.to}` : c.to}</strong></div>
      <p class="center">${reason(r, what, c)}</p><p class="center note">Garde tout le reste, puis refais une photo.</p>${btn('Check', "C'est refait", '', 'apply', 'big main')}`); }
};
V.progres = () => `${top_('Lisible sans réseau')}${h1('Que veux-tu comprendre ?')}<div class="opts">${P.menu.map(([i, l, d, k]) => btn(i, l, d, 'go:' + k)).join('')}</div>`;
const img = n => (self.IMG && IMG[n]) || `img/${n}.jpg`;
function lesson(k) {
  const p = P[k];
  return `${top_(p.t)}${h1(p.h)}`
    + (p.caps ? `<div class="ims">${p.caps.map((c, i) => `<figure><img src="${img(k + i)}" alt="Dessin, effet exagéré : ${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div>` : '')
    + (p.c || []).map(([a, b]) => `<div class="card"><b>${a}</b>${b}</div>`).join('')
    + (p.e ? `<div class="card try"><b>Essaie</b>${p.e}</div>` : '')
    + (p.s ? `<ol>${p.s.map(([a, b], i) => `<li><i>${i + 1}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol>` : '')
    + (p.p || []).map(([n, a, b, ok]) => `<div class="card pic"><img src="${img(n)}" alt=""><div><b class="${ok ? '' : 'no'}">${a}</b>${b}</div></div>`).join('')
    + (p.a ? `<ol>${p.a.map(([i, a, b]) => `<li>${icon(i)}<div><b>${a}</b><small>${b}</small></div></li>`).join('')}</ol>` : '')
    + `<p class="keep"><b>À retenir</b>${p.n}</p>`
    + (p.next ? btn('ArrowRight', p.suite, '', 'go:' + p.next, 'main') : '');
}
for (const k in P) if (k !== 'menu') V[k] = () => lesson(k);
function question(k) {
  const q = Q[k], n = q.opts.length;
  return `${top_(q.etape)}${h1(q.q)}<div class="${n === 8 ? 'grid' : 'opts' + (n < 5 ? ' few' : '')}">${q.opts.map((o, i) => btn(o.i, o.l, o.s, `rep:${k}:${i}`)).join('')}</div>`;
}
function draw() {
  const {v, a} = now();
  app.innerHTML = V[v] ? V[v](a) : question(v);
  scrollTo(0, 0); save();
  const h = app.querySelector('h1'); if (h) h.focus({preventScroll: true});
  if (v === 'accueil') offlineState();
}
app.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  const [d, x, y] = b.dataset.do.split(':');
  ({
    back, home,
    go: () => show(x), rep: () => answer(x, +y),
    aurore: () => show('aurore'), portrait: () => show('per_lum', {cadre: 'portrait'}), duo: () => show('per_lum', {cadre: 'duo'}),
    pick: () => $('photo').click(),
    fix: () => show('corrige', {what: x}),
    apply: () => applyFix(fix(now().a.r, now().a.what))
  })[d]();
});

/* ---------- Hors réseau ---------- */
const essai = !!self.APERCU;
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
let ready = false;
async function offlineState() {
  const e = $('etat'); if (!e) return;
  if (essai) { e.innerHTML = `<div class="state">${icon('WifiOff')}Version d'essai : elle a besoin du réseau</div>`; return; }
  if (!ready && 'caches' in self) try { ready = !!(navigator.serviceWorker && (await navigator.serviceWorker.getRegistration())?.active && await caches.match('app.js')); } catch {}
  if (!e.isConnected) return;
  const install = !standalone && /iPhone|iPad/.test(navigator.userAgent)
    ? `<div class="install"><b>Pour l'installer :</b> touche Partager, puis « Sur l'écran d'accueil ».</div>` : '';
  e.innerHTML = install || (ready ? `<div class="state ok">${icon('Check')}Prête sans réseau</div>`
    : `<div class="state">${icon('WifiOff')}Pas encore enregistrée : garde l'app ouverte avec du réseau</div>`);
}
if (!essai && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(offlineState).catch(offlineState);
  navigator.serviceWorker.addEventListener('controllerchange', offlineState);
  navigator.storage?.persist?.().catch(() => {});
}

/* Reprend où on en était si l'iPhone a fermé l'app depuis moins d'une heure */
try { const s = JSON.parse(localStorage.guide); if (Date.now() - s.t < 36e5 && s.pile.length && s.pile.every(e => V[e.v] || Q[e.v])) pile = s.pile; } catch {}
draw();
