# 3. L'interrupteur qui rebondit

Dépôt : https://github.com/kokonut-labs/kokonutui, fichier `components/kokonutui/switch-button.tsx` (Kokonut UI, MIT)
Pour comprendre le ressort : Josh Comeau, « A friendly introduction to spring physics » (joshwcomeau.com).

## Ce que fait le bouton

Le visiteur touche l'interrupteur. La pastille glisse, dépasse un peu sa place, et revient. Le fond change de couleur en même temps.

À quoi il sert : le visiteur règle son choix sans hésiter (sans gluten, livraison ou à emporter, prix mensuel ou annuel). Le rebond lui dit que c'est pris. Pose-le sur un choix à deux positions, jamais pour envoyer un formulaire.

Réglage de départ : ressort `stiffness: 500, damping: 30` (Motion). En CSS : 0,3 s avec `cubic-bezier(0.34, 1.56, 0.64, 1)`. Le fond change de couleur en 0,2 s, sans rebond (un ressort sur une couleur n'a pas de sens).

## Next.js

1. Un `<button role="switch" aria-checked>` avec son étiquette, ou un vrai `<input type="checkbox">` caché et dessiné.
2. La pastille : Motion, `layout` et `transition={{ type: "spring", stiffness: 500, damping: 30 }}`. Ouvre `switch-button` de Kokonut UI pour la mise en place.
3. Le changement agit tout de suite sur la page (le prix passe en annuel). Le visiteur ne clique sur rien d'autre.

## Site classique

1. Un `<input type="checkbox" role="switch">` et son `<label>`. Le rond est un pseudo-élément.
2. CSS : `transform: translateX()` sur le rond, avec la courbe à rebond. La couleur du fond change par l'`opacity` d'un calque coloré posé dessous.
3. Bonus à tester : Safari accepte `<input type="checkbox" switch>`, un interrupteur natif. Hypothèse : il donne la petite vibration de l'iPhone. Test : un iPhone récent.

## Contrôles propres à ce bouton

1. Espace bascule l'interrupteur au clavier.
2. Le lecteur d'écran dit « activé » ou « désactivé ».
3. Avec `reduce` : la pastille change de côté sans rebond.
4. La zone touchée mesure 44 px de haut, même si l'interrupteur dessiné en fait 28.
