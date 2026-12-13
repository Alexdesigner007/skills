# 2. Le tracé bleu

À voir en vrai : https://www.extrafazant.nl/ (menu « Over »).
Aucune démo gratuite ne fait exactement ce trait (recherche du 13 décembre 2026). Proches : Codrops Sketches 021 et 022, une forme SVG qui couvre la page (https://github.com/codrops/Sketches, Manoela Ilic, MIT). Le modèle de mouvement est dans `assets/demo-7-transitions.html`, fonction `trace`. Le code de changement de page est celui du rideau, déjà testé : `assets/rideau-next/` ou `assets/rideau-classique/`. Garde-le, et remplace la toile du rideau par le `<svg>` du trait.

## Ce que fait la transition

Le visiteur clique. Un trait de couleur part d'un coin et gribouille l'écran en boucles. Il s'épaissit en avançant, jusqu'à couvrir tout l'écran. La page change dessous. Puis le trait s'efface par son début, en redevenant fin, et dévoile la nouvelle page.

À quoi elle sert : une marque joyeuse et créative, qui assume une couleur forte. Le trait fait « dessiné à la main ».

Réglages relevés sur extrafazant.nl (lus dans son code, site Webflow avec Barba et GSAP) :
1. Un seul tracé SVG, dans un `viewBox="0 0 1000 1000"` étiré à l'écran (`preserveAspectRatio="none"`), bouts arrondis.
2. Couvrir, 1 s : le trait se dessine jusqu'à 85 % de sa longueur. Son épaisseur passe de 5 % à 30 % de l'écran en 0,75 s, à partir de 0,25 s.
3. Courbe : `cubic-bezier(0.45, 0, 0.55, 1)`.
4. Découvrir, 1,25 s, dès que la nouvelle page est peinte : le trait s'efface par son début et redevient fin.
5. Bleu du site : `#0038ff`.

Durée totale : 2,25 s, plus le temps de chargement de la page.

## Le trait

1. Dessine ton propre chemin : 4 à 6 boucles qui balaient l'écran de haut en bas et débordent des bords. Ne reprends pas le chemin d'extrafazant.nl. Celui de la démo est libre (licence MIT).
2. `pathLength="1"` sur le `<path>` : la longueur vaut 1, quel que soit le dessin. Le trait se dessine en animant `stroke-dashoffset` de 1 à 0, avec `stroke-dasharray: 1 1`.
3. Épaisseur finale : assez pour ne laisser aucun trou. Dans un `viewBox` de 1000, 300 à 340. Vérifie à 375 px de large et à 1920 px : le dessin est étiré, les trous changent de place.
4. La couleur est celle de la marque, ou l'inverse du fond de la page d'arrivée (extrafazant.nl change de couleur selon que la page suivante est claire ou sombre).

## Next.js

1. Pars de `assets/rideau-next/` : le `<svg>` remplace la toile du rideau, dans le même composant client posé dans le `layout`.
2. Premier temps (couvrir), 1 s : `stroke-dashoffset` de 1 à 0 et `stroke-width` de 50 à 340, avec l'API d'animation du navigateur (`element.animate`) ou GSAP s'il est là (`DrawSVGPlugin`, gratuit).
3. `router.push(href)`.
4. Second temps (découvrir), 1,25 s, quand l'adresse a changé : `stroke-dashoffset` de 0 à -1 et `stroke-width` de 340 à 50.

## Site classique

Pars de `assets/rideau-classique/` (voie 2 de la fiche 0, partie D) : le `<svg>` remplace le `<div class="rideau">`, en premier dans le `<body>` de chaque page. Les deux temps sont ceux de Next.js.

WordPress : le `<svg>` va dans le pied de page du thème enfant (`wp_footer`), le script dans un fichier chargé par `wp_enqueue_script`.

## Version courte

2,2 s, c'est long pour un commerce. Version courte : 0,6 s pour couvrir, 0,7 s pour découvrir, épaisseur finale atteinte dès 0,4 s.

## Contrôles propres à cette transition

1. Au ralenti, à l'image où le trait couvre tout : aucun bout de page ne se voit, ni au téléphone (375 px) ni sur grand écran (1920 px).
2. Le trait ne reste jamais à l'écran : 10 changements de page rapides, puis regarde.
3. Avec la réduction des mouvements : aucun trait.
