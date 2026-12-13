# 1. Les images dépliantes

À voir en vrai : https://segerman.dev/ (ouvrir un projet, puis « Next project »).
Idées de départ : `slide-over.ts` dans https://github.com/codrops/interlude (la page suivante monte par-dessus) et https://github.com/codrops/CoverPageTransition (les textes qui montent ligne par ligne), tous deux de Manoela Ilic (Codrops, MIT). Ils sont écrits avec GSAP : lis-les pour l'idée seulement. Modèle de mouvement : `assets/demo-7-transitions.html`, fonction `depliante`.

## Ce que fait la transition

Le visiteur clique. La nouvelle page monte par en dessous et recouvre l'ancienne, qui monte un peu et s'assombrit. Pendant qu'elle monte, les lignes du titre sortent une à une, et les images se déplient comme des cartes qu'on relève.

À quoi elle sert : un portfolio ou un site riche en images, où l'on passe de projet en projet. La chorégraphie donne envie de voir la suite.

Réglages relevés sur segerman.dev (lus dans son code, site Astro avec Barba, GSAP et Three.js) :
1. La page se dévoile par un masque qui monte, en 1,2 s. Sa largeur passe de 80 % à 100 %. Courbe : `cubic-bezier(0.645, 0.045, 0.355, 1)`.
2. Les lignes de texte montent en 1,2 s. Décalage : 0,09 s entre deux lignes du titre, 0,07 s pour le reste. Courbe : `cubic-bezier(0.215, 0.61, 0.355, 1)`.
3. Les images sont courbées, puis redressées en 1,4 s. Courbe : `cubic-bezier(0.165, 0.84, 0.44, 1)`.

Durée totale : 1,2 s pour la page, environ 2,2 s avec la dernière image.

La courbure de segerman.dev se fait en WebGL (dessin par la carte graphique). Ce skill la remplace par un pli en CSS (`rotateX`, une rotation vers l'arrière) : dis à la personne que c'est une adaptation.

## La page qui monte

Comme la pile de couleurs (fiche 5), avec la transition de vue du navigateur :

```css
/* Idée : segerman.dev ; modèles : codrops/interlude et codrops/CoverPageTransition (Manoela Ilic, MIT) */
@view-transition { navigation: auto; }

.entete { view-transition-name: entete; } /* l'en-tête fixe du site reste en place : mets sa vraie classe */
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; }
::view-transition-old(root) {
  animation: depli-ancienne 1.2s cubic-bezier(0.645, 0.045, 0.355, 1) both;
}
::view-transition-new(root) {
  animation: depli-nouvelle 1.2s cubic-bezier(0.645, 0.045, 0.355, 1) both;
}
@keyframes depli-ancienne { to { transform: translateY(-18%); filter: brightness(0.5); } }
@keyframes depli-nouvelle { from { clip-path: inset(100% 10% 0 10%); } to { clip-path: inset(0 0 0 0); } }
```

## Les lignes et les images, à l'arrivée

Elles s'animent sur la nouvelle page, pendant que la page monte (classe `vt-entree` posée par `pagereveal`, fiche 0, C, point 5) :

1. **Les lignes du titre.** Chaque ligne est dans un cadre qui cache ce qui dépasse (`overflow: hidden`). La ligne part de `translateY(110%)` et monte à 0 en 1,2 s, avec un retard de 0,5 s plus 0,09 s par ligne. Découpe le titre en lignes à la main, ou avec SplitText de GSAP (gratuit) si le site a GSAP.
2. **Les images.** Leur parent a une perspective (`perspective: 1200px`). Chaque image part de `rotateX(-35deg) scaleY(1.25)`, opacité 0, point d'origine en bas (`transform-origin: 50% 100%`), et revient à plat en 1,4 s, avec un retard de 0,6 s plus 0,09 s par image.
3. Seules les images du premier écran s'animent. Les autres arrivent normalement quand on descend.

## Next.js

1. La page qui monte : le CSS ci-dessus sur `::view-transition-old(.page)` et `::view-transition-new(.page)` (fiche 0, C).
2. Les lignes et les images : un composant client qui joue leur animation au montage, après une navigation seulement.
3. Le site utilise `next/image` : anime le cadre de l'image, pas la balise `<img>` elle-même.

## Site classique

1. Le CSS ci-dessus, et le script `pagereveal` dans le `<head>`.
2. Avec swup : la nouvelle page monte en CSS sur les classes de swup (`@swup/parallel-plugin`), et les lignes et les images s'animent dans le hook `page:view`.

## Version courte

Pour un commerce : la page en 0,8 s, les lignes en 0,7 s à partir de 0,3 s, seulement les 2 premières images, en 0,8 s. Total : environ 1,3 s.

## Contrôles propres à cette transition

1. Au ralenti : les lignes et les images ne sont jamais visibles à plat avant leur animation (aucun éclair).
2. Une page sans image ni grand titre : la page monte seule, rien ne casse.
3. Au téléphone : seules 2 ou 3 images s'animent, le mouvement reste fluide.
