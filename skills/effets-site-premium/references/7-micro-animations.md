# 7. Micro-animations : survol et clic

Dépôt : https://github.com/magicuidesign/magicui
Créateur : Magic UI (https://magicui.design). Licence : MIT.
Démo : https://magicui.design/docs/components/shimmer-button

## Ce que fait l'effet

De petits mouvements qui répondent au geste : un reflet qui passe sur le bouton, une onde au clic, une flèche qui avance au survol, un chiffre qui défile jusqu'à sa valeur.

À quoi il sert : le visiteur voit le bouton de l'action et sait que son clic a marché. C'est l'effet le plus proche de la vente, et le plus petit travail. Pose-le d'abord sur le bouton de l'action, puis sur les liens et les formulaires.

Réglage de départ : survol en 0,25 à 0,35 s. Une flèche qui avance de 3 px. Un bouton qui grossit de 2 % au plus. Un passage du reflet : 0,8 à 1,2 s (estimation, à régler à l'écran).

Un seul bouton du site a un reflet ou une pulsation : celui de l'action. S'il revient plusieurs fois sur la page, un seul reflet passe à la fois à l'écran. Le bouton de l'en-tête réagit au survol seulement. Sur la page de l'action elle-même (exemple : /reserver), le bouton qui y mène reste calme. Le reflet passe une ou deux fois quand le bouton arrive à l'écran, puis au survol. Il ne tourne jamais en boucle (fiche 0, A et B). Au repos, le reflet est caché : arrêté en cours de route, il laisserait une tache claire sur le bouton. Tous les autres boutons restent calmes et ne bougent qu'au survol.

## Next.js avec Tailwind

Magic UI demande React et Tailwind.

1. Vérifie que le site a Tailwind (`tailwindcss` dans `package.json`). Sans Tailwind, passe à la partie « Sans Tailwind ».
2. Le site a déjà shadcn (`components.json` à la racine) : `npx shadcn@latest add @magicui/<nom>` (doc : https://magicui.design/docs/installation). Le code du composant est copié dans le site : tu peux le retoucher.
3. **Le site n'a pas `components.json` : ne lance ni `init` ni `add`.** `add` propose alors de lancer `init` (oui par défaut). `init` ajoute environ 128 lignes à la feuille globale, une règle sur le `body`, change la police dans `app/layout.tsx` et ajoute 6 paquets (constaté dans un test de ce skill, shadcn 4.24). Copie le composant à la main :
   1. Ouvre `https://magicui.design/r/<nom>.json`. Copie le code dans `components/ui/`.
   2. Les dépendances listées dans ce fichier sont incomplètes : lis les `import` du code. Souvent : `@/lib/utils` (fonction `cn`, avec `clsx` et `tailwind-merge`) et `lucide-react`.
   3. Copie `cssVars.theme` dans un bloc `@theme inline` (pas `@theme` seul : sinon les variables comme `--speed` se lisent sur `:root`, où elles n'existent pas, et l'animation ne joue pas, sans erreur). Copie la clé `css` (les `@keyframes`) dans la feuille globale.
   4. Copie le fichier de licence du dépôt (`LICENSE.md`) à côté du composant.
   Dans les deux cas, enregistre l'état du site avant (commit), et relis le changement de chaque fichier après.
4. Composants sobres à proposer : `shimmer-button`, `shiny-button`, `ripple-button`, `interactive-hover-button`, `shine-border`.
5. À adapter avant usage :
   1. `shimmer-button`, `shiny-button`, `pulsating-button` et `border-beam` tournent sans fin (`infinite` dans leur code) : arrête-les après un ou deux passages, et cache le reflet au repos.
   2. `number-ticker` affiche 0 dans la page reçue et écrit les chiffres à l'anglaise : écris le vrai chiffre dans la page, au format de la langue (fiche 4).
   3. `blur-fade` anime le flou et cache le bloc avant JavaScript : préfère l'apparition de la fiche 4.
6. Le bouton de l'action est souvent un lien (vers la réservation, un numéro `tel:`, un outil externe). Les boutons de Magic UI sont des balises `<button>`. Ne mets jamais un `<button>` dans un lien : adapte le composant pour qu'il rende un lien (`<a>` ou `<Link>`).
7. Repeins le composant aux couleurs du site. Garde le texte du bouton du site.
8. Réduction des mouvements : seul `shimmer-button` la gère (il cache son reflet). Pour les autres, ajoute les classes Tailwind `motion-reduce:` qui coupent l'animation (`motion-reduce:animate-none`, `motion-reduce:transition-none`).
9. Les effets de survol vont sous `@media (hover: hover) and (pointer: fine)` (fiche 0, D). Avec Tailwind 4, `hover:` le fait déjà.

## Sans Tailwind, et site classique

Magic UI ne s'utilise pas hors de React et Tailwind. Écris l'effet en CSS. C'est léger et suffisant.

1. Survol et focus clavier : `:hover` et `:focus-visible`, avec les mêmes effets. Un visiteur au clavier voit aussi le bouton réagir.
2. `transition` sur `transform` et `opacity` seulement.
3. Les effets de survol sous `@media (hover: hover) and (pointer: fine)`.
4. Sous `@media (prefers-reduced-motion: reduce)` : plus de reflet qui passe, plus de pulsation.
5. Inspire-toi d'un composant de Magic UI pour l'idée (le reflet, l'onde, la flèche), puis écris ta version. Cite-le en commentaire. Son code tourne en boucle : ta version passe une ou deux fois, puis s'arrête.
6. Le reflet qui passe quand le bouton arrive à l'écran demande un petit script (`IntersectionObserver`, natif, sans bibliothèque) qui pose une classe une fois. Sans script possible (outil fermé), garde le reflet au survol seulement.
7. WordPress : la feuille de style du thème enfant, ou le champ CSS du constructeur de pages. Elementor : mets une classe CSS sur le widget Bouton (onglet Avancé) et vise-la dans le CSS ; n'utilise pas en plus son « Hover Animation » sur ce bouton. Outil fermé (Wix, Squarespace) : le champ « CSS personnalisé », s'il existe.

## Contrôles propres à cet effet

1. Survol à la souris, puis tabulation au clavier : le bouton réagit dans les deux cas.
2. Au téléphone : aucun effet collé après un toucher.
3. Avec `reduce` : aucun mouvement continu.
4. Le texte du bouton se lit à chaque instant de l'animation (contraste).
