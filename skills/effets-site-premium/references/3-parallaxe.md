# 3. Parallaxe léger

Dépôts :
1. https://github.com/darkroomengineering/lenis : le défilement doux. Créateur : darkroom.engineering. Licence : MIT.
2. https://gsap.com/docs/v3/Plugins/ScrollTrigger/ : ScrollTrigger de GSAP, qui relie une animation au défilement. Créateur : GSAP (GreenSock, aujourd'hui chez Webflow). Licence : « Standard No Charge » de GSAP, gratuite, usage commercial compris, extensions comprises depuis 2025 (https://gsap.com/standard-license). Ce n'est pas une licence MIT. Elle interdit surtout deux choses : s'en servir pour un outil d'animation sans code qui concurrence Webflow, et retirer les mentions de GSAP du code.

Démo : https://lenis.darkroom.engineering (le site de Lenis défile avec lui).

## Ce que fait l'effet

Pendant le défilement, la photo bouge un peu moins vite que le texte. On sent de la profondeur, comme en regardant par la fenêtre d'un train : le paysage loin glisse moins vite que les poteaux.

À quoi il sert : donner envie d'être dans le lieu ou de tenir le produit. Il se pose sur la grande photo du lieu (salle, chambre, atelier) ou du produit. Si c'est la photo du haut de page, elle s'affiche d'abord à sa place, sans fondu ; le mouvement commence au premier défilement. Jamais sur le texte : un texte qui bouge se lit mal.

Réglage de départ :
1. L'image mesure 110 % de la hauteur de son cadre : elle dépasse de 5 % en haut et de 5 % en bas.
2. Photo plus bas dans la page : pendant que le cadre traverse l'écran (de son entrée par le bas à sa sortie par le haut), l'image passe de +5 % à -5 % du cadre. Jamais plus : au-delà, une bande vide apparaît.
3. Photo du haut de page : elle est déjà à l'écran à l'ouverture. Elle part de 0 et descend jusqu'à +5 % du cadre pendant que le cadre sort par le haut (début : haut du cadre en haut de l'écran ; fin : bas du cadre en haut de l'écran). À l'ouverture, elle est donc à sa place.
4. Attention au calcul : un `translateY` en % se calcule sur l'image (110 % du cadre), pas sur le cadre. 5 % du cadre = 4,545 % de l'image. Le plus sûr : écrire le déplacement en `vh` ou en pixels calculés sur le cadre.
5. Une image en `object-fit: cover` plus haute que son cadre perd aussi un peu sur les côtés. Ne mets ni texte ni légende dans l'image.
6. Matière : la photo fait au moins 1 600 px de large. Plus petite, agrandie de 10 %, elle devient floue. Sinon, écarte la parallaxe et dis pourquoi. Mode conseil : lis la taille dans l'adresse de l'image (exemple : `-768x512.jpg`) ; sans indice, pose l'effet sous condition, écrite en tête de la demande.

## Lenis : le défilement doux, en option

Lenis lisse le défilement. ScrollTrigger reçoit alors un mouvement régulier, et la parallaxe ne tremble pas. Mais Lenis change le défilement de tout le site, au trackpad et à la molette. Propose-le, dis ce qu'il change, et pose-le seulement avec l'accord de la personne. Sans lui, la parallaxe marche aussi, un peu moins lisse. Mode conseil : la demande se fait sans Lenis ; ajoute en fin de demande une option « si le client accepte le défilement doux ».

1. Installe `lenis` et importe sa feuille `lenis/dist/lenis.css`.
2. Active les ancres (`anchors: true`) : sinon les liens vers une section de la page ne marchent plus. Menu fixe en haut de l'écran : `anchors: { offset: -<hauteur du menu en px> }`, sinon le menu couvre le titre de la section.
3. Qui fait tourner Lenis : sur une page sans GSAP, `autoRaf: true` (sinon la page ne défile plus du tout : `autoRaf` vaut `false` par défaut). Sur une page avec GSAP, `autoRaf: false` et la boucle de GSAP. Un seul fichier commun peut tester `window.gsap` pour choisir.
4. Une zone qui défile à l'intérieur de la page (menu du téléphone, fenêtre, carte) prend l'attribut `data-lenis-prevent`.
5. La réduction des mouvements est gérée d'office (`respectReducedMotion`, actif par défaut). Ne la coupe pas.
6. Pièges connus (README et tickets du dépôt) : pas d'accrochage CSS au défilement (`scroll-snap`), sauf avec `lenis/snap` ; Lenis ne défile pas au-dessus d'une `iframe` (carte, vidéo YouTube) ; Safari limite à 60 images par seconde.
7. Lenis sert à tout le site : il va dans le gabarit commun, sur toutes les pages (fiche 0, C). GSAP et la parallaxe restent sur leurs pages.
8. Lenis annule un défilement lancé par un script (`window.scrollTo`, retour en haut, passage au premier champ en erreur). Ces scripts passent par `lenis.scrollTo`.
9. Site classique : copie le contenu de `lenis.css` dans la feuille du site. Ne la charge pas depuis un CDN dans le `<head>` (fiche 0, C).

