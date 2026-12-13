# 0. Les règles communes à tous les effets

Lis cette fiche avant de poser le premier effet. Elle vaut pour les 7.

## A. Un effet subtil

Le visiteur doit sentir l'effet, pas le regarder. Réglages de départ de Tint Studio (choix d'atelier, pas une norme) :

| Réglage | Valeur de départ |
|---|---|
| Survol d'un bouton ou d'un lien | 0,25 à 0,35 s |
| Apparition d'un bloc au défilement | 0,4 à 0,6 s, déplacement de 16 à 24 px |
| Ouverture d'un bloc (menu, accordéon) | 0,3 à 0,5 s |
| Changement de couleur | courbe douce et symétrique (`ease-in-out`), jamais un départ sec |
| Courbe d'un déplacement | départ vif, arrivée lente : `cubic-bezier(0.22, 1, 0.36, 1)` |
| Parallaxe | l'image dépasse son cadre de 5 % en haut et en bas ; sa course totale fait 10 % du cadre (de +5 % à -5 %) ; le texte ne bouge pas (détail : fiche 3) |

Deux sortes d'effets :
1. **Les apparitions** (effet 4) jouent une fois. Un bloc déjà apparu ne disparaît pas quand on remonte.
2. **Les effets liés au défilement** (effets 1, 3, 6) suivent la page dans les deux sens : ils reculent quand on remonte. C'est normal. Une photo peut arriver du fond ou du bas de l'écran ; une fois à sa place, elle y reste visible et entière tant qu'on la regarde.

Rien ne bouge en continu sans le visiteur. Un reflet ou une pulsation joue au survol, ou passe une à deux fois quand le bouton arrive à l'écran, puis s'arrête.

## B. Le respect de la réduction des mouvements

Certains visiteurs ont demandé à leur téléphone ou à leur ordinateur de réduire les mouvements (vertiges, migraines, mal des transports). Le navigateur le dit par `prefers-reduced-motion: reduce`.

1. Avec ce réglage, le contenu s'affiche quand même. Il apparaît sans glisser : un fondu court, ou rien.
2. Le défilement redevient normal : pas de défilement doux, pas de parallaxe.
3. Les bibliothèques ne le font pas toutes seules. Chaque fiche dit si c'est géré ou à faire.
4. Tout mouvement qui dure plus de 5 s a un bouton Pause, ou s'arrête seul.

Test : dans Chrome, ouvre les outils de développement, menu Rendering (Rendu), réglage « Emulate CSS media feature prefers-reduced-motion » sur `reduce`. Recharge la page.

## C. Rien qui ralentit le site

Google mesure trois temps (Core Web Vitals). Un effet mal posé les abîme.

| Mesure | Ce qu'elle dit | Seuil « bon » (Google) | Comment un effet l'abîme |
|---|---|---|---|
| LCP | Le temps d'affichage du plus gros bloc du haut de page | 2,5 s ou moins | Un fondu sur la grande photo ou le titre du haut retarde cet affichage |
| CLS | La page qui saute pendant le chargement | 0,1 ou moins | Un bloc qui change de taille, une image sans `width` ni `height` |
| INP | Le temps de réaction à un clic | 200 ms ou moins | Un calcul lourd à chaque défilement ou à chaque mouvement de souris |

Règles qui en découlent :

