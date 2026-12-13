# 0. Les règles communes aux 7 transitions

Lis cette fiche avant de poser la transition. Elle vaut pour les 7.

## A. Deux sortes de transitions

Les 7 transitions se rangent en deux familles. La famille décide de la technique.

| Famille | Transitions | Ce qui se passe | Technique la plus simple |
|---|---|---|---|
| **Les deux pages bougent** | 1. Images dépliantes, 3. Zoom de fenêtre, 4. Fondu avec balayage, 5. Pile de couleurs, 6. Ouverture oblique | L'ancienne page et la nouvelle s'animent l'une contre l'autre | La transition de vue du navigateur (partie C) : du CSS seul |
| **Un calque couvre l'écran** | 2. Tracé bleu, 7. Rideau avec le logo | Un calque couvre l'ancienne page, la page change dessous, le calque repart | Le code prêt de `assets/` : couvrir, puis découvrir (partie D) |

## B. Un mouvement rapide, sans attente

1. Le visiteur clique pour voir une page. La transition ne doit jamais le faire attendre plus que le chargement.
2. Réglages de départ relevés sur les 7 sites : de 0,7 s (zoom de fenêtre) à 2,2 s (tracé bleu). Au-delà de 1,2 s, la fiche donne une version courte.
3. Courbes : départ et arrivée doux pour un mouvement de page entier (`cubic-bezier(0.5, 0, 0, 1)` sur mindmarket.com, `cubic-bezier(0.6, 0.3, 0.01, 0.99)` sur coffee-tech.com). Jamais `linear` pour une page qui bouge.
4. Le calque d'une transition ne prend jamais les clics : `pointer-events: none`. Un clic sur un lien pendant la transition ne lance pas une deuxième transition : il change seulement la destination (partie D, point 1).
5. Rien ne bloque le chargement : la nouvelle page se charge pendant que le calque couvre l'écran, jamais après.

## C. La transition de vue du navigateur (transitions 1, 3, 4, 5, 6)

Le navigateur prend une image de l'ancienne page et une image de la nouvelle, puis anime l'une contre l'autre. On règle l'animation en CSS, sur des pseudo-éléments (des éléments que le navigateur crée lui-même) :
1. `::view-transition` : le fond derrière les deux images.
2. `::view-transition-old(root)` : l'image de l'ancienne page.
3. `::view-transition-new(root)` : l'image de la nouvelle page, posée au-dessus.

Par défaut, le navigateur fait un fondu et mélange les deux images (`mix-blend-mode: plus-lighter`). Chaque fiche remplace ce fondu, et ajoute `mix-blend-mode: normal` pour poser une image sur l'autre sans mélange.

**Site classique (pages HTML, WordPress, Webflow, Astro).** Une règle dans la feuille de style commune à toutes les pages suffit :

```css
@view-transition { navigation: auto; }
```

1. Les deux pages doivent avoir cette règle et rester sur le même domaine.
2. Navigateurs (MDN et caniuse, lus le 13 décembre 2026) : Chrome et Edge 126 et plus, Safari 18.2 et plus, Firefox 162 et plus. Un navigateur plus ancien change de page normalement, sans animation. Rien ne casse.
3. La fiche de chaque transition donne ses `@keyframes`.
4. **L'en-tête fixe.** Il doit rester en place pendant la transition. Donne-lui un nom : `view-transition-name: entete;`. Il sort alors de l'image de la page et ne bouge pas. Sans ce nom, on voit deux en-têtes : l'un part avec l'ancienne page, l'autre arrive avec la nouvelle (vu en test).
5. **Animer un élément de la nouvelle page à son arrivée** (le titre flou de la transition 6, les lignes de la transition 1) : écoute l'évènement `pagereveal`.
   ```js
   addEventListener("pagereveal", (e) => {
     if (e.viewTransition) document.documentElement.classList.add("vt-entree");
   });
   ```
   Le script doit être dans le `<head>`, sans `defer` ni `async`, sinon l'évènement est passé avant lui.
6. **Le sens du retour** (facultatif, non testé dans ce skill). Au bouton Précédent, la transition joue dans le même sens qu'à l'aller. Pour l'inverser, dans `pagereveal`, si `navigation.activation.navigationType` vaut `"traverse"`, ajoute un type : `e.viewTransition.types.add("retour")`. Puis écris les animations inverses sous `html:active-view-transition-type(retour)`.
7. **Le défilement doux.** Un site qui a `scroll-behavior: smooth` sur `html` fait défiler la page sous les yeux du visiteur au bouton Précédent (vu en test, pendant 1,5 s). Garde le défilement doux pour les ancres seulement : retire-le de `html` et pose-le en JavaScript sur les liens `#`. Dans Next.js, ajoute `data-scroll-behavior="smooth"` sur `<html>` (doc de Next.js 16).

**Next.js (App Router).** React 19.3 (stable depuis le 9 septembre 2026) a le composant `<ViewTransition>`. Le guide officiel : https://nextjs.org/docs/app/guides/view-transitions.

