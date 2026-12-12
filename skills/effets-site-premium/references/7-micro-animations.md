# 7. Micro-animations : survol et clic

Dépôt : https://github.com/magicuidesign/magicui
Créateur : Magic UI (https://magicui.design). Licence : MIT.
Démo : https://magicui.design/docs/components/shimmer-button

## Ce que fait l'effet

De petits mouvements qui répondent au geste : un reflet qui passe sur le bouton, une onde au clic, une flèche qui avance au survol, un chiffre qui défile jusqu'à sa valeur.

À quoi il sert : le visiteur voit le bouton de l'action et sait que son clic a marché. C'est l'effet le plus proche de la vente, et le plus petit travail. Pose-le d'abord sur le bouton de l'action, puis sur les liens et les formulaires.

Réglage de départ : 0,25 à 0,35 s. Une flèche qui avance de 3 px. Un bouton qui grossit de 2 % au plus.

Un seul bouton du site a un reflet ou une pulsation : celui de l'action (s'il revient plusieurs fois sur la page, chaque exemplaire). Le reflet passe une ou deux fois quand le bouton arrive à l'écran, puis au survol. Il ne tourne jamais en boucle (fiche 0, A et B). Tous les autres boutons restent calmes et ne bougent qu'au survol.

## Next.js avec Tailwind

Magic UI demande React et Tailwind.

1. Vérifie que le site a Tailwind (`tailwindcss` dans `package.json`). Sans Tailwind, passe à la partie « Sans Tailwind ».
2. Magic UI s'installe comme shadcn/ui : `npx shadcn@latest add @magicui/<nom>` (doc : https://magicui.design/docs/installation ; le README du dépôt n'en parle pas). Le code du composant est copié dans le site : tu peux le retoucher.
3. **Attention si le site n'a pas encore shadcn.** `npx shadcn@latest init` réécrit la feuille de style globale : couleurs, police et règles du `body` peuvent disparaître (constaté dans un test de ce skill). Avant : enregistre l'état du site (commit). Mieux : n'utilise pas `init`, ouvre `https://magicui.design/r/<nom>.json`, et copie le composant à la main dans `components/ui/`, avec ses dépendances listées. Après : relis le changement de chaque fichier.
4. Composants sobres à proposer : `shimmer-button`, `shiny-button`, `ripple-button`, `interactive-hover-button`, `shine-border`.
5. À adapter avant usage :
   1. `pulsating-button` et `border-beam` tournent sans fin : arrête-les après un ou deux passages.
   2. `number-ticker` affiche 0 dans la page reçue et écrit les chiffres à l'anglaise : écris le vrai chiffre dans la page, au format de la langue (fiche 4).
   3. `blur-fade` anime le flou et cache le bloc avant JavaScript : préfère l'apparition de la fiche 4.
6. Le bouton de l'action est souvent un lien (vers la réservation, un numéro `tel:`, un outil externe). Les boutons de Magic UI sont des balises `<button>`. Ne mets jamais un `<button>` dans un lien : adapte le composant pour qu'il rende un lien (`<a>` ou `<Link>`).
7. Repeins le composant aux couleurs du site. Garde le texte du bouton du site.
8. Réduction des mouvements : seul `shimmer-button` la gère. Pour les autres, ajoute les classes Tailwind `motion-reduce:` qui coupent l'animation (`motion-reduce:animate-none`, `motion-reduce:transition-none`).
9. Les effets de survol vont sous `@media (hover: hover) and (pointer: fine)` (fiche 0, D). Avec Tailwind 4, `hover:` le fait déjà.

## Sans Tailwind, et site classique

Magic UI ne s'utilise pas hors de React et Tailwind. Écris l'effet en CSS. C'est léger et suffisant.

1. Survol et focus clavier : `:hover` et `:focus-visible`, avec les mêmes effets. Un visiteur au clavier voit aussi le bouton réagir.
2. `transition` sur `transform` et `opacity` seulement.
3. Les effets de survol sous `@media (hover: hover) and (pointer: fine)`.
4. Sous `@media (prefers-reduced-motion: reduce)` : plus de reflet qui passe, plus de pulsation.
5. Inspire-toi d'un composant de Magic UI pour l'idée (le reflet, l'onde, la flèche), puis écris ta version. Cite-le en commentaire.
6. Le reflet qui passe quand le bouton arrive à l'écran demande un petit script (`IntersectionObserver`, natif, sans bibliothèque) qui pose une classe une fois. Sans script possible (outil fermé), garde le reflet au survol seulement.
7. WordPress : la feuille de style du thème enfant, ou le champ CSS du constructeur de pages. Outil fermé (Wix, Squarespace) : le champ « CSS personnalisé », s'il existe.

## Contrôles propres à cet effet

1. Survol à la souris, puis tabulation au clavier : le bouton réagit dans les deux cas.
2. Au téléphone : aucun effet collé après un toucher.
3. Avec `reduce` : aucun mouvement continu.
4. Le texte du bouton se lit à chaque instant de l'animation (contraste).
