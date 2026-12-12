# 1. Le cœur qui éclate

Dépôts : https://github.com/catdad/canvas-confetti (Kiril Vatev, ISC) | idée des particules : https://github.com/magicuidesign/magicui, fichier `apps/www/registry/magicui/cool-mode.tsx` (Magic UI, MIT)
Idée d'origine : le cœur de Twitter refait en CSS (article CSS-Tricks, « Recreating the Twitter Heart Animation »).

## Ce que fait le bouton

Le visiteur touche le cœur. Le cœur se rétrécit un instant, grossit, se remplit de rouge, et 6 à 10 petites étincelles partent autour.

À quoi il sert : le visiteur garde un plat, un produit, une chambre pour plus tard. Il revient, et il achète. Pose-le sur les cartes que le visiteur compare (plats, produits, biens, modèles).

Réglage de départ : écrasé à 80 % en 0,1 s, puis 115 % et retour à 100 % avec un rebond, 0,35 s en tout. Étincelles : 0,4 s, puis retirées de la page.

## Next.js

1. Le cœur est un `<button aria-pressed>` avec une icône SVG et un texte caché (« Ajouter aux favoris »). `aria-pressed` suffit : n'ajoute pas de zone `aria-live`, sinon l'état est annoncé deux fois.
   Le cœur sur une carte qui est un lien : ne mets jamais le `<button>` dans le `<a>`. Pose-le à côté, dans le même cadre, en position absolue par-dessus le coin de la photo.
2. Le rebond : Motion, `whileTap={{ scale: 0.8 }}` et `animate={{ scale: [1, 1.15, 1] }}` quand l'état passe à « aimé ».
3. Les étincelles : appelle `canvas-confetti` avec `particleCount: 8`, `spread: 60`, `origin` placé sur le cœur, `disableForReducedMotion: true` (vu en test : aucune étincelle avec la réduction des mouvements). `cool-mode` de Magic UI sert seulement d'idée : tel quel, il crée des particules tant qu'on appuie (jusqu'à 45, de 15 à 45 px) et ne gère pas la réduction des mouvements.
4. L'état change tout de suite. L'envoi au serveur suit (fiche 0, D, point 2).
5. Retirer un cœur : il se vide sans étincelles, en 0,2 s.
6. Sans compte ni serveur, garde les favoris dans `localStorage`, pour que le cœur de la carte et celui de la page du plat disent la même chose.

## Site classique

1. Un `<button>` avec le SVG du cœur. Une classe `is-liked` posée au clic par 5 lignes de JavaScript.
2. CSS : `@keyframes` pour le rebond sur `transform: scale()`, et les étincelles en pseudo-éléments `::before` et `::after` avec `box-shadow` multiples, comme dans l'article CSS-Tricks.
3. WordPress avec WooCommerce : une extension de liste d'envies a déjà son bouton. Habille-le en CSS, ne le remplace pas.

## Contrôles propres à ce bouton

1. Le lecteur d'écran annonce l'état (`aria-pressed`), une seule fois.
2. Avec `reduce` : le cœur se remplit, sans rebond ni étincelles.
3. 10 clics rapides : l'état final est juste, aucune étincelle ne reste à l'écran.
