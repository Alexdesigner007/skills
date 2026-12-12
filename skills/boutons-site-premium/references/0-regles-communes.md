# 0. Les règles communes aux 11 boutons

Lis cette fiche avant de poser le premier bouton. Elle vaut pour les 11.

## A. Un bouton répond vite et court

Le visiteur doit sentir que son geste a marché. Il ne doit pas attendre la fin d'un spectacle. Réglages de départ de Tint Studio (choix d'atelier, pas une norme) :

| Moment | Durée de départ |
|---|---|
| Réponse au toucher ou au clic (le bouton s'enfonce) | 0,1 à 0,15 s |
| Changement d'état (Copier devient Copié, cœur rempli) | 0,2 à 0,3 s |
| Retour à l'état de repos (Copié redevient Copier) | après 1,5 à 2 s |
| Coche qui se dessine | 0,3 à 0,4 s |
| Ouverture d'un menu ou d'une carte | 0,3 à 0,45 s |
| Fermeture | plus courte que l'ouverture : 0,2 s |
| Tremblement d'erreur | 0,35 s, 4 mouvements qui diminuent : 8, 6, 4, 2 px |

Courbes :
1. Un déplacement : départ vif, arrivée lente : `cubic-bezier(0.22, 1, 0.36, 1)`.
2. Un rebond (ressort : le mouvement dépasse un peu sa place, puis y revient) : `cubic-bezier(0.34, 1.56, 0.64, 1)` en CSS, ou un ressort de Motion (`type: "spring", stiffness: 500, damping: 30`).
3. Jamais `linear` pour un objet qui bouge. `linear` sert seulement à une rotation qui tourne (le rond qui charge) ou à un remplissage qui suit le temps (bouton à maintenir).

Rien ne bouge en continu sans le visiteur. Un bouton bouge parce qu'on l'a touché, ou parce que l'action a réussi ou échoué.

## B. Le bouton dit ce qui se passe, aussi sans les yeux

Un visiteur qui ne voit pas l'écran utilise un lecteur d'écran. L'animation ne lui dit rien.

1. Un vrai `<button>` pour une action sur la page. Un lien `<a>` pour aller vers une autre page. Jamais un `<div>` cliquable. Jamais un `<button>` dans un lien.
2. Un changement d'état se dit en texte : une zone `aria-live="polite"` annonce « Copié », « Réservé ». Elle est dans la page dès le chargement, vide : ajoutée en même temps que son texte, elle n'est souvent pas lue. Un message d'erreur prend `role="alert"`.
3. Un bouton à bascule (cœur, interrupteur) porte son état : `aria-pressed="true"` pour le cœur, `role="switch"` et `aria-checked` pour l'interrupteur.
4. Pendant l'envoi : `aria-disabled="true"` et le clic ignoré. Jamais l'attribut `disabled` : il retire le focus au visiteur qui utilise le clavier.
5. Chaque bouton se fait aussi au clavier : Tab pour l'atteindre, Entrée ou Espace pour l'activer. Le contour de focus reste visible (`:focus-visible`).
6. Un geste spécial (maintenir, glisser) a toujours une autre voie au clavier et pour les gestes difficiles : un appui sur Entrée ou un bouton « Confirmer » simple.

## C. Le respect de la réduction des mouvements

Certains visiteurs ont demandé à leur téléphone ou à leur ordinateur de réduire les mouvements (vertiges, migraines). Le navigateur le dit par `prefers-reduced-motion: reduce`.

1. Avec ce réglage, l'état change quand même : le cœur se remplit, la coche s'affiche, le texte devient « Copié ».
2. Plus de rebond, plus de tremblement, plus d'étincelles : un fondu court (0,15 s) ou rien.
3. Le tremblement d'erreur devient un bord rouge et un message écrit.
4. Un rond qui tourne pendant un envoi devient le texte « Envoi… ».
5. Motion le gère avec `useReducedMotion()` ou `<MotionConfig reducedMotion="user">`. En CSS : `@media (prefers-reduced-motion: reduce)`.

Test : dans Chrome, ouvre les outils de développement, menu ⋮, More tools, Rendering (Rendu), réglage « Emulate CSS media feature prefers-reduced-motion » sur `reduce`. Recharge la page.

## D. Rien qui ralentit le site

Google mesure le temps de réaction à un clic (INP : 200 ms ou moins pour être « bon »). Un bouton mal posé l'abîme.

1. N'anime que `transform` (déplacer, agrandir, tourner) et `opacity` (fondu). Une couleur qui change passe par l'`opacity` d'un calque coloré. Exception permise : `clip-path` pour le remplissage du bouton 7 (il ne refait pas la mise en page). Jamais `width`, `height` ni `background-color` image par image.
2. La réponse visuelle part tout de suite, avant la réponse du serveur. Le cœur se remplit au clic ; l'envoi au serveur suit. Si le serveur refuse, le cœur revient et un message le dit.
3. Pas de bibliothèque d'animation chargée pour un seul bouton. Motion se justifie à partir de 3 boutons animés, ou si le site l'a déjà. Sinon, chaque fiche a une version sans bibliothèque (partie « Site classique »), qui marche aussi dans Next.js.
4. Les étincelles du cœur : 6 à 10 petits éléments, retirés de la page à la fin de l'animation.

## E. Le téléphone

1. Une zone qu'on touche mesure 44 px au moins, même si le bouton dessiné est plus petit (règle d'Apple et niveau AAA de WCAG ; le minimum légal courant, niveau AA, est 24 px).
2. Le survol n'existe pas au doigt. Mets chaque effet de survol sous `@media (hover: hover) and (pointer: fine)`.
3. La réponse au toucher se fait sur `:active` ou sur l'événement `pointerdown`, pas au survol.
4. La vibration (`navigator.vibrate(10)`) marche sur Android, pas sur iPhone (Safari ne la propose pas). Elle reste un bonus, jamais la seule réponse. Elle ne part qu'après un geste du visiteur.
5. Un geste de glisser (bouton 8) ne doit pas faire défiler la page : `touch-action: none` sur la poignée seulement, jamais sur toute la section.

