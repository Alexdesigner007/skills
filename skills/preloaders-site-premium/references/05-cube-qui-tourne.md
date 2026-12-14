# 5. Le cube qui tourne

À voir en vrai : https://fluid.glass/ (premier chargement, onglet neuf ; l'écran rejoue à chaque chargement complet de la page).
Idée d'origine et crédits : aucun dépôt cité : code écrit de zéro. Le site anime l'écran avec GSAP 3.15.0 ; ce code n'en a pas besoin.

## Ce que fait l'écran

1. Le visiteur voit un fond crème uni.
2. Un petit cube plein monte du bas, grandit et tourne sur lui-même.
3. Le cube glisse hors d'un cadre en forme d'hexagone : l'icône du logo apparaît à sa place.
4. Le logo glisse à gauche. Les lettres du nom montent une à une à sa droite.
5. Le fond s'assombrit. Le logo monte et s'efface. Le haut de page monte par le bas, en petit.
6. Le haut de page grandit jusqu'à remplir l'écran. Sa photo recule un peu en même temps.

À quoi il sert : la marque se construit sous les yeux du visiteur, comme un objet. Il va à une marque d'objets ou de matériaux (vitrage, mobilier, architecture, design industriel) dont l'icône est géométrique.

## Les réglages

Relevés sur fluid.glass le 14 décembre 2026, lus dans `/_nuxt/B_qTczfp.js` (composant `Intro`, frise GSAP) et `/_nuxt/entry.CzzQLXWD.css` (cube et sa rotation). Les temps sont comptés depuis le début de l'écran.

| Temps | Ce qui bouge | Durée | Courbe |
|---|---|---|---|
| 0 s | Le cube : de `translateY(100%) scale(0)` à `scale(0.95)` | 1,5 s | `power3.inOut` |
| 0 s | Le cube tourne : `rotateY` de 0 à -315°, avec `rotateX(-30deg) scaleY(0.78)` | 1,5 s | `cubic-bezier(.455, .03, .515, .955)` (lu dans le CSS) |
| 1,3 s | Le logo : de `xPercent: 41` à 0 | 1 s | `power3.inOut` |
| 1,3 s | Le cube sort : `xPercent: 100, yPercent: 50` | 1 s | `power3.inOut` |
| 1,3 s | 10 lettres : de `yPercent: 150` à 0, 0,05 s d'écart | 1 s | `power3.out` |
| 1,5 s | L'icône est découpée en hexagone (masque) et l'icône à plat s'affiche | aussitôt | |
| 2,2 s | L'écran passe sous la page. Voile sombre : opacité de 0 à 0,5 | 1,2 s | `power3.inOut` |
| 2,2 s | La page (`main`) : de `yPercent: 100` à 0 | 1,2 s | `power3.inOut` |
| 2,3 s | Le logo monte d'un tiers d'écran et s'efface | 1,2 s | `power3.inOut` |
| 2,6 s | La page : de `scale(0.8)` (téléphone : 0,9) à 1 ; sa photo de 1,1 à 1 | 1,2 s | `power3.inOut` |

Courbes GSAP traduites : `power3.inOut` = `cubic-bezier(0.76, 0, 0.24, 1)` ; `power3.out` = `cubic-bezier(0.25, 1, 0.5, 1)` (chez GSAP, `power3` est la courbe « quart »).

Durée totale : 3,8 s. Le nom est lisible seul de 2,3 s à 2,75 s environ. Vu en vrai dans le navigateur le 14 décembre 2026 : fond crème, logo et nom au centre, puis la photo du haut de page. Le cube à 6 faces pleines donne une ombre noire qui change de forme : c'est voulu.

Deux changements par rapport à fluid.glass :
1. Fluid Glass déplace tout le `<main>`. Ici seul le haut de page bouge : un `<main>` déplacé décale aussi l'en-tête fixe.
2. Le site rejoue l'écran à chaque chargement. Ici il joue une fois par visite (fiche 0, partie A).

## Le code

Remplace l'icône SVG par celle du site (couleur `currentColor`) et le nom par le sien : une lettre par `<span>`, `--i` = son rang. Un nom de plus de 10 lettres : garde l'écart de 0,05 s, le nom finit d'arriver un peu plus tard, c'est voulu. Au-delà de 16 lettres, passe l'écart à 0,03 s. Remplace `.haut-de-page` par la classe du haut de page du site, et `.haut-de-page-image` par celle de sa photo. Pas de photo : supprime la règle `.haut-de-page-image`.

