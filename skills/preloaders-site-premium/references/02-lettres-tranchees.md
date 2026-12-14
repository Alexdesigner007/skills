# 2. Les lettres tranchées

À voir en vrai : https://www.telhaclarke.com.au (premier chargement, onglet neuf ; à 1 200 px de large ou plus pour la version ordinateur).
Idée d'origine et crédits : l'écran d'accueil de telhaclarke.com.au (développement Grégory Lallé, design Thomas Monavon, d'après la console du site). Proche, pour les lettres en tranches : https://github.com/codrops/SlicedTextEffect (Codrops, MIT), qui joue au défilement. Code écrit de zéro, sans bibliothèque.

## Ce que fait l'écran

1. Le visiteur voit un fond noir.
2. Le nom de la marque arrive en grand, lettre après lettre. Chaque lettre traverse une bande et se coupe sur ses bords : on voit des tranches de lettres, puis le nom net.
3. Dans les coins, de petites lignes montent : le métier, la ville, « Chargement » et un pourcentage.
4. Les petites lignes repartent vers le haut. Le bloc noir monte et emporte le nom. Le haut de page apparaît dessous, puis son texte monte.

À quoi il sert : le nom de la marque est la première chose vue, en très grand. Il va à une marque dont le nom est court et fort : architecte, studio, mode, hôtel, galerie.

## Les réglages

Lus le 14 décembre 2026 dans `app-OG-UIwzn.js` (GSAP, classe `Loader`, fonction `loadHome`) :
1. Chaque lettre existe en deux copies, dans une bande qui coupe ce qui dépasse (`overflow: hidden`). Copie 1 : de `yPercent: 120` à `-120`. Copie 2 : de `240` à `0`. Durée 2 s, écart 0,0475 s entre deux lettres, courbe `expo.out`, soit `cubic-bezier(0.16, 1, 0.3, 1)`.
2. Petites lignes : de `yPercent: 100` à `0`, 1,2 s, écart 0,075 s, `expo.out`.
3. Compteur : de 0 % à 100 % en 3 s, courbe maison `gl.fastInOut`. Il suit le temps, pas le chargement.
4. Sortie (ordinateur) : à 70 % du compteur. Petites lignes vers `-100 %`, 1,2 s. Nom vers le haut de l'écran, 1,7 s. Site révélé par `clip-path`, du bas, 1,7 s. Courbe `gl.fastInOut` : son tracé SVG est lu dans le code ; `cubic-bezier(0.4, 0.5, 0, 1)` s'en approche (écart de 7 % au plus, calculé).
5. Avant tout cela, un panneau blanc attend l'évènement `load` et les polices, puis s'efface en 0,35 s. Vu : environ 2 s de blanc (estimé sur les captures, panneau du navigateur masqué).

Durée totale, calculée sur le code : 4,45 s sur ordinateur et 3,4 s au téléphone (sous 1 200 px, la sortie part plus tôt), plus l'attente du chargement. Le nom reste ensuite en haut de l'écran jusqu'au premier coup de molette.

Changements faits pour ce skill : pas de panneau blanc ni d'attente de `load` ; compteur de 0 à 100 % jusqu'au départ du bloc (2,1 s) ; le bloc noir monte au lieu de rester ; le nom part avec lui. Durée totale : 4,1 s. Au téléphone : 3,3 s (mesuré : 3 280 ms).

## Le code

Une lettre = un `<span class="l">` avec deux copies et son rang `--i`. Un espace = `<span class="espace">`.

```html
<div id="chargement" aria-hidden="true">
  <div class="chargement-nom">
    <span class="l" style="--i:0"><i>A</i><i>A</i></span><span class="l" style="--i:1"><i>T</i><i>T</i></span><span class="l" style="--i:2"><i>E</i><i>E</i></span><span class="l" style="--i:3"><i>L</i><i>L</i></span><span class="l" style="--i:4"><i>I</i><i>I</i></span><span class="l" style="--i:5"><i>E</i><i>E</i></span><span class="l" style="--i:6"><i>R</i><i>R</i></span>
  </div>
  <div class="chargement-coin haut-gauche"><span><span style="--j:0">Architecture et intérieur</span></span></div>
  <div class="chargement-coin bas-gauche"><span><span style="--j:1">Melbourne</span></span></div>
  <div class="chargement-coin bas-droite"><span><span style="--j:2">Chargement</span></span><span><span style="--j:3"><b class="chargement-compteur"></b></span></span></div>
</div>
```

