# 5. La pile de couleurs

À voir en vrai : https://mindmarket.com/ (de l'accueil à « Sectors »).
Idée de départ : `stack.ts` dans https://github.com/codrops/interlude (Manoela Ilic, MIT). Il est écrit avec GSAP : lis-le pour l'idée seulement, le CSS ci-dessous suffit.

## Ce que fait la transition

Le visiteur clique. L'ancienne page descend un peu, rétrécit à 90 % et pâlit. En même temps, la nouvelle page monte par le bas et se pose par-dessus, comme une feuille posée sur une pile.

À quoi elle sert : le visiteur sent qu'il avance, page après page, sans perdre la précédente de vue. C'est le choix le plus sûr pour presque tous les sites : court, lisible, sans calque.

Réglages relevés sur mindmarket.com (lus dans son CSS, site fait avec Astro et swup) :
1. Durée : 0,75 s. Courbe : `cubic-bezier(0.5, 0, 0, 1)`.
2. Ancienne page : `scale(0.9) translateY(10vh)`, opacité 0,5. Elle rétrécit autour du centre de l'écran visible.
3. Nouvelle page : de `translateY(110vh)` à 0.
4. Fond derrière la pile : `#fbfbf0`.

Le site écrit `svh` (hauteur de l'écran sans la barre d'adresse du téléphone). Ce skill écrit `vh` : la différence ne se voit pas pendant 0,75 s. Le nom « pile de couleurs » vient de nous : chaque page de mindmarket.com a sa couleur vive, et elles s'empilent.

## Site classique (CSS seul)

```css
/* Idée : mindmarket.com ; modèle : codrops/interlude stack.ts (Manoela Ilic, MIT) */
@view-transition { navigation: auto; }

.entete { view-transition-name: entete; } /* l'en-tête fixe du site reste en place : mets sa vraie classe */
::view-transition { background: #e8dfd1; } /* la couleur derrière la pile : un ton du site plus soutenu que le fond des pages, sinon les coins de la page qui recule ne se voient pas */
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; }

::view-transition-old(root) {
  animation: pile-ancienne 0.75s cubic-bezier(0.5, 0, 0, 1) both;
  transform-origin: 50% 50%;
}
::view-transition-new(root) {
  animation: pile-nouvelle 0.75s cubic-bezier(0.5, 0, 0, 1) both;
}
@keyframes pile-ancienne {
  to { transform: translateY(10vh) scale(0.9); opacity: 0.5; }
}
@keyframes pile-nouvelle {
  from { transform: translateY(110vh); }
}
```

Le navigateur fait d'office un fondu entre les deux images, et il les mélange (`mix-blend-mode: plus-lighter`). Les animations ci-dessus remplacent le fondu, et `mix-blend-mode: normal` pose la nouvelle page sur l'ancienne sans mélange.

Testé le 13 décembre 2026 sur un site de 3 pages, dans Chrome 159 et WebKit 27.2 : la pile joue à chaque clic et au bouton Précédent.

Au bouton Précédent, la page monte aussi par le bas. Pour qu'elle descende, voir la fiche 0, partie C, « Le sens du retour ».

**Avec swup**, comme mindmarket.com : swup et son extension `@swup/parallel-plugin` gardent les deux pages dans la page pendant le mouvement. Les deux mouvements se font alors en CSS sur les classes que swup pose (`is-previous-container`, `is-next-container`).

## Next.js

Le même CSS, sur `::view-transition-old(.page)` et `::view-transition-new(.page)`, et le fondu du reste de la page éteint (fiche 0, partie C, Next.js).

## Contrôles propres à cette transition

1. La page n'était pas en haut au moment du clic (on avait défilé) : l'ancienne page recule depuis l'endroit visible, sans sauter en haut.
2. La nouvelle page a un fond opaque : sinon, l'ancienne se voit à travers.
3. Les coins de l'ancienne page qui rétrécit : on voit la couleur derrière la pile, pas du blanc.
