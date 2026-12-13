# 6. L'ouverture oblique

À voir en vrai : https://estrela.studio/ (de « Work » à « Services »).
Modèle de départ : https://codepen.io/jh3y/pen/MWzdvwL (Jhey Tompkins, MIT : licence des CodePen publics), ouverture en biais avec `clip-path: polygon`.

## Ce que fait la transition

Le visiteur clique. La nouvelle page descend sur l'ancienne par un bord en biais, comme une lame qui tombe de travers. L'ancienne page s'assombrit dessous. Puis le titre de la nouvelle page arrive flou et devient net en montant.

À quoi elle sert : un site au caractère affirmé (studio, mode, architecture, portfolio). Le biais et le flou font « magazine ».

Réglages relevés sur estrela.studio (lus dans son code, site fait avec Astro, Barba et GSAP) :
1. Durée de l'ouverture : 1 s.
2. Nouvelle page : `clip-path` de `polygon(0 0, 100% 0, 100% 0, 0 -50%)` à `polygon(0 0, 100% 0, 100% 100%, 0 100%)`. Un `polygon` découpe la page selon les coins qu'on donne : ici, le bord du bas descend en biais.
3. Courbe : environ `cubic-bezier(0.496, 0.004, 0, 1)` (le site utilise une courbe GSAP sur mesure).
4. Ancienne page : voile noir de 0 à 70 %.
5. Titre : flou de `2rem` à 0, montée de 30 % de sa hauteur, apparition. Durée 1,2 s, à partir de 0,3 s. Courbe : `cubic-bezier(0.165, 0.84, 0.44, 1)`.

Durée totale : 1,5 s.

## Site classique (CSS seul)

```css
/* Idée : estrela.studio ; technique : codepen.io/jh3y/pen/MWzdvwL (Jhey Tompkins, MIT) */
@view-transition { navigation: auto; }

.entete { view-transition-name: entete; } /* l'en-tête fixe du site reste en place : mets sa vraie classe */
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; }
::view-transition-old(root) {
  animation: oblique-ancienne 1s linear both;
}
::view-transition-new(root) {
  animation: oblique-nouvelle 1s cubic-bezier(0.496, 0.004, 0, 1) both;
}
@keyframes oblique-ancienne {
  to { filter: brightness(0.3); }
}
@keyframes oblique-nouvelle {
  from { clip-path: polygon(0 0, 100% 0, 100% 0, 0 -50%); }
  to { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
}

/* Le titre de la nouvelle page, flou puis net. La classe vt-entree est posée par pagereveal (fiche 0, C, point 5). */
.vt-entree h1 {
  animation: titre-net 1.2s cubic-bezier(0.165, 0.84, 0.44, 1) 0.3s both;
}
@keyframes titre-net {
  from { filter: blur(2rem); opacity: 0; transform: translateY(30%); }
}
```

`linear` est permis pour l'ancienne page : elle ne bouge pas, elle s'assombrit seulement. Retire la classe `vt-entree` après l'animation (`animationend`), pour que le titre ne rejoue pas.

## Next.js

1. Le même CSS sur `::view-transition-old(.page)` et `::view-transition-new(.page)`, et le fondu du reste de la page éteint (fiche 0, partie C, Next.js).
2. Le titre flou : une animation CSS d'entrée sur le `<h1>` de la page, jouée au montage du composant. Elle joue aussi au premier chargement : si la personne ne le veut pas, ne la pose qu'après une navigation (un drapeau dans le composant de lien).

## Version courte

Pour un site de commerce : 0,7 s pour l'ouverture, titre en 0,6 s, flou de `1rem`.

## Contrôles propres à cette transition

1. Au ralenti : le bord en biais descend de gauche à droite, sans trou à droite en fin de course.
2. Le flou ne touche que le titre : au téléphone, le mouvement reste fluide (outil Performance de Chrome, ou à l'œil sur un vrai téléphone).
3. Le titre est lisible à la fin : aucun flou résiduel.
