# 8. Les contrôles avant de rendre

Fais chaque contrôle dans le navigateur. Note « Vu », « À corriger » ou « Non vérifié ». Un contrôle « Non vérifié » part dans la liste « À vérifier par vous », avec la façon de le faire en 2 minutes.

En mode conseil (sans terminal), tu ne fais aucun contrôle : rends cette liste à la personne, à faire après la pose.

Pas de navigateur que tu peux piloter ? Un navigateur automatique (Playwright) fait l'affaire.
1. Playwright déjà présent sur la machine : sers-t'en. Sinon, demande l'accord de la personne avant de l'installer dans un dossier d'essai (`npm i -D playwright`).
2. Ses réglages remplacent les menus de Chrome : `reducedMotion: 'reduce'`, `javaScriptEnabled: false`, `viewport` et `hasTouch` pour le téléphone.
3. Playwright coupe le cache de retour arrière. Pour tester le bouton Précédent comme un vrai visiteur, lance Chromium avec `ignoreDefaultArgs: ["--disable-back-forward-cache"]`.
4. Sans aucun navigateur, chaque contrôle passe dans « À vérifier par vous ».

Avant chaque essai de première visite, vide la mémoire de l'onglet : dans la console, `sessionStorage.clear()`, puis recharge. Sinon l'écran ne joue pas, et c'est normal.

## A. Le mouvement, image par image

Un écran de chargement dure de 1 à 3 s : à vitesse normale, on ne voit pas ses défauts.

1. Arrête l'écran à un instant précis. Dans la console, juste après le chargement :
   ```js
   const voir = (ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; });
   voir(0); // puis voir(300), voir(600)… jusqu'à la fin
   ```
   Tout le mouvement est en CSS : cette commande le fige à la milliseconde, même dans un onglet caché (vu en test).
2. Capture 6 à 8 instants : 0, le milieu de chaque mouvement, la fin du calque, la fin du titre.
3. Regarde chaque capture :
   1. À 0 ms, l'écran est déjà peint. Aucune image du site avant lui.
   2. Aucun éclair du haut de page avant son entrée.
   3. Aucun saut à la fin : le titre et la photo finissent à leur place.
   4. Après la fin, le calque est en `visibility: hidden` (console : `getComputedStyle(chargement).visibility`).
4. Les contrôles propres à l'écran, en bas de sa fiche.

## B. Première visite et visites suivantes

1. **Première page vue** : l'écran joue une fois.
2. **Rechargement dans le même onglet** : pas d'écran. Le calque est en `display: none` et le haut de page est à sa place tout de suite.
3. **Autre page du site, puis retour à l'accueil** : pas d'écran. Dans un site qui change de page sans recharger (Next.js, Astro), le titre du haut de page est visible tout de suite au retour.
4. **Arrivée par une autre page que l'accueil** (onglet neuf, adresse d'une page intérieure) : pas d'écran, ni sur cette page ni en allant ensuite sur l'accueil.
5. **Nouvel onglet** (Cmd ou Ctrl + clic, ou adresse collée) : l'écran joue de nouveau. La mémoire `sessionStorage` vaut pour un onglet : c'est voulu.
6. **Bouton Précédent depuis le cache du navigateur** : quitte l'accueil pendant l'écran, puis reviens. La page revient sans calque bloqué et sans haut de page caché : les animations reprennent où elles étaient, puis finissent. Chrome : outils de développement, Application, Back/forward cache, « Test back/forward cache » dit si la page entre dans ce cache.
7. **Navigation privée de Safari** : la page s'affiche, avec ou sans écran. Rien ne casse si `sessionStorage` refuse d'écrire (le script a un `try`).

## C. Sans JavaScript

1. Chrome : outils de développement, Cmd ou Ctrl + Maj + P, « Disable JavaScript ». Vide `sessionStorage`, recharge.
2. Aucun écran : le script ne pose pas la classe `avec-chargement`, le calque reste en `display: none`.
3. Aucun élément ne reste invisible : le titre et la photo du haut de page sont à leur place dès la première image.
4. Remets JavaScript.

## D. La réduction des mouvements

1. Chrome : outils de développement, menu ⋮, More tools, Rendering, « Emulate CSS media feature prefers-reduced-motion » sur `reduce`. Vide `sessionStorage`, recharge.
2. Aucun écran. Le haut de page est à sa place dès la première image.
3. Le réglage vaut aussi sans JavaScript : la règle `@media (prefers-reduced-motion: reduce)` cache le calque.

## E. Le téléphone et WebKit

1. Largeur 375 px, en mode tactile. Les durées sont × 0,8 : mesure la fin dans la console (`Math.max(...document.getAnimations().map(a => a.effect.getComputedTiming().endTime))`).
2. Le calque couvre tout l'écran, barre d'adresse comprise (`inset: 0`, jamais `100vh`).
3. Le logo et le titre tiennent dans l'écran, sans coupe ni retour à la ligne bizarre.
4. Un vrai moteur WebKit (Safari, ou Playwright `webkit`) : l'écran joue et finit. Sur un iPhone, regarde aussi la barre d'adresse qui rétrécit pendant l'écran : rien ne saute.
5. Fais défiler pendant l'écran : rien ne bloque, et la page est à l'endroit défilé à la fin (fiche 0, partie E, point 3). Aucune bande vide, aucune page qui glisse de côté.

## F. La vitesse et le code

1. Console du navigateur : aucune erreur venue de l'écran (une icône d'onglet absente, `favicon.ico` en 404, ne compte pas). Next.js : aucun avertissement d'hydratation sur `<html>` (`suppressHydrationWarning` est posé).
2. Le bloc de l'écran cite sa source et sa licence en commentaire.
3. Le site se construit sans erreur (commande de construction du projet ; Next.js : `npm run build`).
4. **Le LCP** (Largest Contentful Paint : le moment où le plus grand élément du haut de page s'affiche). Google le juge « bon » à 2,5 s ou moins. Une photo peinte sous le calque compte souvent comme déjà affichée ; un élément qui entre en fondu depuis l'opacité 0 compte à la fin de son fondu (supposé, à trancher par la mesure). Le LCP ne dit donc pas toujours le temps passé devant l'écran : ce temps, c'est la durée de l'écran.
   1. Mesure avant la pose et après la pose, avec Lighthouse (onglet Lighthouse des outils de développement), en mode téléphone.
   2. Fais 2 passages chaque fois, dans un onglet de navigation privée : Lighthouse part d'un onglet neuf, l'écran joue donc à chaque passage.
   3. Note les 4 chiffres : LCP et score de performance, avant et après.
5. Le score de performance ne baisse pas de plus de 3 points. Le LCP après la pose reste à 2,5 s ou moins. Sinon, pose la version courte (1,2 s au plus) et mesure de nouveau. Deux passages varient souvent de 0,2 à 0,5 s : compare la moyenne, pas un seul chiffre.
6. Sans Chrome à piloter, n'installe pas Lighthouse sans l'accord de la personne : écris « Non vérifié ».

## G. La relecture par un regard neuf

Tu as posé l'écran : tu ne vois plus ses défauts.

1. Si tu peux lancer un agent neuf (un sous-agent, ou une nouvelle conversation), donne-lui l'adresse du site et le nom de l'écran, sans ton avis. Demande-lui d'ouvrir le site 5 fois dans un onglet neuf, à l'ordinateur et au téléphone, puis de recharger, de changer de page et de revenir. Il dit ce qui gêne un visiteur.
2. Sinon, demande à la personne de faire ce parcours.
3. Corrige ce qui touche à l'écran. Ce que tu ne corriges pas part dans « À vérifier par vous », avec sa raison.