## Next.js

Le site a déjà Motion (`motion` ou `framer-motion`), ou Motion arrive avec l'effet 4 dans la même séance : fais la parallaxe avec Motion (`useScroll` et `useTransform`, doc https://motion.dev/docs/react-scroll-animations). N'ajoute pas GSAP pour un seul effet. Les réglages et les contrôles de cette fiche restent les mêmes.
1. Réduction des mouvements : lis `useReducedMotion()`, mais garde toujours `style={{ y }}` sur l'image. Avec la réduction, donne à `useTransform` une plage nulle (`["0%", "0%"]`). Un `style` qui change selon la réduction crée une erreur d'hydratation (le HTML du serveur diffère de celui du navigateur).
2. Avec Lenis : pose `<ReactLenis root options={{ anchors: true }} />` dans le gabarit commun. Il n'y a rien à relier : Motion lit le défilement de la page.

Sinon, avec GSAP :

1. Installe `gsap` et `@gsap/react`, et `lenis` si la personne veut le défilement doux.
2. Avec Lenis : pose `<ReactLenis root />` (import depuis `lenis/react`) une seule fois, dans le gabarit commun.
3. Avec Lenis seulement : relie Lenis à GSAP. Combine deux pages du dépôt de Lenis : la partie « GSAP integration » de `packages/react/README.md` (Lenis tourne dans la boucle de GSAP, `autoRaf: false`), et la partie « GSAP ScrollTrigger » du README principal (Lenis prévient ScrollTrigger à chaque défilement). La première oublie ce second point.
4. Crée un composant client pour l'image en parallaxe. Dans `useGSAP` (de `@gsap/react`), relie un déplacement vertical de l'image au passage de son cadre à l'écran, avec `scrub: true` (l'image suit la molette pas à pas, au lieu de jouer une animation à elle).
5. Réduction des mouvements : GSAP ne la gère pas. Utilise `gsap.matchMedia()` avec `(prefers-reduced-motion: no-preference)` : la parallaxe n'existe que dans ce cas.
6. L'image garde `next/image`, avec sa taille. Si c'est la grande photo du haut de page, garde `priority` et ne la cache pas au départ.

## Site classique

1. Charge GSAP, ScrollTrigger et, si la personne l'a accepté, Lenis. Adresses fixées, vérifiées le 12 décembre 2026 :
   1. `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`
   2. `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js`
   3. `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js`
   Charge-les avec `defer`, dans cet ordre, avant le script de l'effet.
2. Si Lenis est là, relie-le à GSAP (README de Lenis, partie « GSAP ScrollTrigger »). Sans Lenis, rien à relier. Puis un déplacement de l'image lié au défilement, sous `gsap.matchMedia()`.
3. WordPress et Webflow : GSAP et la parallaxe sur les pages qui ont la parallaxe seulement ; Lenis, s'il est accepté, sur tout le site (fiche 0, F).
4. Webflow propose déjà ses propres interactions au défilement : si elles suffisent, ne charge rien.
5. Elementor : ses « Motion Effects » (Défilement vertical) font une parallaxe sans script. Ils suffisent s'ils restent dans la course de cette fiche (vitesse basse, environ 1 sur leur échelle de 10 ; estimation, à régler à l'écran). Ne les mélange pas avec GSAP sur le même bloc.

## Contrôles propres à cet effet

1. Défile lentement : l'image glisse sans trembler et sans laisser de bande vide en haut ni en bas.
2. Clique un lien vers une section de la page : la page y va.
3. Avec `reduce` : défilement normal, image immobile.
4. Au téléphone : défilement naturel au doigt, pas de retard.
