// Page « Comprendre et progresser » : l'effet de chaque réglage et des astuces, selon la photo en cours.
const is = (r, re) => re.test(r.id);
const SKY = /^(aur_|etoiles)/, SMOOTH = /^eau_(soleil|ombre|crep)/, FREEZE = /^(mvt_(marche|course|rapide)|eau_figee|det_bouge|per_interieur)/;
const CLOSE = /^(por_|cj_portrait)/, DUO = /^(duo_|cj_duo)/;

function effects(r) {
  const e = [], M = r.mode === 'M', iso = r.iso === 'auto' ? null : +r.iso;
  // ISO
  if (!iso) e.push(['ISO auto', "l'appareil le monte s'il fait sombre : plus de lumière, mais plus de grain"]);
  else if (iso >= 6400) e.push(['ISO ' + iso, "déjà au maximum : n'y touche plus, le grain se voit"]);
  else if (M) e.push(['ISO ' + iso, 'plus haut : photo plus claire, mais plus de grain']);
  else if (is(r, SMOOTH)) e.push(['ISO ' + iso, "garde-le bas : plus haut, l'eau serait moins lisse"]);
  else if (r.mode === 'Tv') e.push(['ISO ' + iso, 'garde-le bas : image propre, sans grain']);
  else if (is(r, /^(pay_|vil_bat|det_fixe)/)) e.push(['ISO ' + iso, r.trepied === 'inutile' ? "garde-le bas : il y a assez de lumière, l'image reste propre" : "garde-le bas si l'appareil est sur trépied : image propre, sans grain"]);
  else e.push(['ISO ' + iso, 'plus haut : vitesse plus rapide, donc moins de flou, mais plus de grain']);
  // Vitesse
  const v = r.vitesse, name = (/ s$/.test(v) ? 'Pose ' : 'Vitesse ') + v;
  if (v === 'auto') {
    if (r.mode === 'Av') e.push(['Vitesse auto', r.trepied === 'impératif' ? "elle sera lente : c'est pour ça qu'il faut le trépied"
      : r.zoom === '55' ? "regarde-la : sous 1/125, monte l'ISO ou prends le trépied" : 'regarde-la : sous 1/60, prends le trépied']);
  } else if (is(r, /^aur_/)) e.push([name, sec(v) >= 15 ? "n'allonge pas : les étoiles deviendraient des traits" : "plus longue : plus de lumière, mais l'aurore devient floue"]);
  else if (r.id === 'etoiles') e.push([name, sec(v) >= 15 ? "n'allonge pas : les étoiles deviendraient des traits" : 'plus longue : plus de lumière. Reste à 15 s au plus']);
  else if (is(r, /^lune/)) e.push([name, 'plus lente : photo plus claire, mais la lune perd ses détails']);
  else if (r.id === 'vil_auto') e.push([name, 'plus courte : traînées moins longues et photo plus sombre']);
  else if (r.id === 'vil_feux') e.push([name, 'plus longue : plus de fusées sur la photo, mais plus de lumière aussi']);
  else if (is(r, SMOOTH)) e.push([name, 'plus longue : eau plus lisse, mais photo parfois trop claire']);
  else if (r.id === 'mvt_file') e.push([name, 'plus lente : fond plus filé, mais sujet plus dur à garder net']);
  else e.push([name, 'plus rapide : mouvement mieux figé, mais plus de grain']);
  // Ouverture
  const o = r.ouverture;
  if (o === 'f/3.5') e.push([o, "déjà au maximum, n'y touche pas"]);
  else if (o === 'f/5.6' && r.zoom === '55') e.push([o, "déjà au maximum à ce zoom : c'est le fond le plus flou possible"]);
  else if (r.id === 'pay_etoile') e.push([o, 'chiffre plus petit : rayons du soleil moins marqués']);
  else if (is(r, SMOOTH) && o !== 'auto') e.push([o, 'chiffre plus petit : pose plus courte, donc eau moins lisse']);
  else if (M && o !== 'auto') e.push([o, 'chiffre plus petit : photo plus claire']);
  else if (o !== 'auto') e.push([o, 'chiffre plus grand : plus de choses nettes, mais vitesse plus lente']);
  // Luminosité
  if (!M) e.push(['Luminosité ' + r.correction, / neige partout/.test(r.scene) && third(r.correction) > 0 ? 'sans elle, la neige serait grise'
    : is(r, /silhouette/) ? 'vers le 0 : le sujet ne serait plus noir'
    : is(r, /^cj_/) ? 'vers le 0 : visage plus sombre, mais ciel moins blanc'
    : 'vers le + : plus clair. Vers le - : plus sombre']);
  // Zoom
  if (is(r, SKY)) e.push(['Zoom 18', "n'y touche pas : en zoomant, l'objectif laisse entrer moins de lumière"]);
  else if (is(r, CLOSE)) e.push(['Zoom 55', 'plus petit : fond plus net, et visage déformé si tu es près']);
  else if (is(r, DUO)) e.push(['Zoom ' + r.zoom, 'plus grand : montagne plus présente, mais décor moins large']);
  return e;
}