1. Lis la version de `next` et de `react` dans `package.json`.
   1. Next.js 16.4 ou plus, avec React 19.3 ou plus : `import { ViewTransition } from "react"`, sans réglage. Vu en test sur Next.js 16.5.1.
   2. Next.js 16.2 ou 16.3 : ajoute `experimental: { viewTransition: true }` dans `next.config`.
   3. Plus ancien : le paquet `next-view-transitions` (Shu Ding, MIT) fait le même travail.
   Ne monte pas la version de Next.js sans l'accord de la personne.
2. Crée `app/template.tsx` (ou le `template.tsx` du dossier de langue) qui entoure `{children}` avec `<ViewTransition default="page">`. Vu en test : il marche. Le `layout` ne convient pas : il reste en place d'une page à l'autre.
3. Écris les animations de la fiche sur `::view-transition-old(.page)` et `::view-transition-new(.page)` au lieu de `(root)`. React donne un nom à chaque page et lui ajoute la classe `page` : le sélecteur la trouve (vu en test).
4. Éteins le fondu du reste de la page, sinon il s'ajoute à la transition (vu en test) :
   ```css
   ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
   ```
5. Les liens `<Link>` et `router.push` déclenchent l'animation. Les boutons Précédent et Suivant ne la déclenchent pas : c'est normal (guide de Next.js).
6. Ajoute `::view-transition { pointer-events: none; }` (guide de Next.js).

## D. Le calque qui couvre (transitions 2 et 7)

Le principe, en deux temps :

```
clic ──→ 1. le calque couvre l'écran ──→ la page change dessous ──→ 2. le calque découvre la nouvelle page
```

**Le code est prêt et testé** pour le rideau (transition 7) :
1. Next.js : `assets/rideau-next/` et son `LISEZ-MOI.md`.
2. Site classique sans bibliothèque : `assets/rideau-classique/` et son `LISEZ-MOI.md`.

Pour le tracé (transition 2), garde ce code et remplace seulement le calque et ses deux animations. Écris le moins de code possible toi-même : chaque cas ci-dessous a coûté une correction pendant nos tests, et le code fourni les règle déjà.

1. **Un clic pendant la transition** ne se perd pas : pendant que le calque couvre, la dernière adresse cliquée gagne ; pendant qu'il repart, il revient couvrir et le site part vers la nouvelle adresse (vu en test). Le calque, lui, ne prend aucun clic (`pointer-events: none`).
2. **Ce qui recule, c'est la page, pas le calque.** Dans Next.js, une enveloppe `<div id="page-contenu">` autour de `{children}`. Sur un site classique, chaque bloc du `<body>` sauf le calque. Le recul se centre sur l'écran visible, pas sur le haut de la page.
3. **Lien vers la page déjà ouverte :** aucune transition, le lien garde son comportement normal. **Next.js, page qui ne répond pas :** le calque repart quand même après 5 s. Sur un site classique, le navigateur charge la page sous le calque : pas de minuterie.
4. **La nouvelle page est peinte** avant que le calque reparte : on attend deux images (`requestAnimationFrame` deux fois).
5. **La réduction des mouvements** se vérifie au clic et dans le petit script du `<head>` : sinon le calque couvre l'écran sans jamais repartir.
6. **Le retour arrière depuis le cache du navigateur** (`pageshow` avec `event.persisted`) : cache le calque et annule aussi le recul de la page.
7. **Next.js :** le calque lit l'adresse (`usePathname`). Avec `cacheComponents`, Next.js 16 exige un `<Suspense>` autour de lui. Chaque lien interne devient le lien du skill (`<LienTransition>`).
8. **Site classique sans gabarit commun :** copie le calque dans chaque page, en premier dans le `<body>`.

**Avec swup**, si le site l'a déjà, ou s'il veut changer de page sans recharger :
1. Marque la zone qui change (`<main id="swup">`). L'en-tête et le pied restent en place.
2. Un « hook » est un point d'accroche où swup laisse placer du code. Remplace celui de la sortie et celui de l'entrée, pour que swup attende la fin de chaque temps :
   ```js
   swup.hooks.replace("animation:out:await", async () => { await couvrir(); });
   swup.hooks.replace("animation:in:await", async () => { await decouvrir(); });
   ```
   Ne joue pas le premier temps dans `visit:start` : swup n'attend pas une animation lancée là, et la nouvelle page peut apparaître avant que le calque couvre (doc des hooks de swup). L'extension `@swup/js-plugin` fait le même travail, avec GSAP si le site l'a.
3. Ajoute `@swup/a11y-plugin` avec `autofocus: true` : il annonce la nouvelle page aux lecteurs d'écran, place le focus (désactivé par défaut) et respecte la réduction des mouvements.
4. Relance les scripts de la page après chaque changement (formulaires, carrousels, compteurs). swup ne recharge pas la page : un script lancé au chargement ne se relance pas seul.
5. WordPress : une extension qui mêle ses propres scripts à chaque page (formulaire, panier, réservation) se casse souvent avec swup. Prends alors le code sans bibliothèque.