```html
<div id="chargement" aria-hidden="true">
  <div class="ch5-voile"></div>
  <div class="ch5-centre">
    <div class="ch5-logo">
      <div class="ch5-icone">
        <!-- L'icône du site en SVG, couleur currentColor. -->
        <svg class="ch5-icone-plate" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round">
          <path d="M32 4 58 18v28L32 60 6 46V18Z M6 18l26 14 26-14 M32 32v28"/>
        </svg>
        <div class="ch5-cube"><div class="ch5-forme"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
      </div>
      <!-- Le nom : une lettre par span, --i = son rang. -->
      <div class="ch5-nom">
        <span style="--i:0">A</span><span style="--i:1">t</span><span style="--i:2">e</span><span style="--i:3">l</span><span style="--i:4">i</span><span style="--i:5">e</span><span style="--i:6">r</span>
      </div>
    </div>
  </div>
</div>
```

Dans le `<head>` : le script de la fiche 0, partie B, tel quel, puis le style.


```css
/* 5. Le cube qui tourne : idée relevée sur fluid.glass, code écrit de zéro (skill preloaders-site-premium, MIT). */
:root {
  --chargement-fond: #f3f0ec;
  --chargement-encre: #212325;
  --ch-vitesse: 1;          /* 1 = réglages de fluid.glass (3,8 s) ; 0.31 = version courte (1,2 s) */
  --ch-k: var(--ch-vitesse);
  --ch-recul: 0.8;          /* taille du haut de page quand il monte */
  --ch-courbe: cubic-bezier(0.76, 0, 0.24, 1);         /* power3.inOut */
  --ch-sortie: cubic-bezier(0.25, 1, 0.5, 1);          /* power3.out */
  --ch-tour: cubic-bezier(0.455, 0.03, 0.515, 0.955);  /* ease-in-out-quad */
}
@media (max-width: 767.98px) {
  :root { --ch-k: calc(var(--ch-vitesse) * 0.8); --ch-recul: 0.9; }
}

#chargement { display: none; }
@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
html.avec-chargement #chargement {
  position: fixed; inset: 0; z-index: 2147483000;
  display: flex; align-items: center; justify-content: center;
  background: var(--chargement-fond); color: var(--chargement-encre);
  pointer-events: none;
  animation:
    ch5-dessous 0s calc(2.2s * var(--ch-k)) both,
    ch5-fin 0s calc(3.8s * var(--ch-k)) both;
}
.ch5-voile {
  position: absolute; inset: 0; background: var(--chargement-encre); opacity: 0;
}
html.avec-chargement .ch5-voile {
  animation: ch5-voile calc(1.2s * var(--ch-k)) var(--ch-courbe) calc(2.2s * var(--ch-k)) both;
}
.ch5-centre { position: relative; }
html.avec-chargement .ch5-centre {
  animation: ch5-part calc(1.2s * var(--ch-k)) var(--ch-courbe) calc(2.3s * var(--ch-k)) both;
}
.ch5-logo { display: flex; align-items: center; }
html.avec-chargement .ch5-logo {
  animation: ch5-glisse calc(1s * var(--ch-k)) var(--ch-courbe) calc(1.3s * var(--ch-k)) both;
}
.ch5-icone { position: relative; width: 4rem; height: 4rem; flex: none; }
html.avec-chargement .ch5-icone {
  animation: ch5-masque 0s calc(1.5s * var(--ch-k)) forwards;
}
.ch5-icone-plate { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; }
html.avec-chargement .ch5-icone-plate {
  animation: ch5-montre 0s calc(1.5s * var(--ch-k)) forwards;
}
.ch5-cube {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  perspective: 1000px; scale: 0;
}
html.avec-chargement .ch5-cube {
  animation:
    ch5-arrive calc(1.5s * var(--ch-k)) var(--ch-courbe) 0s both,
    ch5-sort calc(1s * var(--ch-k)) var(--ch-courbe) calc(1.3s * var(--ch-k)) forwards;
}
.ch5-forme {
  position: relative; width: 3rem; height: 3rem; transform-style: preserve-3d;
  transform: rotateX(-30deg) rotateY(0deg) scaleY(0.78);
}
html.avec-chargement .ch5-forme {
  animation: ch5-tourne calc(1.5s * var(--ch-k)) var(--ch-tour) 0s both;
}
.ch5-forme i {
  position: absolute; width: 3rem; height: 3rem; background: currentColor;
}
.ch5-forme i:nth-child(1) { transform: translateZ(1.5rem); }
.ch5-forme i:nth-child(2) { transform: rotateY(180deg) translateZ(1.5rem); }
.ch5-forme i:nth-child(3) { transform: rotateY(90deg) translateZ(1.5rem); }
.ch5-forme i:nth-child(4) { transform: rotateY(-90deg) translateZ(1.5rem); }
.ch5-forme i:nth-child(5) { transform: rotateX(90deg) translateZ(1.5rem); }
.ch5-forme i:nth-child(6) { transform: rotateX(-90deg) translateZ(1.5rem); }
.ch5-nom {
  display: flex; margin-left: 1.5rem; overflow: hidden;
  font: 500 3rem/1.2 system-ui, sans-serif; letter-spacing: -0.03em;
}
.ch5-nom span { display: inline-block; white-space: pre; }
html.avec-chargement .ch5-nom span {
  animation: ch5-lettre calc(1s * var(--ch-k)) var(--ch-sortie)
    calc((1.3s + var(--i) * 0.05s) * var(--ch-k)) both;
}

/* Le haut de page : remplace .haut-de-page et .haut-de-page-image par les classes du site. */
html.avec-chargement .haut-de-page {
  animation:
    ch5-page-monte calc(1.2s * var(--ch-k)) var(--ch-courbe) calc(2.2s * var(--ch-k)) both,
    ch5-page-grandit calc(1.2s * var(--ch-k)) var(--ch-courbe) calc(2.6s * var(--ch-k)) both;
}
html.avec-chargement .haut-de-page-image {
  animation: ch5-image calc(1.2s * var(--ch-k)) var(--ch-courbe) calc(2.6s * var(--ch-k)) both;
}

@keyframes ch5-arrive { from { translate: 0 100%; scale: 0; } to { translate: 0 0; scale: 0.95; } }
@keyframes ch5-tourne {
  from { transform: rotateX(-30deg) rotateY(0deg) scaleY(0.78); }
  to { transform: rotateX(-30deg) rotateY(-315deg) scaleY(0.78); }
}
@keyframes ch5-masque {
  to { clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
}
@keyframes ch5-montre { to { opacity: 1; } }
@keyframes ch5-sort { from { translate: 0 0; } to { translate: 100% 50%; } }
@keyframes ch5-glisse { from { translate: 41% 0; } to { translate: 0 0; } }
@keyframes ch5-lettre { from { translate: 0 150%; } to { translate: 0 0; } }
@keyframes ch5-voile { to { opacity: 0.5; } }
@keyframes ch5-part { to { translate: 0 -33vh; opacity: 0; } }
@keyframes ch5-dessous { to { z-index: -1; } }
@keyframes ch5-fin { to { visibility: hidden; } }
@keyframes ch5-page-monte { from { translate: 0 100%; } to { translate: 0 0; } }
@keyframes ch5-page-grandit { from { scale: var(--ch-recul); } to { scale: 1; } }
@keyframes ch5-image { from { scale: 1.1; } to { scale: 1; } }

```