const TIPS = [
  [/^aur_|^etoiles/, r => [['ZoomIn', 'Contrôle sur une étoile', 'Agrandie : un point, pas un rond'], ['BrightnessDown', "Baisse l'écran du Canon", 'Trop lumineux, il te trompe la nuit'],
    r.devant ? ['Bolt', 'Batterie au chaud', 'Dans une poche, contre toi'] : ['Mountain', 'Ajoute un premier plan', 'Arbre, cabane ou personne']]],
  [CLOSE, () => [['ArrowRight', 'Éloigne-le du fond', 'Plus le décor est loin, plus il est flou'], ['Focus2', "Vise l'œil le plus proche", "C'est lui que l'on regarde"], ['User', 'Mets-toi à sa hauteur', 'Appareil au niveau des yeux']]],
  [DUO, () => [['Photo', "Cadre d'abord sans vous", 'Puis choisis où vous placer'], ['Users', 'Sur le côté, pas au centre', 'À un tiers de la largeur'], ['Sparkles', 'Une couleur vive', 'Une veste rouge ressort sur la neige']]],
  [/silhouette/, () => [['Sil', 'Choisis une forme simple', 'On doit la reconnaître en noir'], ['Sun', 'Place-la devant le ciel', 'Pas devant un relief sombre'], ['Walk', "Baisse-toi un peu", 'Elle se détache mieux sur le ciel']]],
  [/^pay_/, () => [['Mountain', 'Ajoute un premier plan', 'Rocher, arbre ou personne'], ['Photo', "Place l'horizon au tiers", 'Beau ciel : en bas. Beau sol : en haut'], ['ZoomIn', 'Vérifie tout de suite', 'Agrandis la photo : est-elle nette ?']]],
  [SMOOTH, () => [['Mountain', 'Ajoute des rochers', 'Ils donnent forme et direction'], ['Droplet', "Essuie l'objectif", 'Les gouttes laissent des taches']]],
  [/^eau_figee/, () => [['Bolt', 'Prends en rafale', 'Garde ensuite la plus belle goutte'], ['Droplet', "Essuie l'objectif", 'Les gouttes laissent des taches']]],
  [/^mvt_file/, () => [['Run', 'Suis-le avant de déclencher', 'Pivote avec tout le corps, souple'], ['Wind', 'Continue après le déclic', "Ne t'arrête pas net"], ['Refresh', 'Essaie une dizaine de fois', "C'est normal d'en rater"]]],
  [/^mvt_/, () => [['Focus2', 'Suis-le dans le viseur', "Appuie à moitié avant l'action"], ['ArrowRight', 'Laisse de la place devant lui', 'Il doit avoir où aller'], ['Bolt', 'Prends en rafale', 'Garde ensuite la meilleure']]],
  [/^lune/, () => [['Mountain', 'Montre aussi le paysage', 'La lune seule reste un petit point'], ['ZoomIn', 'Vérifie ses détails', 'Trop claire, elle devient un rond blanc']]],
  [/^vil_bat/, () => [['Clock', 'Viens avant la nuit noire', 'Ciel trop noir : trop de contraste'], ['Droplet', 'Cherche les flaques', 'Les lumières se reflètent dedans']]],
  [/^vil_auto/, () => [['Car', 'Cherche une route sinueuse', "Si possible, vue d'en haut"], ['Walk', 'Reste hors de la chaussée', 'La sécurité avant la photo']]],
  [/^vil_feux/, () => [['Clock', 'Arrive tôt', 'Règle la netteté avant le début'], ['Photo', 'Cadre large', 'Montre aussi la ville ou le public'], ['Wind', 'Garde le vent dans le dos', "La fumée s'éloigne de toi"]]],
  [/^det_/, () => [['Focus2', 'Reste à 25 cm au moins', "Plus près, l'objectif ne fait plus net"], ['Sun', 'Cherche une lumière de côté', 'Elle montre la matière']]],
  [/^per_interieur/, () => [['Home', "Rapproche-le d'une fenêtre", 'Plus il est près, plus la lumière est douce'], ['Focus2', "Vise l'œil le plus proche", "C'est lui que l'on regarde"]]],
  [/^per_nuit/, () => [['User', 'Immobile après le flash aussi', 'La photo continue un instant'], ['BuildingSkyscraper', 'Place des lumières derrière', 'Vitrines, guirlandes, rue']]],
  [/./, () => [['Check', "Soutiens sous l'objectif", 'Main gauche, coudes au corps'], ['ZoomIn', 'Vérifie tout de suite', 'Agrandis la photo : est-elle nette ?']]]
];
const tips = r => TIPS.find(([re]) => re.test(r.id))[1](r);

/* La phrase qui explique la correction après la photo test */
function reason(r, what, c) {
  if (what === 'bouge') return "L'appareil ne bougera plus pendant la photo.";
  if (what === 'nettete') return /^MF/.test(r.mise_au_point) ? "Agrandis une étoile ou une lumière à l'écran, puis tourne la bague jusqu'au plus petit point." : 'Seul ce qui est à la même distance que le point visé sera net.';
  if (what === 'sujet') return c.k === 'iso' ? "L'appareil ira deux fois plus vite : sujet plus net, avec un peu plus de grain."
    : r.mode === 'M' ? 'Le sujet sera plus net, mais la photo un peu plus sombre.'
    : r.iso === 'auto' ? 'Le sujet sera mieux figé, avec un peu plus de grain.' : 'Le sujet sera plus net.';
  const dark = what === 'sombre';
  if (c.k === 'iso') return dark ? "L'image sera plus claire, avec un peu plus de grain." : "L'image sera plus sombre, avec moins de grain.";
  if (c.k === 'vitesse') return dark ? "L'image sera plus claire, mais ce qui bouge sera plus flou." : "L'image sera plus sombre, et ce qui bouge sera plus net.";
  return dark ? "L'appareil éclaircira toute la photo." : "L'appareil assombrira toute la photo.";
}