## F. Le code propre

1. Dans Next.js, un bouton qui utilise JavaScript vit dans un composant client (`"use client"` en tête du fichier). La page reste un composant serveur. Un bouton fait en CSS seul n'en a pas besoin.
2. Les minuteries (`setTimeout` du « Copié », remplissage du bouton à maintenir) se nettoient quand le composant disparaît.
3. En tête du fichier du bouton, une ligne de commentaire cite le dépôt d'où vient l'idée ou le code, son créateur et sa licence. Code repris d'un dépôt sous licence MIT ou ISC : garde aussi son fichier de licence à côté (son nom varie : `LICENSE`, `LICENSE.md`, `LICENCE.md`).
4. Ne recopie pas une démo entière. Prends la partie qui fait le bouton choisi, repeins-la aux couleurs du site, garde le texte du site.

## G. Site classique : HTML, WordPress, Webflow

1. La plupart des 11 boutons se font en CSS et en quelques lignes de JavaScript natif, sans bibliothèque. Chaque fiche a une partie « Site classique ».
2. **WordPress.** Le CSS va dans la feuille du thème enfant ou dans le champ CSS du constructeur. Le script se charge par le thème enfant (`functions.php`, `wp_enqueue_script`, en `defer`), seulement sur les pages concernées. Ne modifie jamais le thème parent.
3. **Formulaires d'une extension** (Contact Form 7, WPForms, Elementor Forms) : ne remplace pas leur bouton d'envoi. Habille-le en CSS et écoute leurs événements (exemple : `wpcf7mailsent` pour Contact Form 7) pour montrer la coche.
4. **Webflow** : interactions intégrées pour les boutons 1, 3, 9 ; code personnalisé de la page pour les autres.
