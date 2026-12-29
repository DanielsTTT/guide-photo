// Dessin original du Canon EOS 2000D, vu du dessus et de dos, avec les numéros des étapes « Où régler ? ».
// x, y : centre de la commande. lx, ly : numéro. n : nom affiché. d : dessin de la commande.
const COMMANDES = {
  zoom:   {v: 'dessus', x: 103, y: 80, lx: 68, ly: 80, n: 'Zoom', d: '<rect x="103" y="53" width="120" height="54" rx="4"/>'},
  afmf:   {v: 'dessus', x: 104, y: 136, lx: 68, ly: 130, n: 'AF/MF', d: '<rect x="104" y="126" width="9" height="20" rx="3"/>'},
  flash:  {v: 'dessus', x: 288, y: 197, lx: 326, ly: 197, n: 'Flash', d: '<circle cx="280" cy="197" r="8"/>'},
  main:   {v: 'dessus', x: 290, y: 171, lx: 326, ly: 150, n: 'Molette', d: '<rect x="261" y="168" width="29" height="11" rx="3"/>'},
  mode:   {v: 'dessus', x: 264, y: 240, lx: 326, ly: 262, n: 'Modes', d: '<circle cx="247" cy="223" r="24"/>'},
  av:     {v: 'dos', x: 228, y: 102, lx: 322, ly: 92, n: 'Av +/-', d: '<circle cx="218" cy="103" r="9"/>'},
  iso:    {v: 'dos', x: 251, y: 142, lx: 322, ly: 129, n: 'ISO', d: '<path d="M229 152a18 18 0 0 1 24 0l7-9a30 30 0 0 0-38 0z"/>'},
  af:     {v: 'dos', x: 270, y: 165, lx: 322, ly: 166, n: 'AF', d: '<path d="M254 153a18 18 0 0 1 0 24l9 7a30 30 0 0 0 0-38z"/>'},
  timer:  {v: 'dos', x: 213, y: 178, lx: 184, ly: 262, n: 'Retardateur', d: '<path d="M228 153a18 18 0 0 0 0 24l-9 7a30 30 0 0 1 0-38z"/>'}
};
const FOND = {
  dessus: `<path class="c" d="M112 16h102q6 0 6 6v18l3 6v120H103V46l3-6V22q0-6 6-6z"/><path class="l" d="M106 40h114M103 53h120M103 107h120"/>
    <path class="c" d="M66 214q0-14 12-20l28-16q8-5 10-14l5-40q1-11 12-11h62q11 0 12 11l5 34q2 15 14 15 14 0 19-15 6-18 24-18h12q17 0 20 18l7 40v58q0 16-16 16H82q-16 0-16-16z"/>
    <path class="l" d="M136 164h54v44h-54z"/><rect class="b" x="140" y="208" width="42" height="40" rx="3"/>
    <circle class="b" cx="268" cy="152" r="9"/><rect class="b" x="273" y="222" width="8" height="18" rx="4"/>`,
  dos: `<rect class="c" x="207" y="26" width="50" height="22" rx="4"/><path class="g" d="M215 30v12M223 30v12M231 30v12M239 30v12M247 30v12"/>
    <path class="c" d="M20 74q0-14 14-16l48-8 16-32q4-8 12-8h56q8 0 12 8l16 26 96 8q16 2 18 18v138q0 14-14 14H34q-14 0-14-14z"/>
    <rect class="b" x="92" y="26" width="92" height="54" rx="9"/><rect class="b" x="110" y="36" width="56" height="32" rx="5"/>
    <rect class="b" x="39" y="92" width="163" height="122" rx="6"/><path class="l" d="M226 66q28-8 30 14 2 22 26 34 12 10 4 20"/>
    <circle class="b" cx="205" cy="68" r="6"/><circle class="b" cx="274" cy="67" r="6"/><circle class="b" cx="295" cy="69" r="6"/>
    <circle class="b" cx="218" cy="130" r="7"/><circle class="b" cx="247" cy="124" r="7"/>
    <circle class="b" cx="241" cy="165" r="11"/><path class="b" d="M229 178a18 18 0 0 0 24 0l7 9a30 30 0 0 1-38 0z"/>
    <circle class="b" cx="218" cy="203" r="7"/><circle class="b" cx="247" cy="205" r="7"/>`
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