```css
/* Écran « Les lettres tranchées ». Idée : telhaclarke.com.au, réglages relevés le 14 décembre 2026. Code neuf. */
:root {
  --chargement-fond: #000000;
  --chargement-encre: #ffffff;
  --k: 1;
  --lettres-debut: 0.1s;
  --lettres-duree: 2s;
  --lettres-ecart: 0.0475s;
  --textes-duree: 1.2s;
  --sortie-debut: 2.4s;
  --sortie-duree: 1.7s;
  --courbe-arrivee: cubic-bezier(0.16, 1, 0.3, 1);
  --courbe-sortie: cubic-bezier(0.4, 0.5, 0, 1);
}
@media (max-width: 767px) { :root { --k: 0.8; } }

#chargement { display: none; }
@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
html.avec-chargement #chargement {
  display: block; position: fixed; inset: 0; z-index: 2147483000;
  background: var(--chargement-fond); color: var(--chargement-encre);
  pointer-events: none; overflow: hidden;
  animation: chargement-monte calc(var(--sortie-duree) * var(--k)) var(--courbe-sortie) both;
  animation-delay: calc(var(--sortie-debut) * var(--k));
}
@keyframes chargement-monte {
  from { clip-path: inset(0 0 0 0); }
  to   { clip-path: inset(0 0 100% 0); visibility: hidden; }
}

.chargement-nom {
  position: absolute; left: 0; right: 0; top: 50%;
  margin-top: -0.6em; padding-block: 0.1em;
  font: 800 clamp(2.5rem, 12vw, 11rem) / 1 system-ui, sans-serif;
  letter-spacing: -0.02em; text-align: center; white-space: nowrap;
  overflow: hidden;
  animation: chargement-nom-monte calc(var(--sortie-duree) * var(--k)) var(--courbe-sortie) both;
  animation-delay: calc(var(--sortie-debut) * var(--k));
}
@keyframes chargement-nom-monte { to { transform: translateY(-55vh); } }
.chargement-nom .l { position: relative; display: inline-block; }
.chargement-nom .l i { display: block; font-style: normal;
  animation-duration: calc(var(--lettres-duree) * var(--k));
  animation-timing-function: var(--courbe-arrivee);
  animation-fill-mode: both;
  animation-delay: calc((var(--lettres-debut) + var(--i) * var(--lettres-ecart)) * var(--k));
}
.chargement-nom .l i:first-child { animation-name: lettre-traverse; }
.chargement-nom .l i + i { position: absolute; top: 0; left: 0; animation-name: lettre-arrive; }
@keyframes lettre-traverse { from { transform: translateY(120%); } to { transform: translateY(-120%); } }
@keyframes lettre-arrive   { from { transform: translateY(240%); } to { transform: translateY(0); } }
.chargement-nom .espace { display: inline-block; width: 0.3em; }

.chargement-coin { position: absolute; font: 500 14px / 1.25 system-ui, sans-serif; }
.chargement-coin.haut-gauche { top: 24px; left: 24px; }
.chargement-coin.bas-gauche  { bottom: 24px; left: 24px; }
.chargement-coin.bas-droite  { bottom: 24px; right: 24px; }
.chargement-coin > span { display: block; overflow: hidden; }
.chargement-coin > span > span {
  display: block;
  animation:
    coin-entre calc(var(--textes-duree) * var(--k)) var(--courbe-arrivee) both,
    coin-sort calc(var(--textes-duree) * var(--k)) var(--courbe-sortie) both;
  animation-delay:
    calc((var(--lettres-debut) + var(--j) * 0.1s) * var(--k)),
    calc((var(--sortie-debut) + var(--j) * 0.05s) * var(--k));
}
@keyframes coin-entre { from { transform: translateY(100%); } }
@keyframes coin-sort  { to { transform: translateY(-100%); } }

/* Compteur : il suit la durée fixe de l'écran (0 à 100 % jusqu'au départ du bloc), pas le vrai chargement */
@property --pct { syntax: "<integer>"; inherits: false; initial-value: 0; }
.chargement-compteur {
  font-weight: inherit;
  counter-reset: pct var(--pct);
  animation: chargement-compte calc((var(--sortie-debut) - 0.3s) * var(--k)) linear both;
  animation-delay: calc(0.3s * var(--k));
}
.chargement-compteur::after { content: counter(pct) " %"; }
@keyframes chargement-compte { to { --pct: 100; } }

html.avec-chargement .haut-de-page-texte {
  animation: haut-de-page-entre calc(1.2s * var(--k)) var(--courbe-arrivee) both;
  animation-delay: calc((var(--sortie-debut) + 0.5s) * var(--k));
}
@keyframes haut-de-page-entre { from { opacity: 0; transform: translateY(32px); } }
```

Remplace `system-ui` par la police du site, et précharge-la (`<link rel="preload" as="font">`) : sinon le nom change de police pendant l'écran. Le petit script du `<head>` est celui de la fiche 0, partie B.

Testé le 14 décembre 2026 dans le navigateur intégré (Chromium), avec « TELHA CLARKE » : arrêts à 0,03 s, 0,42 s, 1,5 s, 2,9 s et 5 s. Vu : écran noir dès la première image, lettres en tranches à 0,42 s, compteur à 57 % à 1,5 s, bloc qui monte à 2,9 s, calque caché à la fin, aucun écran au rechargement dans le même onglet.

## Next.js

1. Colle le `<div id="chargement">` en premier dans le `<body>` de `app/layout.tsx`.
2. Mets le CSS dans une balise `<style>` du `<head>` de ce layout.
3. Mets le petit script dans `<head>` avec `<script dangerouslySetInnerHTML={{ __html: "…" }} />`, et `suppressHydrationWarning` sur `<html>`.
4. Charge la police avec `next/font` et donne sa variable à `.chargement-nom`.

## Site classique

1. WordPress : CSS et script dans l'en-tête (`wp_head`), calque juste après `<body>` (`wp_body_open`).
2. Webflow : CSS et script dans « Inside `<head>` tag » ; le calque dans un Embed, en premier dans la page.
3. HTML : colle le tout dans le gabarit commun.

## Version courte

Total : 1,2 s (vu à l'arrêt sur image : nom net à 0,58 s, calque caché à 1,21 s). À cette vitesse, le compteur ne se lit plus : retire le coin « Chargement ».

```css
:root { --lettres-debut: 0s; --lettres-duree: 0.7s; --lettres-ecart: 0.02s; --textes-duree: 0.5s; --sortie-debut: 0.6s; --sortie-duree: 0.6s; }
```

## Contrôles propres à cet écran

1. Le nom tient sur une ligne à 360 px de large : sinon, baisse `12vw`.
2. La police du nom est chargée avant l'écran : aucune lettre ne change de forme pendant le mouvement.
3. Au ralenti, chaque lettre montre deux tranches, puis une seule lettre nette.
4. Le compteur atteint 100 % quand le bloc part, jamais avant.
5. Le `--i` des lettres va de 0 au nombre de lettres moins 1, sans trou.