1. N'anime que `transform` (déplacer, agrandir, tourner) et `opacity` (fondu). N'anime jamais `width`, `height`, `top`, `left`, `margin` : le navigateur recalcule toute la page à chaque image.
2. N'anime pas le haut de page à l'ouverture (grande photo, titre principal).
3. Charge une bibliothèque seulement sur la page qui s'en sert. Exception : ce qui sert à tout le site (fondu entre les pages, défilement doux) va dans le gabarit commun. Le curseur va seulement sur les pages qui ont des cartes cliquables. Dans Next.js, un effet lourd (WebGL, canvas) se charge par `dynamic(() => import(...), { ssr: false })`, depuis un composant client.
4. Pas de défilement doux sans une raison dite à la personne : il change le défilement de tout le site. S'il y en a un, il est unique : Lenis, ou ScrollSmoother de GSAP, jamais les deux. Les démos Codrops créent chacune le leur : sors-le dans un seul fichier commun.
5. Une démo qui cache toute la page jusqu'au chargement des images (classe `loading` sur `<body>`) : retire cette attente. Elle retarde l'affichage du haut de page. Si l'effet change la taille d'un bloc en démarrant, pose cette taille finale en CSS dès le départ : sinon la page saute (CLS).
6. Une feuille de style d'une bibliothèque (exemple : `lenis.css`, 26 lignes) se copie dans la feuille du site. Chargée depuis un CDN dans le `<head>`, elle bloque l'affichage : mesuré dans un test de ce skill, l'affichage principal (LCP) est passé de 0,9 s à 1,4 s.
7. Le texte de la page existe dans le code reçu, avant tout JavaScript, et il se lit sans JavaScript. Un effet le fait apparaître ; il ne le fabrique pas.

## D. Le téléphone

1. Le survol n'existe pas au doigt. Mets chaque effet de survol sous `@media (hover: hover) and (pointer: fine)`. Sinon, l'effet reste collé après un toucher. Avec Tailwind 4, la variante `hover:` est déjà sous `@media (hover: hover)`, sans `pointer: fine` : c'est suffisant, rien à ajouter.
2. Aucune information visible seulement au survol. Le texte « Voir le projet » d'un curseur doit aussi exister autrement (titre, flèche, bouton).
3. Une zone qu'on touche mesure 44 px au moins.
4. Moins d'effets au téléphone qu'à l'ordinateur. Un effet WebGL qui saccade au téléphone se coupe sous 768 px.

## E. Le code propre

1. Dans Next.js, un effet qui utilise JavaScript vit dans un composant client (`"use client"` en tête du fichier). La page reste un composant serveur. Un effet fait en CSS seul n'en a pas besoin.
2. Tout ce qu'un effet crée (écouteurs, animations, curseur, défilement doux) se détruit quand le composant disparaît. Sinon, l'effet se double à chaque changement de page.
3. En tête du fichier de l'effet, une ligne de commentaire cite le dépôt, son créateur et sa licence. Code repris d'un dépôt : garde aussi son fichier de licence à côté (`LICENSE` ou `LICENSE.md`, licence MIT).
4. Ne recopie pas une démo entière. Prends la partie qui fait l'effet choisi.
5. Une bibliothèque déjà chargée (GSAP, Lenis, Motion) se réutilise : jamais deux fois sur la même page.

## F. Site classique : WordPress et Webflow

1. **WordPress.** Charge chaque script par le thème enfant (`functions.php`), avec `wp_enqueue_script` : la bibliothèque d'abord, puis le script de l'effet qui la nomme dans ses dépendances, en `defer` (argument `array( 'strategy' => 'defer' )`, WordPress 6.3 et plus ; avant la 6.3, le filtre `script_loader_tag` ajoute `defer`), et seulement sur les pages concernées (test `is_front_page()`, `is_page()`). Sans thème enfant, une extension d'insertion de code fait le même travail. Ne modifie jamais le thème parent : sa mise à jour effacerait tout.
2. **Extensions de cache** (WP Rocket, LiteSpeed Cache, Autoptimize) : elles regroupent ou retardent les scripts, et cassent parfois leur ordre (bibliothèque, puis effet). Après la pose, vide le cache et vérifie la page en navigation privée. Si l'effet ne part pas, exclus ses scripts du regroupement.
3. **Elementor** a ses propres effets (« Motion Effects », défilement doux). Ne les mélange pas avec Lenis ou GSAP sur le même bloc. Les attributs personnalisés d'un élément demandent Elementor Pro : sans lui, mets une classe CSS sur l'élément et vise cette classe dans le script.
4. **Webflow** : scripts dans le code personnalisé de la page, pas du site entier. Ses interactions intégrées suffisent souvent pour les effets 4 et 7.
