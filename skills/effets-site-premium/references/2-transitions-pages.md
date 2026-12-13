# 2. Transitions entre pages

Dépôts :
1. Site classique : https://github.com/swup/swup. Créateurs : Georgy Marchuk, Philipp Daun, Rasso Hilber. Licence : MIT.
2. Next.js (App Router) : le composant `<ViewTransition>` de React, doc https://nextjs.org/docs/app/guides/view-transitions.
3. Le plus léger, sans bibliothèque : la règle CSS `@view-transition` du navigateur, doc https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition.

Démo : https://swup.js.org (le site de swup change de page avec l'effet).

Écarté : Barba (barbajs/barba), sans mise à jour depuis août 2024.

## Ce que fait l'effet

Au clic sur un lien, l'ancienne page s'efface en fondu et la nouvelle arrive. Un élément commun (le logo, la photo d'une carte) peut glisser de sa place dans la première page à sa place dans la seconde.

À quoi il sert : le visiteur ne se sent pas perdu. Le site paraît d'un seul tenant, comme une application. Une seule transition pour tout le site. Une transition qui change à chaque page se remarque et fatigue.

Réglage de départ : fondu de 0,3 s. Un glissement de l'élément commun de 0,4 à 0,5 s.

## Next.js : `<ViewTransition>`

swup ne convient pas à Next.js. swup est fait pour les sites rendus par le serveur, page par page. Next.js gère déjà le passage d'une page à l'autre ; deux systèmes se battraient pour la même navigation.

1. Lis la version de `next` et de `react` dans `package.json`.
2. Next.js 16.3 ou plus, avec l'App Router (dossier `app/`) : `<ViewTransition>` s'importe depuis `react` et marche sans réglage dans `next.config`. L'App Router utilise le React livré avec Next.js : ne mets pas React à jour pour cet effet. Suis le guide officiel de Next.js (adresse plus haut).
3. Version plus ancienne : lis la page « viewTransition » de la doc de cette version de Next.js. De la 15.2 à la 16.2, un réglage expérimental (`experimental.viewTransition`) était nécessaire. Ne monte pas la version de Next.js sans l'accord de la personne.
   Pages Router (dossier `pages/` seul) : `<ViewTransition>` ne joue pas, et la règle CSS du site classique ne joue qu'au rechargement complet. Écarte l'effet et dis pourquoi en une phrase.
4. Entoure le contenu de chaque page avec `<ViewTransition>`, dans chaque `page.tsx`, pas dans le gabarit commun (`layout`). Le gabarit reste en place d'une page à l'autre : l'animation n'y joue pas (guide de Next.js).
5. Les liens `<Link>` déclenchent l'animation. Les boutons Précédent et Suivant du navigateur ne la déclenchent pas : c'est normal.
6. Ajoute `::view-transition { pointer-events: none; }` : sinon un clic pendant la transition se perd (guide de Next.js).
7. Écris toi-même la règle de réduction des mouvements. Ni React ni Next.js ne la posent d'office. Sous `@media (prefers-reduced-motion: reduce)`, coupe l'animation des pseudo-éléments `::view-transition-*`.

## Site classique

Commence par le plus léger.

1. **Sans bibliothèque.** Ajoute `@view-transition { navigation: auto; }` dans la feuille de style commune à toutes les pages. Les deux pages doivent avoir cette règle et rester sur le même domaine. Règle la durée sur les pseudo-éléments `::view-transition-old(root)` et `::view-transition-new(root)` (0,3 s). Sous `@media (prefers-reduced-motion: reduce)`, coupe leur animation. Navigateurs (MDN, décembre 2026) : Chrome 126 et plus, Edge, Safari 18.2 et plus, Firefox 162 et plus. Un navigateur plus ancien change de page normalement, sans animation.
2. **Avec swup**, si la personne veut plus : un élément qui glisse d'une page à l'autre réglé finement, une barre de chargement, le préchargement des pages au survol.
   1. Installe `swup` (npm ou balise script, voir le README).
   2. Marque la zone qui change d'une page à l'autre (le conteneur principal). L'en-tête et le pied restent en place.
   3. Ajoute l'extension `@swup/a11y-plugin`. Elle respecte la réduction des mouvements et annonce la nouvelle page aux lecteurs d'écran.
   4. Relance les scripts de la page après chaque changement de page (formulaires, carrousels, compteurs). swup ne recharge pas la page : un script lancé au chargement ne se relance pas seul. Le README explique les « hooks » (points d'accroche) pour le faire.
3. **WordPress** : une extension qui mélange ses propres scripts à chaque page (formulaire, panier, réservation) se casse souvent avec swup. Dans ce cas, garde la règle CSS sans bibliothèque.

## Contrôles propres à cet effet

1. Passe d'une page à l'autre par le menu, 5 fois de suite, vite : aucune page blanche, aucun effet en double.
2. Bouton Précédent : la page revient, au bon endroit du défilement.
3. Après un changement de page, le formulaire, le carrousel et le menu du téléphone marchent encore.
4. Avec `reduce` : changement de page sans glissement.