Le calque passe sous la page à 2,2 s (`z-index: -1`) : le haut de page monte alors par-dessus le fond crème assombri. Vu en test : aucun éclair du site avant l'écran, aucun calque resté à 3,8 s, et au rechargement dans le même onglet, pas d'écran.

## Next.js

1. Colle le script dans `app/layout.tsx`, dans `<head>`, avec `<script dangerouslySetInnerHTML={{ __html: "..." }} />`.
2. Ajoute `suppressHydrationWarning` sur `<html>` : le script lui ajoute une classe avant React.
3. Colle le style dans `app/globals.css` : Next.js le met dans le `<head>`.
4. Pose le calque en premier dans `<body>`, avant `{children}`.

## Site classique

1. WordPress : colle le script et le style dans le `<head>` (extension « en-tête et pied de page », ou `header.php`).
2. Colle le calque juste après `<body>` (crochet `wp_body_open`).
3. Webflow : script et style dans « Head code » des réglages du site ; le calque dans un bloc « Embed » en haut de la page.
4. HTML : script et style dans le `<head>` de chaque page, calque en premier dans `<body>`.

## Version courte

Écris `--ch-vitesse: 0.31;`. Tout le mouvement garde son ordre et dure 1,18 s au total (vu en test). Au téléphone : 0,94 s.

## Contrôles propres à cet écran

1. Au ralenti, le cube fini et l'icône à plat ont la même silhouette : sinon, règle `rotateX` et `scaleY` du cube.
2. Le nom tient sur une ligne à 360 px de large, avec le logo.
3. À 2,2 s, le fond crème assombri reste visible autour du haut de page. Un fond posé à la fois sur `<html>` et sur `<body>`, ou une enveloppe pleine page avec un fond, le cache : vérifiez-le.
4. L'en-tête fixe ne flotte pas seul sur le fond crème pendant la montée. S'il le fait, donnez-lui l'animation du haut de page.
5. À 3,8 s (téléphone : 3,04 s), le calque est caché et la page répond au clic.
