// Dessin original du Canon EOS 2000D, vu du dessus et de dos, avec les numéros des étapes « Où régler ? ».
// x, y : centre de la commande. lx, ly : numéro. n : nom affiché. d : dessin de la commande.
const COMMANDES = {
  zoom:   {v: 'dessus', x: 103, y: 80, lx: 68, ly: 80, n: 'Zoom', d: '<rect x="103" y="53" width="120" height="54" rx="4"/>'},
  afmf:   {v: 'dessus', x: 104, y: 136, lx: 68, ly: 130, n: 'AF/MF', d: '<rect x="104" y="126" width="9" height="20" rx="3"/>'},
  flash:  {v: 'dessus', x: 288, y: 197, lx: 326, ly: 197, n: 'Flash', d: '<circle cx="280" cy="197" r="8"/>'},
  main:   {v: 'dessus', x: 290, y: 171, lx: 326, ly: 150, n: 'Molette', d: '<rect x="261" y="168" width="29" height="11" rx="3"/>'},
  mode:   {v: 'dessus', x: 264, y: 240, lx: 326, ly: 262, n: 'Modes', d: '<circle cx="247" cy="223" r="24"/>'},
  av:     {v: 'dos', x: 252, y: 83, lx: 322, ly: 85, n: 'Av +/-', d: '<circle cx="243" cy="82" r="9"/>'},
  iso:    {v: 'dos', x: 268, y: 143, lx: 322, ly: 127, n: 'ISO', d: '<path d="M250 153a18 18 0 0 1 24 0l7-9a30 30 0 0 0-38 0z"/>'},
  af:     {v: 'dos', x: 291, y: 166, lx: 322, ly: 166, n: 'AF', d: '<path d="M275 154a18 18 0 0 1 0 24l9 7a30 30 0 0 0 0-38z"/>'},
  timer:  {v: 'dos', x: 236, y: 180, lx: 204, ly: 262, n: 'Retardateur', d: '<path d="M249 154a18 18 0 0 0 0 24l-9 7a30 30 0 0 1 0-38z"/>'}
};
const FOND = {
  dessus: `<path class="c" d="M112 16h102q6 0 6 6v18l3 6v120H103V46l3-6V22q0-6 6-6z"/><path class="l" d="M106 40h114M103 53h120M103 107h120"/>
    <path class="c" d="M66 214q0-14 12-20l28-16q8-5 10-14l5-40q1-11 12-11h62q11 0 12 11l5 34q2 15 14 15 14 0 19-15 6-18 24-18h12q17 0 20 18l7 40v58q0 16-16 16H82q-16 0-16-16z"/>
    <path class="l" d="M136 164h54v44h-54z"/><rect class="b" x="140" y="208" width="42" height="40" rx="3"/>
    <circle class="b" cx="268" cy="152" r="9"/><rect class="b" x="273" y="222" width="8" height="18" rx="4"/>`,
  dos: `<path class="c" d="M20 66q0-14 14-14h58l12-28q3-6 10-6h72q7 0 10 6l12 28h80q14 0 14 14v152q0 14-14 14H34q-14 0-14-14z"/>
    <rect class="b" x="116" y="28" width="68" height="24" rx="6"/><rect class="b" x="36" y="68" width="186" height="136" rx="6"/>
    <circle class="b" cx="222" cy="58" r="6"/><circle class="b" cx="268" cy="62" r="6"/><circle class="b" cx="290" cy="62" r="6"/>
    <circle class="b" cx="243" cy="112" r="7"/><circle class="b" cx="281" cy="112" r="7"/>
    <circle class="b" cx="262" cy="166" r="11"/><path class="b" d="M250 179a18 18 0 0 0 24 0l7 9a30 30 0 0 1-38 0z"/>
    <circle class="b" cx="243" cy="215" r="7"/><circle class="b" cx="281" cy="215" r="7"/>`
};
function schema(etapes) {
  const vue = (v, titre, h) => {
    const ici = etapes.map(([, , id], i) => ({...COMMANDES[id], id, i: i + 1})).filter(c => c.v === v);
    if (!ici.length) return '';
    const autres = Object.entries(COMMANDES).filter(([id, c]) => c.v === v && !ici.some(e => e.id === id));
    return `<h2>${titre}</h2><svg class="sch" viewBox="0 0 400 ${h}" role="img" aria-label="${titre} : ${ici.map(c => c.i + ', ' + c.n).join(' ; ')}">
      ${FOND[v]}${autres.map(([, c]) => `<g class="b">${c.d}</g>`).join('')}${ici.map(c => `<g class="on">${c.d}</g>`).join('')}
      ${ici.map(c => {
        const L = Math.hypot(c.x - c.lx, c.y - c.ly), ux = (c.x - c.lx) / L, uy = (c.y - c.ly) / L;
        const bx = c.x - ux * 8, by = c.y - uy * 8, gauche = c.lx < 100, haut = c.id === 'flash';
        return `<path class="fl" d="M${c.lx + ux * 12} ${c.ly + uy * 12}L${bx} ${by}"/><path class="pt" d="M${c.x} ${c.y}L${bx - uy * 5} ${by + ux * 5}L${bx + uy * 5} ${by - ux * 5}z"/>
        <circle class="no" cx="${c.lx}" cy="${c.ly}" r="12"/><text class="nn" x="${c.lx}" y="${c.ly + 5}">${c.i}</text>
        <text class="nm" x="${gauche ? c.lx - 16 : c.lx + 16}" y="${c.ly + 5}" text-anchor="${gauche ? 'end' : 'start'}">${c.n}</text>`; }).join('')}</svg>`;
  };
  return vue('dessus', "Vue du dessus, l'objectif vers l'avant", 292) + vue('dos', 'Vue de dos', 282);
}
