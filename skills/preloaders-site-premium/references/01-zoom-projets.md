# 1. Le zoom sur les projets

À voir en vrai : https://cms-page-transition.webflow.io/projects/from-gaggio-with-love (descendre jusqu'en bas : la vignette « Next Project » s'ouvre en plein écran). L'accueil de cette démo n'a pas d'écran de chargement : vu le 14 décembre 2026, onglet neuf, il n'affiche qu'un bouton sur fond sombre.
Idée d'origine et crédits : la page projet de la démo Webflow « CMS Page Transitions » (GSAP et Barba) ; https://github.com/codrops/GridZoom (Codrops, MIT : une vignette de la grille grandit et ouvre son contenu). Code écrit de zéro, sans bibliothèque.

## Ce que fait l'écran

1. Le visiteur voit un fond sombre.
2. Neuf vignettes de projets apparaissent une à une, en grille, au centre de l'écran.
3. La vignette du centre s'ouvre jusqu'au plein écran. Les autres partent vers les bords et s'effacent : on plonge dans le projet.
4. Cette image est la photo du haut de page. Le calque s'efface sur elle, puis le titre monte.

À quoi il sert : il montre tout le travail en une seconde, puis met un projet en avant. Il va à un portfolio, un architecte, un photographe, une agence, un artisan qui montre ses réalisations.

## Les réglages

Relevés le 14 décembre 2026 dans le script en ligne de la page projet de la démo (GSAP 3.10.4) :
1. Ouverture de la vignette : `clip-path` de `polygon(10% 10%, 90% 10%, 90% 90%, 10% 90%)` au plein cadre, en même temps que la photo grandit jusqu'à `100vw` sur `100vh`. Sur la démo, ce mouvement suit le défilement (`scrub`), sans durée.
2. Changement de page qui suit (Barba) : la page suivante s'ouvre par le bas en `clip-path`, 0,8 s, courbe `power1.inOut` de GSAP, soit `cubic-bezier(0.45, 0, 0.55, 1)`.

Écrits pour ce skill, faute d'écran de chargement sur la démo (estimations, pas des relevés) :
1. Vignettes : 0,6 s chacune, écart 0,08 s, courbe `expo.out` de GSAP, soit `cubic-bezier(0.16, 1, 0.3, 1)`.
2. Zoom : départ à 1,4 s, 0,8 s, `cubic-bezier(0.45, 0, 0.55, 1)` (la durée et la courbe de la démo). La grille passe à `scale(3.2)` et à l'opacité 0.
3. Fondu du calque : 0,3 s, à partir de 2,2 s.

Durée totale : 2,5 s. Au téléphone : 2 s.

## Le code

Remplace les images. La vignette du centre (`--i:4`) reste vide : la grande image (`.chargement-zoom`) la couvre. Mets dans `.chargement-zoom` la photo du haut de page : la même adresse, déjà chargée, sans éclair.

```html
<div id="chargement" aria-hidden="true">
  <div class="chargement-grille">
    <span style="--i:0; background-image:url(/images/projet-1-petit.webp)"></span>
    <span style="--i:1; background-image:url(/images/projet-2-petit.webp)"></span>
    <span style="--i:2; background-image:url(/images/projet-3-petit.webp)"></span>
    <span style="--i:3; background-image:url(/images/projet-4-petit.webp)"></span>
    <span style="--i:4"></span>
    <span style="--i:5; background-image:url(/images/projet-5-petit.webp)"></span>
    <span style="--i:6; background-image:url(/images/projet-6-petit.webp)"></span>
    <span style="--i:7; background-image:url(/images/projet-7-petit.webp)"></span>
    <span style="--i:8; background-image:url(/images/projet-8-petit.webp)"></span>
  </div>
  <div class="chargement-zoom" style="background-image:url(/images/haut-de-page.webp)"></div>
</div>
```

