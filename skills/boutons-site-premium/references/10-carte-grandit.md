# 10. La carte qui grandit jusqu'à la page suivante

Dépôts : https://github.com/shuding/next-view-transitions (Shu Ding, MIT) | https://github.com/ibelick/motion-primitives, fichier `components/core/morphing-dialog.tsx` (Julien Thibeaut, MIT)
Guide : documentation Next.js, « View Transitions » (nextjs.org/docs/app/guides/view-transitions). Depuis Next.js 16, la même documentation est aussi dans le projet : `node_modules/next/dist/docs/`.

## Ce que fait le bouton

Le visiteur touche la carte d'un plat. La photo de la carte grandit et glisse jusqu'à devenir la grande photo de la page du plat. Le reste de la page arrive en fondu. Au retour, la photo rentre dans sa carte.

À quoi il sert : le visiteur ne se perd pas en changeant de page. Il garde l'œil sur ce qu'il a choisi, et il continue vers l'achat. Pose-le sur les cartes qui mènent à une page de détail : plats, produits, chambres, réalisations.

Réglage de départ : 0,4 s, courbe `cubic-bezier(0.22, 1, 0.36, 1)`, à l'aller comme au retour (un retour plus court demande les types de transition : `addTransitionType` en React, `:active-view-transition-type()` en CSS).

## Next.js

Deux voies, selon le besoin :

1. **Vraie page suivante (adresse qui change)** : l'API View Transitions du navigateur. La carte et la grande photo portent le même nom (unique par plat : `plat-12`). Lis d'abord la documentation de la version de Next.js du site. Vu en test avec Next.js 16 et React 19 : le composant `<ViewTransition name="plat-12" share="morph">` marche ; avec `default="none"` seul, la photo ne grandit plus. Versions plus anciennes : `next-view-transitions` de Shu Ding branche cette API sur `<Link>`.
   Pièges vus en test : la petite photo et la grande ont les mêmes proportions (sinon un fantôme pâle apparaît pendant le mouvement) ; ajoute `::view-transition { pointer-events: none; }` ; la flèche Retour du navigateur ne joue pas la transition dans Next.js (la page change sans effet : c'est normal).
2. **Fenêtre au-dessus de la page (adresse qui ne change pas)** : `layoutId` de Motion, ou `morphing-dialog` de Motion Primitives. Plus simple, mais la page n'a pas sa propre adresse pour Google.

Pour un commerce, préfère la voie 1 : chaque plat ou produit garde sa page, que Google peut trouver.

## Site classique

1. Site de plusieurs pages : CSS seul. Dans la feuille des deux pages, `@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }` : la réduction des mouvements coupe alors tout. Le même `view-transition-name` sur la photo de la carte cliquée et sur la grande photo.
2. Une liste de beaucoup de cartes : ne nomme que la carte cliquée, au moment du départ (événement `pageswap`), plutôt que les 50 cartes à l'avance.
3. Navigateurs sans cette fonction : la page change normalement. Rien ne casse.

## Contrôles propres à ce bouton

1. Aller par la carte, revenir par le lien « Retour » du site : la photo rentre dans la bonne carte. La flèche du navigateur : la page revient sans erreur, avec ou sans effet.
2. Deux cartes ne portent jamais le même nom de transition sur la même page.
3. Safari et Firefox : la page s'ouvre sans erreur, avec ou sans l'effet.
4. Avec `reduce` : changement de page sans glissement ni fondu.
