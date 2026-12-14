# 4. Le balayage dégradé

À voir en vrai : https://www.icomat.co.uk (premier chargement, dans un onglet de navigation privée neuf).
Idée d'origine et crédits : aucun dépôt cité : code écrit de zéro. Le site dessine le logo dans un `<canvas>` et le balayage avec WebGL (Three.js) ; ici, du CSS seul.

## Ce que fait l'écran

1. Le visiteur voit un fond clair, presque blanc.
2. Le logo arrive ligne par ligne, de haut en bas. Chaque ligne monte un peu et s'ouvre depuis son centre.
3. Une nappe sombre monte par le bas. Son bord est flou et courbe : les coins montent d'abord.
4. Le logo s'efface pendant que la nappe passe.
5. L'écran devient noir, puis il s'efface en fondu sur le haut de page sombre. Le titre arrive.

À quoi il sert : le passage du blanc au noir dit la précision et la technique. Il va à l'industrie, à l'ingénierie, à la technologie, à l'automobile, à toute marque dont le haut de page est sombre.

## Les réglages

Relevés le 14 décembre 2026, lus dans le code de icomat.co.uk (fichier `/_next/static/chunks/pages/_app-365316b3b9c55c62.js`, composants `CanvasLogo`, `Plane` et `Loader`, GSAP), puis mesurés dans Chrome (fenêtre de 1 440 × 900 px).

1. Couleurs : fond `#f8f8f8`, logo et nappe `#080808` (lus dans la feuille de style : `--color-white`, `--color-black`).
2. Logo : 7 lignes (des arcs). Chaque ligne monte de 100 unités sur 840 (environ 10 % de la largeur du logo) en 1 s, courbe GSAP `power1.out` (`cubic-bezier(0.5, 1, 0.89, 1)`). Elle s'ouvre depuis son centre et passe de l'opacité 0 à 1 en 1,2 s, courbe `power2.out` (`cubic-bezier(0.33, 1, 0.68, 1)`). Écart entre deux lignes : 0,1 s. Le tout est accéléré 1,8 fois : 0,56 s, 0,67 s et 0,056 s en vrai.
3. Sur le site, le logo tourne en boucle tant que la page charge. Ici, il joue une fois : la durée est fixe.
4. Balayage : il part 0,2 s après la fin du chargement. Le bord monte en 1,2 s, courbe `power2.in` (`cubic-bezier(0.32, 0, 0.67, 0)`), accéléré 1,2 fois : 1 s en vrai.
5. Logo : il s'efface 0,4 s après le départ du balayage, en 1,5 s, courbe `power2.inOut` (`cubic-bezier(0.65, 0, 0.35, 1)`).
6. Fondu final : opacité de 1 à 0 en 0,83 s, courbe `power1.in` (`cubic-bezier(0.11, 0, 0.5, 0)`), quand la nappe a tout couvert.

Mesuré (captures toutes les 0,3 s) : logo visible à 0,6 s, coins sombres à 1 s, écran noir à 1,9 s, haut de page visible à 2,5 s, titre en place à 2,8 s. Durée totale relevée : environ 2,8 s après l'ouverture de la page.

Notre version longue : lignes de 0 à 1 s, balayage de 0,8 à 1,8 s, fondu de 1,8 à 2,6 s. Durée totale : 2,6 s. Le logo s'efface en 1 s, en même temps que le balayage : sinon il resterait visible sous la nappe.

## Le code

Testé dans Chrome à 1 440 × 900 px et à 390 × 844 px : page d'essai, images figées à 0 ; 0,4 ; 1,1 ; 1,3 ; 1,5 ; 1,8 ; 2,2 ; 2,7 s. Le script du `<head>` est celui de la fiche 0, partie B.

```html
<!-- Premier élément du <body> ; une ligne du logo = un <path class="ligne"> -->
<div id="chargement" aria-hidden="true">
  <div class="chargement-logo">
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <path class="ligne" style="--i:0" d="M40 20 Q60 10 80 20"/>
      <path class="ligne" style="--i:1" d="M28 34 Q60 18 92 34"/>
      <path class="ligne" style="--i:2" d="M20 48 Q60 28 100 48"/>
      <!-- une ligne de plus par tracé, --i augmente de 1 -->
    </svg>
  </div>
  <div class="chargement-balayage"></div>
</div>
```

