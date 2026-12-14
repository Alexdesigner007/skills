# 3. Le rideau qui monte

À voir en vrai : https://111w57.com (premier chargement, dans un onglet de navigation privée neuf).
Idée d'origine et crédits : aucun dépôt cité : code écrit de zéro. Le site le fait avec GSAP ; ici, du CSS seul.

## Ce que fait l'écran

1. Le visiteur voit un aplat de la couleur de la marque.
2. Le logo apparaît au centre, en fondu.
3. L'aplat monte d'un bloc et emporte le logo. Son bord du bas découvre la photo du haut de page.
4. La photo arrive un peu agrandie, puis reprend sa taille.
5. Le titre monte ligne par ligne, après le rideau.

À quoi il sert : une entrée calme et chère, comme une porte qu'on ouvre. Il va à l'immobilier de prestige, à l'hôtel, à l'architecte, au restaurant gastronomique, à toute marque qui a une belle photo en haut de page.

## Les réglages

Relevés le 14 décembre 2026, lus dans le composant `Preload` de 111w57.com (fichier `/_nuxt/b997cr2Z.js`, GSAP), puis mesurés dans Chrome (fenêtre de 1 440 × 900 px, une position relevée à chaque image).

1. Couleur de l'aplat : `#7c7262` (lu dans la feuille de style, classe `bg-brown`).
2. Logo : opacité de 0 à 1 en 0,5 s, courbe GSAP `power1` (`cubic-bezier(0.5, 1, 0.89, 1)`).
3. Deux petits mots (« Endless », « Horizons ») montent de leur cache en 1,5 s, à 0,2 s d'écart, courbe `cubic-bezier(0.16, 1, 0.3, 1)` (courbe maison du site, lue telle quelle).
4. Rideau : départ à 1,7 s, montée de 100 % en 1,5 s, courbe GSAP `expo.inOut` (`cubic-bezier(0.87, 0, 0.13, 1)`). Mesuré : départ à 3,1 s après l'ouverture de la page, fin à 4,6 s.
5. Photo du haut de page : de `scale(1.5)` à 1 en 2,5 s, au départ du rideau, courbe GSAP `power3` (`cubic-bezier(0.25, 1, 0.5, 1)`). Mesuré : la photo passe de 1 350 px à 900 px de haut.
6. Titre : chaque mot monte de son cache 1 s après le départ du rideau, en 1,5 s, à 0,1 s d'écart.

Durée totale relevée : 3,2 s après l'évènement `load`, soit 4,6 s après l'ouverture de la page (mesuré). Le site attend `load` : on ne l'imite pas (fiche 0, partie A, point 5). Notre code dure 3,2 s depuis la première image.

Deux changements par rapport au site :
1. Sur le site, le logo glisse vers le logo du haut de page, mesuré en JavaScript. Ici, le logo monte avec le rideau : aucun calcul.
2. Les deux petits mots ne sont pas repris : le logo seul suffit.

## Le code

Testé dans Chrome à 1 440 × 900 px et à 390 × 844 px : page d'essai, images figées à 0 ; 0,4 ; 1,7 ; 2,3 ; 2,7 ; 3,2 s.

Dans le `<head>`, avant tout autre script : le script de la fiche 0, partie B, tel quel.

```html
<!-- Premier élément du <body> -->
<div id="chargement" aria-hidden="true">
  <div class="chargement-logo"><!-- le logo en SVG --></div>
</div>
```

```css
/* 3. Le rideau qui monte : idée relevée sur 111w57.com, code écrit de zéro. */
:root {
  --chargement-fond: #7c7262;
  --chargement-encre: #ffffff;
  --k: 1;
  --c-logo: 0.5s;
  --c-depart: 1.7s;
  --c-montee: 1.5s;
  --c-titre: 1s;
  --c-zoom: 1.5;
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
  color: var(--chargement-encre);
  animation: chargement-monte calc(var(--c-montee) * var(--k)) cubic-bezier(0.87, 0, 0.13, 1) calc(var(--c-depart) * var(--k)) both;
}
html.avec-chargement .chargement-logo {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  animation: chargement-logo calc(var(--c-logo) * var(--k)) cubic-bezier(0.5, 1, 0.89, 1) both;
}
.chargement-logo svg { width: min(22.5rem, 40vw); height: auto; }
@keyframes chargement-logo { from { opacity: 0; } }
@keyframes chargement-monte { to { transform: translateY(-100%); visibility: hidden; } }

/* Le haut de page : la photo et le titre (chaque ligne dans un cache en overflow: hidden) */
html.avec-chargement .haut-image {
  animation: haut-zoom calc(2.5s * var(--k)) cubic-bezier(0.25, 1, 0.5, 1) calc(var(--c-depart) * var(--k)) both;
}
html.avec-chargement .haut-titre .ligne {
  animation: haut-ligne calc(1.5s * var(--k)) cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: calc((var(--c-depart) + var(--c-titre) + var(--i, 0) * 0.1s) * var(--k));
}
@keyframes haut-zoom { from { transform: scale(var(--c-zoom)); } }
@keyframes haut-ligne { from { transform: translateY(100%); } }

@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
```

La photo du haut de page porte la classe `haut-image` dans un cadre en `overflow: hidden`. Chaque ligne du titre est un `<span class="ligne" style="--i:0">` dans un `<span>` en `display: block; overflow: hidden`.

## Next.js

1. Pose le `<script>` dans `app/layout.tsx`, dans `<head>`, avec `dangerouslySetInnerHTML`. N'utilise pas `next/script` : il charge trop tard.
2. Pose le calque en premier enfant de `<body>`, avant `{children}`.
3. Ajoute `suppressHydrationWarning` sur `<html>` : le script change sa classe avant React.
4. Colle le CSS dans `app/globals.css`, importé par le layout.

## Site classique

1. WordPress : colle le script et le CSS dans `<style>` par l'extension WPCode, emplacement « En-tête ». Colle le calque dans l'emplacement « Après l'ouverture du body ».
2. Webflow : colle le script et le CSS dans Site settings, Custom code, « Head code ». Pose le calque dans un élément « Embed », en premier dans le Body, dans un composant commun à toutes les pages.
3. HTML : script et CSS dans le `<head>` de chaque page, calque en premier dans le `<body>`.

## Version courte

Ajoute cette ligne après `:root` : `:root { --c-logo: 0.3s; --c-depart: 0.3s; --c-montee: 0.9s; --c-titre: 0.4s; --c-zoom: 1.15; }`. Total : 1,2 s (vu en test : le calque est caché à 1,2 s). Le zoom de 1,5 est trop fort en 1,2 s : 1,15 suffit.

## Contrôles propres à cet écran

1. Image figée à 0 s : l'aplat couvre tout l'écran, aucune photo visible.
2. Le logo est blanc et net sur l'aplat (SVG, pas une petite image agrandie).
3. Le bord du rideau reste droit pendant la montée, sans bande blanche en bas au téléphone.
4. La photo du haut de page finit à sa taille, sans saut à la fin du zoom.
5. Le titre arrive après que le rideau a passé sa ligne, jamais derrière le rideau.
6. Rechargement dans le même onglet : aucun rideau.
