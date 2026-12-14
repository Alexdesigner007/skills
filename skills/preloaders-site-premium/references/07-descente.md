# 7. La descente

À voir en vrai : https://www.jobyaviation.com (page d'accueil, dans un onglet neuf : l'écran ne joue qu'une fois par onglet).
Idée d'origine et crédits : aucun dépôt cité : code écrit de zéro.

## Ce que fait l'écran

Le visiteur voit un écran uni, de la couleur de la marque. Au centre, le logo se dessine. Puis le logo monte et rapetisse jusqu'à sa place dans l'en-tête. En même temps, le haut de page descend depuis le haut de l'écran. Ses coins du bas sont arrondis et laissent voir le fond de couleur dessous. La photo du haut de page bouge moins que son cadre : elle semble déjà là. Enfin, le titre monte en bas de la photo.

À quoi il sert : la marque se pose, puis la page tombe à sa place, comme un rideau qu'on baisse. Il va bien à une marque au logo simple et à la photo forte : transport, voyage, hôtel, immobilier, produit haut de gamme.

## Les réglages

Relevés dans le code de jobyaviation.com le 14 décembre 2026 (site Next.js avec GSAP). Les durées GSAP sont en secondes.

1. **Fond** : `#007ae5` (lu dans `579ff21d60681499.css`, variable `--color-blue`).
2. **Logo qui se dessine** : une image WebP animée, `/images/logo-animated-256.webp`, 261 Ko. 151 images de 17 ms : 2,55 s, jouée une fois (lu avec `webpmux`). Un trait blanc tourne, puis trace le symbole en boucle (vu sur 7 images extraites).
3. **Logo qui monte** : 2 s après le chargement de cette image, en 1 s, courbe `power2.inOut`, soit `cubic-bezier(0.65, 0, 0.35, 1)`. Il part du centre de l'écran et finit dans l'en-tête, à l'échelle 0,33. Au téléphone, il glisse aussi vers la gauche (lu dans `ce2c5a88763ab833.js` et `97ebb2c85d67277d.css`).
4. **Défilement bloqué** pendant 2,5 s après le chargement de l'image (lu dans `ce2c5a88763ab833.js`).
5. **Haut de page qui descend** : départ à 2,2 s (0,2 s plus `INTRO_ANIMATION_DELAY` de 2 s), en 1 s, `power2.inOut`. Le cadre passe de `translateY(-100vh)` à 0. La photo dedans passe de `translateY(80vh)` à 0 (lu dans `092289d1e45df569.js` et `34fd6c586edcd7aa.css`).
6. **Coins du bas** : `10.25vw` à l'ordinateur, `6.4rem` au téléphone. Le cadre reste 10 rem plus haut que l'écran (8,8 rem au téléphone) : une bande de fond reste visible en bas (même fichier CSS).
7. **Dégradé noir** sous le titre : à 2,7 s, en 1 s, `power1.out`, soit `cubic-bezier(0.5, 1, 0.89, 1)`.
8. **Titre** : à 2,9 s. Chaque ligne monte de 1,9 rem en 0,667 s, avec 0,083 s d'écart. Courbe « snappy » : `cubic-bezier(0.2, 0.21, 0, 1)` (CustomEase lu dans `ce2c5a88763ab833.js`). Le sous-titre suit à 3,32 s, en 0,5 s.
9. **Une fois par onglet** : une clé dans `sessionStorage`. Pas d'écran si l'adresse a une ancre `#`.

Durée totale sur Joby : environ 3,7 s, plus le temps de charger l'image WebP (calcul à partir du code). Vu dans le navigateur : fond bleu, trait, boucle dessinée, puis haut de page posé. Le temps réel n'a pas été chronométré.

**Trois changements dans notre code :**
1. Le logo se dessine par `clip-path` sur un SVG : pas d'image de 261 Ko à attendre.
2. Le logo dure 0,9 s, sans pause de 2 s. Total : 2,65 s.
3. Le défilement n'est jamais bloqué.

## Le code

```html
<div id="chargement" aria-hidden="true">
  <div class="chargement-logo"><!-- le SVG du logo, en currentColor --></div>
</div>
```

Le haut de page reçoit trois classes : `descente` (la section), `descente-cadre` (le cadre arrondi), `descente-image` (la photo). Chaque ligne du titre, dans `descente-titre`, porte son rang : `style="--i:1"`.

Dans le `<head>`, avant tout autre script : le script de la fiche 0, partie B, tel quel.