```css
/* Écran « Le zoom sur les projets ». Idée : cms-page-transition.webflow.io et codrops/GridZoom (Codrops, MIT). Code neuf. */
:root {
  --chargement-fond: #111111;
  --chargement-encre: #f2f2f2;
  --k: 1;
  --vignettes-entree: 0.6s;
  --vignettes-ecart: 0.08s;
  --zoom-debut: 1.4s;
  --zoom-duree: 0.8s;
  --fondu-duree: 0.3s;
  --courbe-zoom: cubic-bezier(0.45, 0, 0.55, 1);
  --courbe-entree: cubic-bezier(0.16, 1, 0.3, 1);
}
@media (max-width: 767px) { :root { --k: 0.8; } }

#chargement { display: none; }
@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
html.avec-chargement #chargement {
  display: block; position: fixed; inset: 0; z-index: 2147483000;
  background: var(--chargement-fond); color: var(--chargement-encre);
  pointer-events: none; overflow: hidden;
  animation: chargement-fin calc(var(--fondu-duree) * var(--k)) linear both;
  animation-delay: calc((var(--zoom-debut) + var(--zoom-duree)) * var(--k));
}
@keyframes chargement-fin { to { opacity: 0; visibility: hidden; } }

.chargement-grille {
  --gw: min(66vw, 900px); --gh: min(66vh, 600px); --gap: 1.2vmin;
  position: absolute; left: 50%; top: 50%;
  width: var(--gw); height: var(--gh);
  margin: calc(var(--gh) / -2) 0 0 calc(var(--gw) / -2);
  display: grid; grid-template: repeat(3, 1fr) / repeat(3, 1fr); gap: var(--gap);
  animation: chargement-plonge calc(var(--zoom-duree) * var(--k)) var(--courbe-zoom) both;
  animation-delay: calc(var(--zoom-debut) * var(--k));
}
@keyframes chargement-plonge { to { transform: scale(3.2); opacity: 0; } }

.chargement-grille span {
  background: #222 center / cover no-repeat;
  border-radius: 4px;
  animation: chargement-vignette calc(var(--vignettes-entree) * var(--k)) var(--courbe-entree) both;
  animation-delay: calc(var(--i) * var(--vignettes-ecart) * var(--k));
}
@keyframes chargement-vignette { from { opacity: 0; transform: translateY(12%) scale(0.92); } }

.chargement-zoom {
  --cw: calc((min(66vw, 900px) - 2.4vmin) / 3);
  --ch: calc((min(66vh, 600px) - 2.4vmin) / 3);
  position: absolute; inset: 0;
  background: #222 center / cover no-repeat;
  clip-path: inset(calc(50% - var(--ch) / 2) calc(50% - var(--cw) / 2) round 4px);
  animation:
    chargement-case calc(var(--vignettes-entree) * var(--k)) var(--courbe-entree) both,
    chargement-ouvre calc(var(--zoom-duree) * var(--k)) var(--courbe-zoom) both;
  animation-delay: calc(4 * var(--vignettes-ecart) * var(--k)), calc(var(--zoom-debut) * var(--k));
}
@keyframes chargement-case { from { opacity: 0; } }
@keyframes chargement-ouvre { to { clip-path: inset(0 0 round 0); } }

/* Le titre du haut de page monte quand le calque s'efface */
html.avec-chargement .haut-de-page-texte {
  animation: haut-de-page-entre calc(0.9s * var(--k)) var(--courbe-entree) both;
  animation-delay: calc((var(--zoom-debut) + var(--zoom-duree)) * var(--k));
}
@keyframes haut-de-page-entre { from { opacity: 0; transform: translateY(24px); } }
```

Le petit script du `<head>` est celui de la fiche 0, partie B : il ajoute `avec-chargement` à la première page de la visite.

Testé le 14 décembre 2026 dans le navigateur intégré (Chromium), images en dégradés : arrêts à 0,15 s, 1,3 s, 1,8 s, 2,3 s et 4 s. Vu : aucun éclair du site avant l'écran, calque en `visibility: hidden` à la fin, aucun écran au rechargement dans le même onglet. Vu à 375 px : `--k` vaut 0,8.

## Next.js

1. Colle le `<div id="chargement">` en premier dans le `<body>` de `app/layout.tsx`.
2. Mets le CSS dans une balise `<style>` du `<head>` de ce layout, pas dans un fichier importé.
3. Mets le petit script dans `<head>` avec `<script dangerouslySetInnerHTML={{ __html: "…" }} />`, sans `next/script`.
4. Ajoute `suppressHydrationWarning` sur `<html>` : le script change sa classe avant React.
5. Précharge la photo du haut de page : `<link rel="preload" as="image" href="/images/haut-de-page.webp">`.

## Site classique

1. WordPress : colle le CSS et le script dans l'en-tête (`wp_head`, ou une extension d'en-tête), le calque juste après `<body>` (`wp_body_open`).
2. Webflow : CSS et script dans « Inside `<head>` tag » des réglages du site ; le calque dans un élément Embed, en premier dans la page d'accueil.
3. HTML : colle le tout dans le gabarit commun, ou dans chaque page.

## Version courte

Remplace ces cinq réglages : vignettes 0,35 s, écart 0,04 s, zoom à 0,6 s pendant 0,45 s, fondu 0,15 s. Total : 1,2 s (vu à l'arrêt sur image : calque caché à 1,2 s).

```css
:root { --vignettes-entree: 0.35s; --vignettes-ecart: 0.04s; --zoom-debut: 0.6s; --zoom-duree: 0.45s; --fondu-duree: 0.15s; }
```

## Contrôles propres à cet écran

1. La grande image et la photo du haut de page ont la même adresse : aucun saut à la fin du fondu.
2. Chaque vignette pèse 30 Ko au plus (WebP de 400 px de large) : sinon, des cases restent grises pendant l'écran.
3. Au ralenti, la grande image coïncide avec la case du centre avant le zoom.
4. Le haut de page est une photo pleine largeur. Sinon, le fondu montre un saut : garde-le court.
5. Au téléphone, les vignettes deviennent hautes et étroites : vérifie que les projets restent lisibles.
