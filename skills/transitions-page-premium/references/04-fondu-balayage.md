# 4. Le fondu avec balayage

À voir en vrai : https://www.icomat.co.uk/ (de l'accueil à « Tech »).
Idée de départ : `wipe.ts` dans https://github.com/codrops/interlude (Manoela Ilic, MIT), un panneau qui balaie l'écran. Il est écrit avec GSAP : lis-le pour l'idée seulement.

## Ce que fait la transition

Le visiteur clique. L'ancienne page s'efface. Une bande sombre, dégradée sur ses bords, traverse l'écran de bas en haut. La nouvelle page apparaît pendant que la bande passe.

À quoi elle sert : un site sombre, technique, haut de gamme (industrie, technologie, voitures). La bande fait l'effet d'un rideau de lumière, sans couleur vive.

## Les réglages

Relevés sur icomat.co.uk (lus dans son code, site Next.js avec GSAP et Three.js) :
1. Un voile plein écran apparaît en 1,1 s.
2. Puis un dégradé sombre, du noir `#000000` au `#080808`, monte en vague à travers l'écran, en 1,2 à 1,4 s.
3. Le voile disparaît en 0,3 s, après 0,8 s.

La vague d'icomat.co.uk est dessinée en WebGL (dessin par la carte graphique). C'est trop lourd pour ce skill. La version ci-dessous garde le principe en CSS seul : fondu, bande sombre qui balaie, fondu. Dis à la personne que c'est une adaptation.

Réglages de ce skill :
1. Ancienne page : opacité de 1 à 0, en 0,5 s, courbe `cubic-bezier(0.25, 0.46, 0.45, 0.94)`.
2. Bande sombre : traverse l'écran en 1,2 s, courbe `cubic-bezier(0.55, 0.085, 0.68, 0.53)`.
3. Nouvelle page : opacité de 0 à 1, en 0,6 s, à partir de 0,55 s.

Durée totale : 1,2 s. On ne voit jamais deux pages nettes en même temps : entre les deux fondus, la bande couvre l'écran.

## Site classique (CSS seul)

Testé le 13 décembre 2026 dans Chrome 159, au ralenti : la bande monte entre les deux fondus, l'en-tête reste en place.

```css
/* Idée : icomat.co.uk ; principe du balayage : codrops/interlude wipe.ts (Manoela Ilic, MIT). Réécrit en CSS seul. */
@view-transition { navigation: auto; }

.entete { view-transition-name: entete; } /* l'en-tête fixe du site reste en place */

/* La bande : un dégradé trois fois plus haut que l'écran, qui glisse de bas en haut.
   Ses deux bords prennent la couleur de fond du site. */
::view-transition {
  background: linear-gradient(180deg, #f6f1e9 0%, #080808 40%, #080808 60%, #f6f1e9 100%);
  background-size: 100% 300%;
  animation: balayage 1.2s cubic-bezier(0.55, 0.085, 0.68, 0.53) both;
}
::view-transition-group(root) { animation-duration: 1.2s; }
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; }
::view-transition-old(root) {
  animation: fondu-sortie 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}
::view-transition-new(root) {
  animation: fondu-entree 0.6s cubic-bezier(0.445, 0.05, 0.55, 0.95) 0.55s both;
}
@keyframes balayage { from { background-position: 50% 100%; } to { background-position: 50% 0%; } }
@keyframes fondu-sortie { to { opacity: 0; } }
@keyframes fondu-entree { from { opacity: 0; } }
```

Remplace `#f6f1e9` par la couleur de fond du site.

## Next.js

1. Le même CSS, avec `<ViewTransition default="page">` autour du contenu de chaque page (fiche 0, partie C).
2. Avec `<ViewTransition>`, la bande se pose sur `::view-transition` comme ci-dessus, et les fondus sur `::view-transition-old(.page)` et `::view-transition-new(.page)`.
3. Éteins aussi le fondu par défaut du reste de la page (fiche 0, partie C, Next.js, point 4).

## Version courte

Pour un commerce : ancienne page en 0,3 s, bande en 0,8 s, nouvelle page en 0,4 s à partir de 0,35 s. Total : 0,8 s.

## Contrôles propres à cette transition

1. Au ralenti : on ne voit jamais deux pages nettes en même temps.
2. La bande n'a pas de bord dur : ses bords se fondent dans la couleur de fond du site.
3. Avec la réduction des mouvements : la page change sans fondu ni bande.