```css
/* 4. Le balayage dégradé : idée relevée sur icomat.co.uk, code écrit de zéro. */
:root {
  --chargement-fond: #f8f8f8;
  --chargement-encre: #080808;
  --chargement-balayage: #080808; /* la couleur dominante du haut de page */
  --k: 1;
  --c-monte: 0.56s;
  --c-ligne: 0.67s;
  --c-ecart: 0.056s;
  --c-depart: 0.8s;
  --c-balayage: 1s;
  --c-fondu: 0.8s;
}
@media (max-width: 767px) { :root { --k: 0.8; } }

#chargement { display: none; }
html.avec-chargement #chargement {
  display: block;
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  overflow: hidden;
  pointer-events: none;
  background: var(--chargement-fond);
  animation: chargement-fondu calc(var(--c-fondu) * var(--k)) cubic-bezier(0.11, 0, 0.5, 0) calc((var(--c-depart) + var(--c-balayage)) * var(--k)) both;
}
html.avec-chargement .chargement-logo {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--chargement-encre);
  animation: chargement-logo-part calc(var(--c-balayage) * var(--k)) cubic-bezier(0.65, 0, 0.35, 1) calc(var(--c-depart) * var(--k)) both;
}
.chargement-logo svg { width: min(12rem, 40vw); height: auto; overflow: visible; }
html.avec-chargement .chargement-logo .ligne {
  animation:
    ligne-monte calc(var(--c-monte) * var(--k)) cubic-bezier(0.5, 1, 0.89, 1) both,
    ligne-ouvre calc(var(--c-ligne) * var(--k)) cubic-bezier(0.33, 1, 0.68, 1) both;
  animation-delay: calc(var(--i, 0) * var(--c-ecart) * var(--k));
}
/* La nappe : deux fois la hauteur de l'écran ; le haut est flou et courbe, le bas est plein */
html.avec-chargement .chargement-balayage {
  position: absolute;
  left: -10%;
  right: -10%;
  top: 0;
  height: 220%;
  background:
    radial-gradient(75% 100% at 50% 0%, transparent 15%, var(--chargement-balayage) 100%) top / 100% 50% no-repeat,
    linear-gradient(var(--chargement-balayage), var(--chargement-balayage)) bottom / 100% 50.5% no-repeat;
  -webkit-mask-image: linear-gradient(transparent 0%, #000 20%);
  mask-image: linear-gradient(transparent 0%, #000 20%);
  animation: chargement-balaie calc(var(--c-balayage) * var(--k)) cubic-bezier(0.32, 0, 0.67, 0) calc(var(--c-depart) * var(--k)) both;
}
@keyframes ligne-monte { from { transform: translateY(10px); } }
@keyframes ligne-ouvre { from { opacity: 0; clip-path: inset(0 50% 0 50%); } to { clip-path: inset(0); } }
@keyframes chargement-logo-part { to { opacity: 0; } }
@keyframes chargement-balaie { from { transform: translateY(50%); } to { transform: translateY(-55%); } }
@keyframes chargement-fondu { to { opacity: 0; visibility: hidden; } }

/* Le titre du haut de page arrive pendant le fondu */
html.avec-chargement .haut-titre .ligne {
  animation: haut-ligne calc(1.2s * var(--k)) cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: calc((var(--c-depart) + var(--c-balayage) + 0.3s + var(--i, 0) * 0.1s) * var(--k));
}
@keyframes haut-ligne { from { transform: translateY(100%); } }

@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
```

Pas de logo en lignes séparées : écris le nom du site en 2 ou 3 lignes de texte, chacune dans un `<span class="ligne">` en `display: block`. Un haut de page clair : mets sa couleur dominante dans `--chargement-balayage`.

## Next.js

1. Pose le script de la fiche 0, partie B, dans `app/layout.tsx`, dans `<head>`, avec `dangerouslySetInnerHTML`. Pas `next/script` : il charge trop tard.
2. Pose le calque en premier enfant de `<body>`, avant `{children}`.
3. Ajoute `suppressHydrationWarning` sur `<html>`.
4. Colle le CSS dans `app/globals.css`. N'ajoute pas Three.js : le CSS fait la nappe.

## Site classique

1. WordPress : script et CSS dans l'extension WPCode, emplacement « En-tête » ; calque dans l'emplacement « Après l'ouverture du body ».
2. Webflow : script et CSS dans Site settings, Custom code, « Head code ». Calque dans un élément « Embed », en premier dans le Body, dans un composant commun.
3. HTML : script et CSS dans le `<head>` de chaque page, calque en premier dans le `<body>`.

## Version courte

Ajoute cette ligne après `:root` : `:root { --c-monte: 0.3s; --c-ligne: 0.35s; --c-ecart: 0.03s; --c-depart: 0.3s; --c-balayage: 0.5s; --c-fondu: 0.4s; }`. Total : 1,2 s (vu en test : le calque est caché à 1,2 s).

## Contrôles propres à cet écran

1. Image figée à 0 s : fond clair seul, aucune bande sombre en bas de l'écran.
2. Les lignes du logo arrivent de haut en bas, chacune ouverte depuis son centre.
3. Pendant le balayage, le bord de la nappe est flou : aucune ligne droite nette.
4. Au bout du balayage, l'écran est sombre en entier, puis le fondu montre le haut de page sans éclair blanc.
5. `--chargement-balayage` est la couleur du haut de page : la fin du fondu ne montre aucun changement de teinte.
6. Rechargement dans le même onglet : aucun écran.