## E. Le visiteur qui ne voit pas, ou qui ne veut pas de mouvement

1. **La réduction des mouvements.** Certains visiteurs ont demandé à leur appareil de réduire les mouvements (vertiges, migraines). Le navigateur le dit par `prefers-reduced-motion: reduce`. Avec ce réglage, la page change sans effet. Plus de rideau, plus de trait, plus de page qui glisse.
   ```css
   @media (prefers-reduced-motion: reduce) {
     ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
   }
   ```
   Pour un calque (partie D), saute les deux temps.
   Test : Chrome, outils de développement, menu ⋮, More tools, Rendering (Rendu), réglage « Emulate CSS media feature prefers-reduced-motion » sur `reduce`. Recharge.
2. **Le focus.** Après la transition, le focus du clavier va au titre principal de la nouvelle page (`<h1 tabindex="-1">`, puis `focus()`), ou en haut de la page. Avec un vrai rechargement, le navigateur le fait seul.
3. **L'annonce.** Un lecteur d'écran doit savoir que la page a changé. Avec un vrai rechargement, c'est automatique. Avec swup, l'extension a11y le fait. Dans Next.js, le routeur annonce le titre de la page (`<title>`) : vérifie qu'il change à chaque page.
4. **Le calque se cache aux lecteurs d'écran** : `aria-hidden="true"`.

## F. Rien qui ralentit le site

1. N'anime que `transform`, `opacity`, `clip-path` et, pour le trait, `stroke-dashoffset`. Jamais `top`, `height` ni `margin` image par image.
2. `filter: blur()` coûte cher sur un téléphone. Réserve-le au titre (transition 6), jamais à toute la page.
3. Pas de bibliothèque chargée pour une seule transition : les transitions 1, 3, 4, 5 et 6 se font en CSS seul, la 2 et la 7 avec le code de `assets/`. GSAP se justifie seulement si le site l'a déjà. Les dépôts cités dans les fiches (Codrops Interlude) utilisent GSAP : on y prend l'idée, pas la bibliothèque.
4. Google mesure le temps de réaction à un clic (INP : 200 ms ou moins pour être « bon »). Le premier temps de la transition doit partir tout de suite au clic, dans la même image.

## G. Le téléphone

1. Une transition se sent davantage au téléphone, où l'on navigue vite. Sous 768 px de large, multiplie toutes les durées par 0,7 (`@media (max-width: 767px)` en CSS, `matchMedia` en JavaScript ; le code de `assets/` le fait déjà). coffee-tech.com remplace même son zoom par un fondu de 0,4 s au téléphone.
2. La barre d'adresse du téléphone change la hauteur de l'écran : pour un calque plein écran, utilise `100dvh` plutôt que `100vh`, ou `inset: 0`.
3. Vérifie sur un vrai moteur WebKit (Safari, ou tout navigateur d'iPhone) : les transitions de vue y marchent depuis iOS 18.2.

## H. Le code propre

1. En tête du fichier de la transition, une ligne de commentaire cite la source de l'idée (le site et le dépôt), son créateur et sa licence.
2. Ne recopie pas une démo entière. Prends la partie qui fait la transition choisie, repeins-la aux couleurs du site.
3. Les animations du calque se nettoient à la fin : aucun calque ne reste à l'écran, aucun écouteur en double après 10 changements de page.

## I. Le bloc commun à joindre à toute demande pour un développeur

En mode conseil, la demande prête à coller contient le CSS de la fiche ET ce bloc. Le développeur n'a peut-être pas le skill.

**Pour une transition faite par la transition de vue du navigateur (1, 3, 4, 5, 6) :**

```css
/* Le calque de la transition ne prend aucun clic */
::view-transition { pointer-events: none; }

/* Téléphone : la transition est plus courte */
@media (max-width: 767px) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation-duration: 0.5s !important; }
}

/* Les visiteurs qui ont demandé moins de mouvement : la page change sans effet */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

Et ces consignes, telles quelles :
1. Retire `scroll-behavior: smooth` de `html` s'il y est : sinon la page défile sous les yeux du visiteur au bouton Précédent.
2. Next.js : vérifie les versions (Next.js 16.4 et React 19.3 ou plus : aucun réglage ; Next.js 16.2 ou 16.3 : `experimental: { viewTransition: true }` dans `next.config`). Crée `app/template.tsx` qui entoure `{children}` avec `<ViewTransition default="page">` (`import { ViewTransition } from "react"`). Écris les animations sur `::view-transition-old(.page)` et `::view-transition-new(.page)`, et éteins le fondu du reste : `::view-transition-old(root), ::view-transition-new(root) { animation: none; }`.

**Pour le rideau (7) et le tracé (2) :** donne l'adresse du code prêt : https://github.com/Alexdesigner007/skills/tree/main/skills/transitions-page-premium/assets (dossier `rideau-next/` ou `rideau-classique/`, avec son `LISEZ-MOI.md`).
