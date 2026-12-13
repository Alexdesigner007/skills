# 4. Animations au défilement

Dépôt : https://github.com/motiondivision/motion
Créateur : Matt Perry, Motion (https://motion.dev). Licence : MIT.
Démo et doc : https://motion.dev/docs/inview

Écarté : AOS (michalsnik/aos), sans mise à jour depuis octobre 2018.

## Ce que fait l'effet

Un bloc apparaît en fondu et monte de quelques pixels quand il entre à l'écran. Dans une liste, les éléments arrivent l'un après l'autre.

À quoi il sert : faire lire les preuves dans l'ordre voulu. Les chiffres, les avis, les étapes d'une méthode, les lignes d'un menu avec leurs prix. Le visiteur reçoit une preuve à la fois au lieu d'un mur de texte.

Réglage de départ : 0,4 à 0,6 s, déplacement de 16 à 24 px, 0,08 s d'écart entre deux éléments d'une liste. Un bloc apparaît une seule fois.

Ne l'applique pas partout. Une page où chaque paragraphe apparaît en fondu paraît lente. Choisis les blocs de preuve.

## Next.js

1. Installe `motion`.
2. Crée un petit composant client « Apparition » qui reçoit ses enfants. Il utilise `motion` de `motion/react`, avec `whileInView` et `viewport={{ once: true }}` (doc : https://motion.dev/docs/react).
3. Le texte reste écrit dans la page serveur. Le composant l'entoure seulement.
4. Motion écrit l'état de départ (presque invisible) dans le code reçu. Sans JavaScript, le bloc resterait invisible : ajoute dans le `<head>` une balise `<noscript>` avec une règle qui rend ces blocs visibles (opacité 1, sans déplacement, avec `!important`). Pendant un chargement lent, le bloc reste caché jusqu'à l'arrivée du JavaScript : le `<noscript>` n'y peut rien. N'entoure donc aucun bloc du premier écran, et mets ce point dans « À vérifier par vous ».
5. Réduction des mouvements : Motion ne la gère pas d'office. Entoure le site avec `<MotionConfig reducedMotion="user">` : les déplacements s'arrêtent, le fondu reste. `MotionConfig` vit dans un petit composant client à part (`"use client"`), posé dans le gabarit commun. Doc : https://motion.dev/docs/react-accessibility.
6. Le site a déjà `framer-motion` : garde-le. C'est l'ancien nom de la même bibliothèque. Ne l'installe pas une deuxième fois sous le nom `motion`. L'import reste alors `framer-motion`, pas `motion/react`.
7. Un compteur de chiffres (de 0 à 120) : le vrai chiffre est écrit dans la page reçue. Le script le remplace par 0 seulement au moment de l'animer. Sinon Google et les IA lisent « 0 ». Écris le chiffre au format de la langue de la page (`fr-FR` : « 1 200 », pas « 1,200 »).
8. Pas d'apparition sur le haut de page (fiche 0, C).
9. Sous la réduction des mouvements, Motion écrit un avertissement dans la console, en mode développement seulement. C'est normal.

## Site classique

Pas de bibliothèque par défaut : un script natif suffit (environ 1 Ko, contre 72 Ko pour Motion, mesuré dans un test de ce skill). Motion seulement s'il est déjà dans le site.

1. Dans le `<head>`, une ligne de script, sans `defer` : `document.documentElement.classList.add('js')`. La classe `js` est posée avant l'affichage : aucun bloc ne clignote.
2. En CSS, seulement sous `.js` : le bloc part à l'opacité 0, décalé de 20 px ; la classe `est-vu` le ramène à sa place (`transition` sur `opacity` et `transform`, 0,5 s, `cubic-bezier(0.22, 1, 0.36, 1)`). Dans une liste, un écart de 0,08 s par élément (`transition-delay`).
3. Le script de l'effet, en `defer` : un `IntersectionObserver` pose `est-vu` quand le bloc entre à l'écran, puis cesse de l'observer.
4. Si le script de l'effet ne charge pas, rien n'apparaît : ajoute une sécurité. Le script de l'effet pose `window.apparitionsPretes = true` au démarrage. Dans la ligne du `<head>`, un `setTimeout` de 3 s vérifie ce drapeau : faux, il pose `est-vu` sur tous les blocs.
5. Réduction des mouvements : sous `@media (prefers-reduced-motion: reduce)`, pas de décalage, fondu seul ou rien.
6. Sans JavaScript, la classe `js` n'existe pas : tout se lit.
7. Motion déjà dans le site, en CDN (`https://cdn.jsdelivr.net/npm/motion@15.0.2/dist/motion.js`, version fixée, vérifiée le 12 décembre 2026) : il s'appelle `window.Motion` (`Motion.inView`, `Motion.animate`, `Motion.stagger`). Passe à `animate` un tableau ou un sélecteur, jamais `element.children` : avec `element.children`, rien ne bouge, sans erreur, et les blocs restent invisibles.
8. Webflow et WordPress (avec Elementor) ont des animations d'entrée intégrées : si elles suffisent, ne charge rien.

## Contrôles propres à cet effet

1. Défile la page en entier : chaque bloc apparaît une fois, rien ne reste invisible.
2. Remonte : rien ne disparaît.
3. Lien vers une section de la page : la section est visible à l'arrivée, son titre au bon endroit.
4. Avec `reduce` : pas de déplacement.
5. JavaScript coupé (site classique) : tout le texte se lit.
