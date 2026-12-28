// Fichier généré par src/build.py. Icônes : Tabler Icons, licence MIT.
const Q={
 "sujet": {
  "q": "Que veux-tu photographier ?",
  "etape": "Question 1",
  "opts": [
   {
    "i": "Mountain",
    "l": "Paysage",
    "s": "",
    "t": "pay_lum"
   },
   {
    "i": "Users",
    "l": "Personnes",
    "s": "",
    "t": "per_cadre"
   },
   {
    "i": "MoonStars",
    "l": "Ciel de nuit",
    "s": "",
    "t": "ciel"
   },
   {
    "i": "Droplet",
    "l": "Eau",
    "s": "",
    "t": "eau"
   },
   {
    "i": "Run",
    "l": "Sujet qui bouge",
    "s": "",
    "t": "mvt"
   },
   {
    "i": "BuildingSkyscraper",
    "l": "Lumières de ville",
    "s": "",
    "t": "ville"
   },
   {
    "i": "Flower",
    "l": "Petit détail",
    "s": "",
    "t": "detail"
   },
   {
    "i": "HelpCircle",
    "l": "Je ne sais pas",
    "s": "",
    "t": "T:passe"
   }
  ]
 },
 "per_cadre": {
  "q": "Quel cadrage veux-tu ?",
  "etape": "Personnes · Question 2",
  "opts": [
   {
    "i": "UserCircle",
    "l": "Portrait serré",
    "s": "Visage et épaules, fond flou",
    "t": "per_lum"
   },
   {
    "i": "Users",
    "l": "En entier dans le paysage",
    "s": "Vous deux et le décor, tout net",
    "t": "per_lum"
   }
  ]
 },
 "per_lum": {
  "q": "Où est la lumière ?",
  "etape": "Personnes · Question 3",
  "opts": [
   {
    "i": "Sun",
    "l": "Soleil sur les visages",
    "s": "Le soleil est dans ton dos",
    "t": "neige"
   },
   {
    "i": "SunLow",
    "l": "Soleil derrière eux",
    "s": "Tu es face au soleil",
    "t": "contre"
   },
   {
    "i": "Cloud",
    "l": "Nuages ou ombre",
    "s": "",
    "t": "neige"
   },
   {
    "i": "Clock",
    "l": "Heure bleue",
    "s": "Juste avant la nuit",
    "t": "T:duo_bleue"
   },
   {
    "i": "Home",
    "l": "Intérieur",
    "s": "",
    "t": "T:per_interieur"
   },
   {
    "i": "MoonStars",
    "l": "Nuit, en ville",
    "s": "",
    "t": "T:per_nuit"
   }
  ]
 },
 "contre": {
  "q": "Quel effet à contre-jour ?",
  "etape": "Personnes · Question 4",
  "opts": [
   {
    "i": "User",
    "l": "Voir les visages",
    "s": "Le ciel sera très clair",
    "t": "T:cj_portrait"
   },
   {
    "i": "Sil",
    "l": "Silhouette noire",
    "s": "Le ciel garde ses couleurs",
    "t": "T:cj_silhouette"
   }
  ]
 },
 "neige": {
  "q": "Y a-t-il beaucoup de neige ?",
  "etape": "Dernière question, de jour",
  "opts": [
   {
    "i": "Snowflake",
    "l": "Oui, presque partout",
    "s": "J'éclaircis la photo : +1",
    "t": "T:jour"
   },
   {
    "i": "X",
    "l": "Non, ou très peu",
    "s": "",
    "t": "T:jour"
   }
  ]
 },
 "pay_lum": {
  "q": "Quelle est la lumière ?",
  "etape": "Paysage · Question 2",
  "opts": [
   {
    "i": "Sun",
    "l": "Plein soleil",
    "s": "",
    "t": "neige"
   },
   {
    "i": "Cloud",
    "l": "Nuages ou ombre",
    "s": "",
    "t": "neige"
   },
   {
    "i": "Sunset2",
    "l": "Lever ou coucher",
    "s": "Le ciel est coloré",
    "t": "soleil"
   },
   {
    "i": "Clock",
    "l": "Heure bleue",
    "s": "Juste avant la nuit",
    "t": "T:pay_bleue"
   },
   {
    "i": "MoonStars",
    "l": "Nuit noire",
    "s": "",
    "t": "T:etoiles"
   }
  ]
 },
 "soleil": {
  "q": "Quel effet veux-tu ?",
  "etape": "Lever ou coucher · Question 3",
  "opts": [
   {
    "i": "Sunset2",
    "l": "Les couleurs du ciel",
    "s": "",
    "t": "T:pay_couleurs"
   },
   {
    "i": "Sil",
    "l": "Une silhouette noire",
    "s": "Arbre, personne, montagne",
    "t": "T:pay_silhouette"
   },
   {
    "i": "Sparkles",
    "l": "Le soleil en étoile",
    "s": "Avec des rayons",
    "t": "T:pay_etoile"
   }
  ]
 },
 "eau": {
  "q": "Quel effet sur l'eau ?",
  "etape": "Eau · Question 2",
  "opts": [
   {
    "i": "Ripple",
    "l": "Eau lisse et soyeuse",
    "s": "Cascade, rivière, vagues",
    "t": "eau_lum"
   },
   {
    "i": "Droplet",
    "l": "Gouttes figées",
    "s": "",
    "t": "T:eau_figee"
   }
  ]
 },
 "eau_lum": {
  "q": "Quelle est la lumière ?",
  "etape": "Eau lisse · Question 3",
  "opts": [
   {
    "i": "Sun",
    "l": "Plein soleil",
    "s": "Effet difficile",
    "t": "T:eau_soleil"
   },
   {
    "i": "Cloud",
    "l": "Nuages ou ombre",
    "s": "",
    "t": "T:eau_ombre"
   },
   {
    "i": "Clock",
    "l": "Début ou fin de journée",
    "s": "Le meilleur moment",
    "t": "T:eau_crep"
   }
  ]
 },
 "mvt": {
  "q": "Quel effet veux-tu ?",
  "etape": "Sujet qui bouge · Question 2",
  "opts": [
   {
    "i": "Bolt",
    "l": "Figer le mouvement",
    "s": "Tout est net",
    "t": "vitesse"
   },
   {
    "i": "Wind",
    "l": "Montrer la vitesse",
    "s": "Sujet net, fond filé",
    "t": "T:mvt_file"
   }
  ]
 },
 "vitesse": {
  "q": "À quelle vitesse va-t-il ?",
  "etape": "Sujet qui bouge · Question 3",
  "opts": [
   {
    "i": "Walk",
    "l": "Il marche",
    "s": "1/250 s",
    "t": "neige"
   },
   {
    "i": "Bike",
    "l": "Il court ou pédale",
    "s": "Enfant, chien, vélo : 1/500 s",
    "t": "neige"
   },
   {
    "i": "Car",
    "l": "Il va très vite",
    "s": "Voiture, ski, oiseau : 1/1000 s",
    "t": "neige"
   }
  ]
 },
 "ciel": {
  "q": "Que vois-tu dans le ciel ?",
  "etape": "Ciel de nuit · Question 2",
  "opts": [
   {
    "i": "Sparkles",
    "l": "Une aurore",
    "s": "",
    "t": "aurore"
   },
   {
    "i": "Star",
    "l": "Des étoiles",
    "s": "",
    "t": "devant"
   },
   {
    "i": "Moon",
    "l": "La lune",
    "s": "",
    "t": "lune"
   }
  ]
 },
 "aurore": {
  "q": "Comment est l'aurore ?",
  "etape": "Aurore · Question 3",
  "opts": [
   {
    "i": "Moon",
    "l": "Faible, presque immobile",
    "s": "Une lueur pâle",
    "t": "devant"
   },
   {
    "i": "Ripple",
    "l": "Visible, elle glisse",
    "s": "Elle change doucement",
    "t": "devant"
   },
   {
    "i": "Bolt",
    "l": "Vive, elle danse",
    "s": "Elle bouge sous tes yeux",
    "t": "devant"
   }
  ]
 },
 "devant": {
  "q": "Quelqu'un pose devant ?",
  "etape": "Ciel de nuit · Dernière question",
  "opts": [
   {
    "i": "Users",
    "l": "Oui",
    "s": "J'ajoute les consignes de pose",
    "t": "R:aurore"
   },
   {
    "i": "X",
    "l": "Non",
    "s": "",
    "t": "R:aurore"
   }
  ]
 },
 "lune": {
  "q": "Quelle est sa forme ?",
  "etape": "Lune · Question 3",
  "opts": [
   {
    "i": "Full",
    "l": "Pleine lune",
    "s": "",
    "t": "T:lune_pleine"
   },
   {
    "i": "Moon",
    "l": "Demi-lune ou croissant",
    "s": "",
    "t": "T:lune_part"
   }
  ]
 },
 "ville": {
  "q": "Que veux-tu montrer ?",
  "etape": "Lumières de ville · Question 2",
  "opts": [
   {
    "i": "BuildingSkyscraper",
    "l": "La ville, les bâtiments",
    "s": "",
    "t": "T:vil_bat"
   },
   {
    "i": "Car",
    "l": "Les traînées de phares",
    "s": "",
    "t": "T:vil_auto"
   },
   {
    "i": "Confetti",
    "l": "Un feu d'artifice",
    "s": "",
    "t": "T:vil_feux"
   }
  ]
 },
 "detail": {
  "q": "Est-ce que ça bouge ?",
  "etape": "Petit détail · Question 2",
  "opts": [
   {
    "i": "Flower",
    "l": "Non, c'est immobile",
    "s": "Objet, plat, givre",
    "t": "T:det_fixe"
   },
   {
    "i": "Wind",
    "l": "Oui, un peu",
    "s": "Fleur au vent, insecte",
    "t": "T:det_bouge"
   }
  ]
 }
};
const R={
 "pay_soleil": {
  "id": "pay_soleil",
  "scene": "Paysage, plein soleil",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF, au tiers bas de l'image",
  "conseil": ""
 },
 "pay_nuages": {
  "id": "pay_nuages",
  "scene": "Paysage, nuages ou ombre",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "conseillé",
  "mise_au_point": "AF, au tiers bas de l'image",
  "conseil": ""
 },
 "pay_couleurs": {
  "id": "pay_couleurs",
  "scene": "Lever ou coucher, couleurs du ciel",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "-2/3",
  "zoom": "libre",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur l'horizon",
  "conseil": ""
 },
 "pay_silhouette": {
  "id": "pay_silhouette",
  "scene": "Lever ou coucher, silhouette",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "-2",
  "zoom": "libre",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur la silhouette",
  "conseil": ""
 },
 "pay_etoile": {
  "id": "pay_etoile",
  "scene": "Soleil en étoile",
  "mode": "Av",
  "ouverture": "f/16",
  "vitesse": "auto",
  "iso": "100",
  "correction": "-2/3",
  "zoom": "18",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur l'horizon",
  "conseil": "Cache une partie du soleil derrière un relief"
 },
 "pay_bleue": {
  "id": "pay_bleue",
  "scene": "Heure bleue, juste avant la nuit",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, sur une zone contrastée",
  "conseil": ""
 },
 "por_soleil": {
  "id": "por_soleil",
  "scene": "Portrait serré, soleil sur le visage",
  "mode": "Av",
  "ouverture": "f/5.6",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "55",
  "trepied": "inutile",
  "mise_au_point": "AF, sur l'œil le plus proche",
  "conseil": ""
 },
 "por_nuages": {
  "id": "por_nuages",
  "scene": "Portrait serré, nuages ou ombre",
  "mode": "Av",
  "ouverture": "f/5.6",
  "vitesse": "auto",
  "iso": "400",
  "correction": "0",
  "zoom": "55",
  "trepied": "inutile",
  "mise_au_point": "AF, sur l'œil le plus proche",
  "conseil": "Vitesse sous 1/125 : passe à ISO 800"
 },
 "duo_soleil": {
  "id": "duo_soleil",
  "scene": "Vous deux dans le paysage, soleil",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "18 à 24",
  "trepied": "inutile",
  "mise_au_point": "AF, sur vous deux",
  "conseil": ""
 },
 "duo_nuages": {
  "id": "duo_nuages",
  "scene": "Vous deux dans le paysage, nuages",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "400",
  "correction": "0",
  "zoom": "18 à 24",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur vous deux",
  "conseil": ""
 },
 "por_bleue": {
  "id": "por_bleue",
  "scene": "Portrait serré, heure bleue",
  "mode": "Av",
  "ouverture": "f/5.6",
  "vitesse": "auto",
  "iso": "1600",
  "correction": "0",
  "zoom": "55",
  "trepied": "impératif",
  "mise_au_point": "AF, sur l'œil le plus proche",
  "conseil": "Rester immobile"
 },
 "duo_bleue": {
  "id": "duo_bleue",
  "scene": "Vous deux dans le paysage, heure bleue",
  "mode": "Av",
  "ouverture": "f/5.6",
  "vitesse": "auto",
  "iso": "800",
  "correction": "0",
  "zoom": "18 à 24",
  "trepied": "impératif",
  "mise_au_point": "AF, sur vous deux",
  "conseil": "Rester immobiles"
 },
 "cj_portrait": {
  "id": "cj_portrait",
  "scene": "Portrait à contre-jour, visage clair",
  "mode": "Av",
  "ouverture": "f/5.6",
  "vitesse": "auto",
  "iso": "100",
  "correction": "+1",
  "zoom": "55",
  "trepied": "inutile",
  "mise_au_point": "AF, sur l'œil le plus proche",
  "conseil": "Le ciel deviendra très clair"
 },
 "cj_duo": {
  "id": "cj_duo",
  "scene": "Vous deux à contre-jour, visages clairs",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "+1",
  "zoom": "18 à 24",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur vous deux",
  "conseil": "Le ciel deviendra très clair"
 },
 "cj_silhouette": {
  "id": "cj_silhouette",
  "scene": "Silhouette à contre-jour",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "-2",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF, sur le contour",
  "conseil": ""
 },
 "per_interieur": {
  "id": "per_interieur",
  "scene": "Personne en intérieur",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/125",
  "iso": "auto",
  "correction": "0",
  "zoom": "18 à 35",
  "trepied": "inutile",
  "mise_au_point": "AF, sur l'œil le plus proche",
  "conseil": "Approche ton sujet d'une fenêtre"
 },
 "per_nuit": {
  "id": "per_nuit",
  "scene": "Personne de nuit, en ville",
  "mode": "Av",
  "ouverture": "f/3.5",
  "vitesse": "auto",
  "iso": "1600",
  "correction": "0",
  "zoom": "18",
  "trepied": "impératif",
  "mise_au_point": "AF, sur le visage",
  "conseil": "Flash levé, ne pas bouger"
 },
 "eau_figee": {
  "id": "eau_figee",
  "scene": "Gouttes figées",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/250",
  "iso": "auto",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF, sur l'eau",
  "conseil": ""
 },
 "eau_soleil": {
  "id": "eau_soleil",
  "scene": "Eau lisse, plein soleil",
  "mode": "Av",
  "ouverture": "f/22",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, sur un rocher",
  "conseil": "Effet faible : reviens à l'ombre ou au crépuscule"
 },
 "eau_ombre": {
  "id": "eau_ombre",
  "scene": "Eau lisse, nuages ou ombre",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/4 s",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, sur un rocher",
  "conseil": ""
 },
 "eau_crep": {
  "id": "eau_crep",
  "scene": "Eau lisse, début ou fin de journée",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "4 s",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, sur un rocher",
  "conseil": ""
 },
 "mvt_marche": {
  "id": "mvt_marche",
  "scene": "Figer : marche",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/250",
  "iso": "auto",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF continu (AI Servo)",
  "conseil": "Photos en rafale"
 },
 "mvt_course": {
  "id": "mvt_course",
  "scene": "Figer : course, vélo, enfant, chien",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/500",
  "iso": "auto",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF continu (AI Servo)",
  "conseil": "Photos en rafale"
 },
 "mvt_rapide": {
  "id": "mvt_rapide",
  "scene": "Figer : voiture, ski, oiseau",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/1000",
  "iso": "auto",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF continu (AI Servo)",
  "conseil": "Oiseau en vol : 1/2000"
 },
 "mvt_file": {
  "id": "mvt_file",
  "scene": "Fond filé, sujet suivi",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/30",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF continu (AI Servo)",
  "conseil": "Suis le sujet en pivotant"
 },
 "aur_faible": {
  "id": "aur_faible",
  "scene": "Aurore faible, presque immobile",
  "mode": "M",
  "ouverture": "f/3.5",
  "vitesse": "15 s",
  "iso": "3200",
  "correction": "-",
  "zoom": "18",
  "trepied": "impératif",
  "mise_au_point": "MF, sur une étoile agrandie x10 à l'écran",
  "conseil": ""
 },
 "aur_moyenne": {
  "id": "aur_moyenne",
  "scene": "Aurore visible, qui glisse",
  "mode": "M",
  "ouverture": "f/3.5",
  "vitesse": "10 s",
  "iso": "1600",
  "correction": "-",
  "zoom": "18",
  "trepied": "impératif",
  "mise_au_point": "MF, sur une étoile agrandie x10 à l'écran",
  "conseil": ""
 },
 "aur_vive": {
  "id": "aur_vive",
  "scene": "Aurore vive, qui danse",
  "mode": "M",
  "ouverture": "f/3.5",
  "vitesse": "4 s",
  "iso": "1600",
  "correction": "-",
  "zoom": "18",
  "trepied": "impératif",
  "mise_au_point": "MF, sur une étoile agrandie x10 à l'écran",
  "conseil": "Trop claire : passe à 2 s"
 },
 "etoiles": {
  "id": "etoiles",
  "scene": "Étoiles, paysage de nuit",
  "mode": "M",
  "ouverture": "f/3.5",
  "vitesse": "15 s",
  "iso": "3200",
  "correction": "-",
  "zoom": "18",
  "trepied": "impératif",
  "mise_au_point": "MF, sur une étoile agrandie x10 à l'écran",
  "conseil": ""
 },
 "lune_pleine": {
  "id": "lune_pleine",
  "scene": "Pleine lune",
  "mode": "M",
  "ouverture": "f/11",
  "vitesse": "1/100",
  "iso": "100",
  "correction": "-",
  "zoom": "55",
  "trepied": "conseillé",
  "mise_au_point": "AF, sur la lune",
  "conseil": "Elle restera petite avec ton objectif"
 },
 "lune_part": {
  "id": "lune_part",
  "scene": "Demi-lune ou croissant",
  "mode": "M",
  "ouverture": "f/8",
  "vitesse": "1/30",
  "iso": "100",
  "correction": "-",
  "zoom": "55",
  "trepied": "impératif",
  "mise_au_point": "AF, sur la lune",
  "conseil": "Elle restera petite avec ton objectif"
 },
 "vil_bat": {
  "id": "vil_bat",
  "scene": "Ville ou bâtiments de nuit",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, sur une lumière",
  "conseil": ""
 },
 "vil_auto": {
  "id": "vil_auto",
  "scene": "Traînées de phares",
  "mode": "M",
  "ouverture": "f/16",
  "vitesse": "30 s",
  "iso": "100",
  "correction": "-",
  "zoom": "libre",
  "trepied": "impératif",
  "mise_au_point": "AF, puis MF pour bloquer",
  "conseil": ""
 },
 "vil_feux": {
  "id": "vil_feux",
  "scene": "Feux d'artifice",
  "mode": "M",
  "ouverture": "f/11",
  "vitesse": "8 s",
  "iso": "100",
  "correction": "-",
  "zoom": "18 à 35",
  "trepied": "impératif",
  "mise_au_point": "MF, réglé au loin",
  "conseil": ""
 },
 "det_fixe": {
  "id": "det_fixe",
  "scene": "Petit détail immobile",
  "mode": "Av",
  "ouverture": "f/8",
  "vitesse": "auto",
  "iso": "100",
  "correction": "0",
  "zoom": "55",
  "trepied": "conseillé",
  "mise_au_point": "AF, à 25 cm minimum",
  "conseil": ""
 },
 "det_bouge": {
  "id": "det_bouge",
  "scene": "Petit détail qui bouge",
  "mode": "Tv",
  "ouverture": "auto",
  "vitesse": "1/200",
  "iso": "auto",
  "correction": "0",
  "zoom": "55",
  "trepied": "inutile",
  "mise_au_point": "AF, à 25 cm minimum",
  "conseil": ""
 },
 "passe": {
  "id": "passe",
  "scene": "Je ne sais pas",
  "mode": "P",
  "ouverture": "auto",
  "vitesse": "auto",
  "iso": "auto",
  "correction": "0",
  "zoom": "libre",
  "trepied": "inutile",
  "mise_au_point": "AF",
  "conseil": ""
 }
};
const I={
 "Adjustments": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M6 4v4\" /> <path d=\"M6 12v8\" /> <path d=\"M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M12 4v10\" /> <path d=\"M12 18v2\" /> <path d=\"M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M18 4v1\" /> <path d=\"M18 9v11\" />",
 "Aperture": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M3.6 15h10.55\" /> <path d=\"M6.551 4.938l3.26 10.034\" /> <path d=\"M17.032 4.636l-8.535 6.201\" /> <path d=\"M20.559 14.51l-8.535 -6.201\" /> <path d=\"M12.257 20.916l3.261 -10.034\" />",
 "ArrowLeft": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 12l14 0\" /> <path d=\"M5 12l6 6\" /> <path d=\"M5 12l6 -6\" />",
 "ArrowRight": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 12l14 0\" /> <path d=\"M13 18l6 -6\" /> <path d=\"M13 6l6 6\" />",
 "Bike": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M2 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M16 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M12 19v-4l-3 -3l5 -4l2 3h3\" /> <path d=\"M13.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" />",
 "Blur": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 21a9.01 9.01 0 0 0 2.32 -.302a9 9 0 0 0 1.74 -16.733a9 9 0 1 0 -4.06 17.035\" /> <path d=\"M12 3v17\" /> <path d=\"M12 12h9\" /> <path d=\"M12 9h8\" /> <path d=\"M12 6h6\" /> <path d=\"M12 18h6\" /> <path d=\"M12 15h8\" />",
 "Bolt": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11\" />",
 "BrightnessDown": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M12 5l0 .01\" /> <path d=\"M17 7l0 .01\" /> <path d=\"M19 12l0 .01\" /> <path d=\"M17 17l0 .01\" /> <path d=\"M12 19l0 .01\" /> <path d=\"M7 17l0 .01\" /> <path d=\"M5 12l0 .01\" /> <path d=\"M7 7l0 .01\" />",
 "BrightnessUp": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M12 5l0 -2\" /> <path d=\"M17 7l1.4 -1.4\" /> <path d=\"M19 12l2 0\" /> <path d=\"M17 17l1.4 1.4\" /> <path d=\"M12 19l0 2\" /> <path d=\"M7 17l-1.4 1.4\" /> <path d=\"M6 12l-2 0\" /> <path d=\"M7 7l-1.4 -1.4\" />",
 "BuildingSkyscraper": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 21l18 0\" /> <path d=\"M5 21v-14l8 -4v18\" /> <path d=\"M19 21v-10l-6 -4\" /> <path d=\"M9 9l0 .01\" /> <path d=\"M9 12l0 .01\" /> <path d=\"M9 15l0 .01\" /> <path d=\"M9 18l0 .01\" />",
 "Bulb": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7\" /> <path d=\"M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3\" /> <path d=\"M9.7 17l4.6 0\" />",
 "Camera": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2\" /> <path d=\"M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" />",
 "Car": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5\" />",
 "Check": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 12l5 5l10 -10\" />",
 "Clock": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /> <path d=\"M12 7v5l3 3\" />",
 "Cloud": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878\" />",
 "Confetti": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M4 5h2\" /> <path d=\"M5 4v2\" /> <path d=\"M11.5 4l-.5 2\" /> <path d=\"M18 5h2\" /> <path d=\"M19 4v2\" /> <path d=\"M15 9l-1 1\" /> <path d=\"M18 13l2 -.5\" /> <path d=\"M18 19h2\" /> <path d=\"M19 18v2\" /> <path d=\"M14 16.518l-6.518 -6.518l-4.39 9.58a1 1 0 0 0 1.329 1.329l9.579 -4.39\" />",
 "Droplet": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546\" />",
 "Flower": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M12 2a3 3 0 0 1 3 3c0 .562 -.259 1.442 -.776 2.64l-.724 1.36l1.76 -1.893c.499 -.6 .922 -1 1.27 -1.205a2.968 2.968 0 0 1 4.07 1.099a3.011 3.011 0 0 1 -1.09 4.098c-.374 .217 -.99 .396 -1.846 .535l-2.664 .366l2.4 .326c1 .145 1.698 .337 2.11 .576a3.011 3.011 0 0 1 1.09 4.098a2.968 2.968 0 0 1 -4.07 1.098c-.348 -.202 -.771 -.604 -1.27 -1.205l-1.76 -1.893l.724 1.36c.516 1.199 .776 2.079 .776 2.64a3 3 0 0 1 -6 0c0 -.562 .259 -1.442 .776 -2.64l.724 -1.36l-1.76 1.893c-.499 .601 -.922 1 -1.27 1.205a2.968 2.968 0 0 1 -4.07 -1.098a3.011 3.011 0 0 1 1.09 -4.098c.374 -.218 .99 -.396 1.846 -.536l2.664 -.366l-2.4 -.325c-1 -.145 -1.698 -.337 -2.11 -.576a3.011 3.011 0 0 1 -1.09 -4.099a2.968 2.968 0 0 1 4.07 -1.099c.348 .203 .771 .604 1.27 1.205l1.76 1.894c-1 -2.292 -1.5 -3.625 -1.5 -4a3 3 0 0 1 3 -3\" />",
 "Focus2": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" /> <path d=\"M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M12 3l0 2\" /> <path d=\"M3 12l2 0\" /> <path d=\"M12 19l0 2\" /> <path d=\"M19 12l2 0\" />",
 "Full": "F<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M7 3.34a10 10 0 1 1 -4.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 4.995 -8.336z\" />",
 "HelpCircle": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /> <path d=\"M12 16v.01\" /> <path d=\"M12 13a2 2 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483\" />",
 "Home": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /> <path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /> <path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" />",
 "ListCheck": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3.5 5.5l1.5 1.5l2.5 -2.5\" /> <path d=\"M3.5 11.5l1.5 1.5l2.5 -2.5\" /> <path d=\"M3.5 17.5l1.5 1.5l2.5 -2.5\" /> <path d=\"M11 6l9 0\" /> <path d=\"M11 12l9 0\" /> <path d=\"M11 18l9 0\" />",
 "Moon": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008\" />",
 "MoonStars": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008\" /> <path d=\"M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2\" /> <path d=\"M19 11h2m-1 -1v2\" />",
 "Mountain": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612\" /> <path d=\"M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2\" />",
 "Photo": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M15 8h.01\" /> <path d=\"M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12\" /> <path d=\"M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5\" /> <path d=\"M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3\" />",
 "Refresh": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4\" /> <path d=\"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4\" />",
 "Ripple": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 7c3 -2 6 -2 9 0s6 2 9 0\" /> <path d=\"M3 17c3 -2 6 -2 9 0s6 2 9 0\" /> <path d=\"M3 12c3 -2 6 -2 9 0s6 2 9 0\" />",
 "Run": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M11.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 17l5 1l.75 -1.5\" /> <path d=\"M15 21v-4l-4 -3l1 -6\" /> <path d=\"M7 12v-3l5 -1l3 3l3 1\" />",
 "Sil": "F<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z\" /> <path d=\"M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z\" />",
 "Snowflake": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M10 4l2 1l2 -1\" /> <path d=\"M12 2v6.5l3 1.72\" /> <path d=\"M17.928 6.268l.134 2.232l1.866 1.232\" /> <path d=\"M20.66 7l-5.629 3.25l.01 3.458\" /> <path d=\"M19.928 14.268l-1.866 1.232l-.134 2.232\" /> <path d=\"M20.66 17l-5.629 -3.25l-2.99 1.738\" /> <path d=\"M14 20l-2 -1l-2 1\" /> <path d=\"M12 22v-6.5l-3 -1.72\" /> <path d=\"M6.072 17.732l-.134 -2.232l-1.866 -1.232\" /> <path d=\"M3.34 17l5.629 -3.25l-.01 -3.458\" /> <path d=\"M4.072 9.732l1.866 -1.232l.134 -2.232\" /> <path d=\"M3.34 7l5.629 3.25l2.99 -1.738\" />",
 "Sparkles": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6\" />",
 "Star": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245\" />",
 "Sun": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7\" />",
 "SunLow": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M4 12h.01\" /> <path d=\"M12 4v.01\" /> <path d=\"M20 12h.01\" /> <path d=\"M12 20v.01\" /> <path d=\"M6.31 6.31l-.01 -.01\" /> <path d=\"M17.71 6.31l-.01 -.01\" /> <path d=\"M17.7 17.7l.01 .01\" /> <path d=\"M6.3 17.7l.01 .01\" />",
 "Sunset2": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 13h1\" /> <path d=\"M20 13h1\" /> <path d=\"M5.6 6.6l.7 .7\" /> <path d=\"M18.4 6.6l-.7 .7\" /> <path d=\"M8 13a4 4 0 1 1 8 0\" /> <path d=\"M3 17h18\" /> <path d=\"M7 20h5\" /> <path d=\"M16 20h1\" /> <path d=\"M12 5v-1\" />",
 "User": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0\" /> <path d=\"M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" />",
 "UserCircle": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855\" />",
 "Users": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" /> <path d=\"M21 21v-2a4 4 0 0 0 -3 -3.85\" />",
 "Walk": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M7 21l3 -4\" /> <path d=\"M16 21l-2 -4l-3 -3l1 -6\" /> <path d=\"M6 12l2 -3l4 -1l3 3l3 1\" />",
 "WifiOff": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M12 18l.01 0\" /> <path d=\"M9.172 15.172a4 4 0 0 1 5.656 0\" /> <path d=\"M6.343 12.343a7.963 7.963 0 0 1 3.864 -2.14m4.163 .155a7.965 7.965 0 0 1 3.287 2\" /> <path d=\"M3.515 9.515a12 12 0 0 1 3.544 -2.455m3.101 -.92a12 12 0 0 1 10.325 3.374\" /> <path d=\"M3 3l18 18\" />",
 "Wind": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24\" /> <path d=\"M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24\" /> <path d=\"M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24\" />",
 "X": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M18 6l-12 12\" /> <path d=\"M6 6l12 12\" />",
 "ZoomIn": "O<path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" /> <path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M7 10l6 0\" /> <path d=\"M10 7l0 6\" /> <path d=\"M21 21l-6 -6\" />"
};