```css
/* La descente : skill preloaders-site-premium, code écrit de zéro, MIT */
:root {
  --chargement-fond: #007ae5; --chargement-encre: #fff; --v: 1;
  --logo-debut: .1s; --logo-duree: .9s;
  --descente-debut: 1.2s; --descente-duree: 1s;
  --titre-debut: 1.9s; --titre-duree: .667s; --titre-ecart: .083s;
  --courbe-douce: cubic-bezier(.65, 0, .35, 1);
  --courbe-titre: cubic-bezier(.2, .21, 0, 1);
  --descente-rayon: 10.25vw; --descente-marge: 100px;
  --logo-largeur: 240px;
  --logo-fin: .333;      /* largeur du logo de l'en-tête ÷ --logo-largeur */
  --logo-arrivee: 36px;  /* hauteur du centre du logo de l'en-tête */
}
@media (max-width: 767px) { :root { --v: .8; --descente-rayon: 64px; --descente-marge: 88px; } }

#chargement { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;
  animation: chargement-fin 0s calc((var(--descente-debut) + var(--descente-duree)) * var(--v)) both; }
#chargement::before { content: ""; position: absolute; inset: 0; background: var(--chargement-fond);
  animation: s-efface .3s linear calc(var(--descente-debut) * var(--v)) both; }
.chargement-logo { position: absolute; left: 50%; top: 50%; width: var(--logo-largeur);
  color: var(--chargement-encre); transform: translate(-50%, -50%);
  animation: s-efface .3s linear calc(var(--descente-debut) * var(--v)) both; }
html.avec-chargement .chargement-logo {
  animation: logo-monte calc(var(--descente-duree) * var(--v)) var(--courbe-douce) calc(var(--descente-debut) * var(--v)) both; }
.chargement-logo svg { display: block; width: 100%; height: auto;
  animation: logo-trace calc(var(--logo-duree) * var(--v)) var(--courbe-douce) calc(var(--logo-debut) * var(--v)) both; }

.descente { position: relative; height: 100svh; overflow: hidden; background: var(--chargement-fond); }
.descente-cadre { position: absolute; inset: 0 0 auto 0; height: calc(100% - var(--descente-marge));
  overflow: hidden; border-radius: 0 0 var(--descente-rayon) var(--descente-rayon); }
.descente-image { position: absolute; inset: 0; }
html.avec-chargement .descente-cadre {
  animation: cadre-descend calc(var(--descente-duree) * var(--v)) var(--courbe-douce) calc(var(--descente-debut) * var(--v)) both; }
html.avec-chargement .descente-image {
  animation: image-retient calc(var(--descente-duree) * var(--v)) var(--courbe-douce) calc(var(--descente-debut) * var(--v)) both; }
html.avec-chargement .descente-titre > * {
  animation: titre-monte calc(var(--titre-duree) * var(--v)) var(--courbe-titre)
    calc((var(--titre-debut) + var(--i, 0) * var(--titre-ecart)) * var(--v)) both; }
/* Remplace .entete-logo par le sélecteur du logo de l'en-tête du site */
html.avec-chargement .entete-logo {
  animation: apparait .2s linear calc((var(--descente-debut) + var(--descente-duree) - .1s) * var(--v)) both; }

@keyframes chargement-fin { from { visibility: visible; } to { visibility: hidden; } }
@keyframes s-efface { from { opacity: 1; } to { opacity: 0; } }
@keyframes apparait { from { opacity: 0; } to { opacity: 1; } }
@keyframes logo-trace { from { clip-path: inset(0 100% 0 0); transform: scale(.9); }
  to { clip-path: inset(0); transform: scale(1); } }
@keyframes logo-monte { from { transform: translate(-50%, -50%) scale(1); }
  to { transform: translate(-50%, calc(-50% - 50svh + var(--logo-arrivee))) scale(var(--logo-fin)); } }
@keyframes cadre-descend { from { transform: translateY(-100%); } to { transform: none; } }
@keyframes image-retient { from { transform: translateY(80%); } to { transform: none; } }
@keyframes titre-monte { from { opacity: 0; transform: translateY(1.9rem); } to { opacity: 1; transform: none; } }

html:not(.avec-chargement) #chargement { display: none; }
@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
```

Testé le 14 décembre 2026 dans le navigateur de Claude (Chromium), à 800 px et 375 px : version longue, version courte, et sans JavaScript.

## Next.js

1. Dans `app/layout.tsx`, pose le script et le CSS dans `<head>` : `<script dangerouslySetInnerHTML={{ __html: "..." }} />` et `<style>`. Pas de `next/script` : il arrive trop tard.
2. Ajoute `suppressHydrationWarning` sur `<html>` : le script lui ajoute une classe avant React.
3. Pose `<div id="chargement">` en premier dans `<body>`, avant `{children}`.
4. Le layout reste en place d'une page à l'autre : l'écran ne rejoue pas en changeant de page.

## Site classique

1. WordPress : le script et le CSS dans l'en-tête du thème (`header.php` avant `</head>`, ou une extension de code dans « En-tête »). Le calque juste après `<body>` (crochet `wp_body_open`).
2. Webflow : le script et le CSS dans Réglages du site, Code personnalisé, « Head code ». Le calque dans un élément Embed, premier élément de la page.
3. HTML : le script et le CSS dans `<head>` de l'accueil, le calque en premier dans `<body>`.
4. Ajoute les classes `descente`, `descente-cadre`, `descente-image` et `descente-titre` au haut de page.

## Version courte

Ajoute ce bloc après le CSS : 1,2 s au total à l'ordinateur, 0,96 s au téléphone (vu en test).

```css
:root { --logo-debut: 0s; --logo-duree: .4s; --descente-debut: .4s; --descente-duree: .6s;
        --titre-debut: .7s; --titre-duree: .45s; --titre-ecart: .05s; }
```

## Contrôles propres à cet écran

1. Au ralenti, à la fin de la montée : le logo de l'écran couvre le logo de l'en-tête, à 2 px près (vu en test : 79 px sur 80 px). Sinon, règle `--logo-fin` et `--logo-arrivee`.
2. Quand le fond s'efface (à 1,2 s), le haut de page est encore au-dessus de l'écran : aucun éclair de la photo.
3. La couleur de `--chargement-fond` est celle du fond de la section `descente` : aucune bande d'une autre couleur.
4. Les coins du bas restent arrondis à la fin, et la bande de fond reste visible dessous.
5. Sans JavaScript : pas d'écran, le logo de l'en-tête est à sa place dès la première image.
6. Au téléphone : le titre tient dans le cadre, au-dessus des coins arrondis.
