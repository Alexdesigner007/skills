# 0. Les règles communes aux 7 écrans de chargement

Lis cette fiche avant de poser l'écran. Elle vaut pour les 7.

## A. La technique commune

Les 7 écrans sont construits de la même façon. Ne change pas cette technique : chaque fiche s'y tient, et les contrôles de la fiche 8 la supposent.

1. **Un calque peint dès la première image.** L'écran est un `<div id="chargement" aria-hidden="true">` placé en premier dans le `<body>`. Son CSS est dans le `<head>` : en ligne (balise `<style>`), ou dans la feuille de style principale que le navigateur attend avant d'afficher la page (`globals.css` dans Next.js, la feuille du thème dans WordPress). Jamais dans un fichier chargé après coup (attribut `async`, script, bas de page) : sinon le site s'affiche une fraction de seconde avant l'écran.
2. **Tout le mouvement est en CSS.** Des `@keyframes` avec `animation-fill-mode: both`, sans bibliothèque. Le calque finit seul en `visibility: hidden` par son animation. Sans la classe `avec-chargement` (JavaScript coupé, script en erreur), le calque reste en `display: none` : le site s'affiche tout de suite.
3. **Le contenu du site reste dans le HTML, sous le calque.** Google le lit comme avant. L'entrée du haut de page (titre, photo) est réglée par des délais CSS calés sur la fin de l'écran, sous la classe `html.avec-chargement`.
4. **Une fois par visite, et seulement sur l'accueil.** Le petit script de la partie B ajoute `avec-chargement` sur `<html>` quand la visite commence par l'accueil. Le visiteur arrive par une autre page (une publicité, un résultat Google) : pas d'écran, ni à cette page ni plus tard. Le script retire la classe 6 s après : un site qui change de page sans recharger (Next.js, Astro) ne rejoue pas l'entrée du haut de page au retour sur l'accueil.
5. **Une durée fixe.** On n'attend jamais l'évènement `load` (la fin du chargement de toutes les images) : sur un téléphone lent, il peut arriver après 10 s. Plusieurs sites relevés l'attendent : on ne les imite pas sur ce point.
6. **N'anime que `transform`, `opacity` et `clip-path`.** `filter: blur()` seulement sur un seul élément (une image, une vidéo, un titre), jamais sur toute la page : il coûte cher au téléphone.
7. **Au téléphone** (moins de 768 px de large) : mêmes mouvements, durées multipliées par 0,8, calque en `inset: 0` (pas `100vh` : la barre d'adresse change la hauteur de l'écran).
8. **Le calque passe devant tout.** `z-index: 2147483000` (la valeur la plus haute que les navigateurs acceptent, à peu de chose près). Sinon le menu du site ou la bannière des cookies, souvent à `9999` ou plus, passe devant l'écran (vu en test sur un site WordPress). La bannière des cookies réapparaît après l'écran : c'est voulu.
9. **Ce qui grandit reste dans son cadre.** Une photo qui entre agrandie (écrans 3, 5, 6) est dans un cadre en `overflow: clip`. Photo posée en fond d'un bloc (Elementor, Webflow) : le cadre est la section qui contient ce bloc. Sinon la page s'élargit au téléphone et glisse de côté (vu en test : 404 px de large sur un écran de 375).
10. **La durée d'un écran** est le temps où le calque couvre le site. L'entrée de la photo et du titre peut finir un peu après, derrière : le site est déjà visible et cliquable.
11. **Pas de faux compteur.** Un pourcentage « Chargement 41 % » qui ne suit pas le vrai chargement ment au visiteur. Si la personne le veut quand même (fiche 2), il suit la durée fixe, et un commentaire le dit dans le code.

## B. Le petit script du `<head>`

Le même pour les 7 écrans. Il va dans le `<head>`, avant tout autre script, sans `defer` ni `async` : il doit agir avant la première image.

```html
<script>
/* Écran de chargement : une fois par visite, si la visite commence par l'accueil. */
(function () {
  var d = document.documentElement;
  try {
    var calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var accueil = /^\/([a-z]{2}(-[a-z]{2})?\/?)?(index\.html?)?$/i.test(location.pathname);
    if (!sessionStorage.getItem("chargement-vu")) {
      sessionStorage.setItem("chargement-vu", "1");
      if (accueil && !calme) {
        d.classList.add("avec-chargement");
        setTimeout(function () { d.classList.remove("avec-chargement"); }, 6000);
      }
    }
  } catch (e) {}
})();
</script>
```

1. Le test `accueil` reconnaît `/`, `/fr/`, `/en-gb/` et `/index.html`. L'accueil a une autre adresse (site rangé dans un sous-dossier) : adapte ce test.
2. Les 6 s couvrent l'écran le plus long (4,1 s) et l'entrée du haut de page. Toutes les animations sont finies : retirer la classe ne change rien à l'écran.
3. `sessionStorage` garde la mémoire le temps de l'onglet. Un nouvel onglet est une nouvelle visite : l'écran rejoue. C'est voulu.
4. Le `try` protège les navigateurs qui bloquent `sessionStorage` (navigation privée stricte) : le site s'affiche alors sans écran.
5. Next.js : pose ce script dans `app/layout.tsx`, dans `<head>`, par `<script dangerouslySetInnerHTML={{ __html: "…" }} />`. N'utilise pas `next/script` : il charge trop tard. Ajoute `suppressHydrationWarning` sur `<html>` : le script change sa classe avant React. Le CSS va dans `app/globals.css`. Un `<style>` écrit dans le JSX casse à cause des accolades : il demande lui aussi `dangerouslySetInnerHTML`.
6. Les 7 fiches utilisent ce script tel quel. Sans JavaScript, la classe n'est jamais posée : pas d'écran, le site s'affiche.

## C. Le prix d'un écran de chargement

Un écran de chargement cache le site pendant qu'il joue. C'est un choix de marque, pas un gain de vitesse.

1. **Le vrai prix, c'est sa durée.** Pendant 1,2 s ou 4 s, le visiteur voit le logo, pas le site. Pour un commerce dont le visiteur veut un prix, un horaire ou une réservation, pose la version courte (1,2 s au plus). Chaque fiche la donne.
2. **Google ne voit pas toujours ce prix.** Sa mesure du haut de page (LCP : le moment où le plus grand élément s'affiche ; « bon » à 2,5 s ou moins, au téléphone) compte une photo peinte sous un calque comme déjà affichée. Elle compte en retard un élément qui entre en fondu depuis l'opacité 0. Supposé d'après le fonctionnement du LCP, non mesuré sur chaque fiche : la mesure de la fiche 8, partie F, le tranche pour le site.
3. **Mesure avant et après** quand même : l'écran ne doit rien abîmer d'autre (police chargée plus tôt, CSS plus lourd). Un LCP qui passe au-delà de 2,5 s après la pose : pose la version courte. Déjà en version courte : dis-le à la personne avec les deux chiffres, et laisse-la choisir.
4. **Le site est déjà lent** (LCP au-delà de 4 s sans écran) : un écran de chargement cache le problème sans le régler. Dis-le en une ligne, avant l'écran.

## D. Le logo

Quatre écrans sur sept sont une animation du logo (2, 4, 5, 7). C'est le secret de ces écrans : le logo suffit.

1. Le logo du site en SVG, en une seule couleur (`currentColor`), net sur tous les écrans. Le SVG a une couleur écrite (`fill="#1a1a1a"`) : remplace chaque valeur de `fill` et de `stroke` (sauf `none`) par `currentColor`.
2. Logo en image (PNG, JPEG) seulement : les écrans 2, 4, 5 et 7 découpent ou dessinent le logo, ils ne marchent pas. Prends le rideau qui monte (3) : le logo y entre en fondu. Ou demande le logo en SVG. En mode conseil, si tu ne vois pas le format du logo, écris les deux voies.
3. Pas de logo : le nom du site en texte, dans la police du site. Précharge la police (`<link rel="preload" as="font" crossorigin>`), sinon le nom change de police pendant l'écran.

## E. Le visiteur qui ne voit pas, ou qui ne veut pas de mouvement

1. **La réduction des mouvements.** Avec `prefers-reduced-motion: reduce`, l'écran ne joue pas : le script de la partie B ne pose pas la classe, et chaque fiche ajoute en plus :
   ```css
   @media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
   ```
2. **Le calque se cache aux lecteurs d'écran** : `aria-hidden="true"`. Il ne prend aucun clic : `pointer-events: none`.
3. **Le défilement n'est jamais bloqué.** Pas de `overflow: hidden` sur `<body>` pendant l'écran : le calque couvre, il ne verrouille rien. Le visiteur qui fait défiler pendant l'écran arrive plus bas dans la page à la fin : c'est accepté.

## F. Le code propre

1. En tête du CSS de l'écran, une ligne de commentaire cite la source de l'idée (le site, et le dépôt s'il y en a un), son créateur et sa licence.
2. Ne recopie pas la démo entière. Prends l'écran choisi, repeins-le aux couleurs du site : variables `--chargement-fond` et `--chargement-encre`.
3. Le CSS de l'écran va dans le `<head>` (partie A, point 1). Il pèse quelques kilo-octets : c'est le prix d'un écran peint dès la première image.

## G. Le bloc commun à joindre à toute demande pour un développeur

En mode conseil, la demande prête à coller contient : le script de la partie B, le HTML et le CSS de la fiche, et ces consignes, telles quelles :
1. Le CSS va dans le `<head>`, en ligne ou dans la feuille de style principale (jamais chargé après coup), le calque en premier dans le `<body>`, sur toutes les pages (le script décide s'il joue).
2. Aucune attente de `load`, aucun `overflow: hidden` sur `<body>`.
3. Mesure le LCP au téléphone avant et après (Lighthouse, 2 passages). S'il passe au-delà de 2,5 s, pose la version courte de la fiche.
4. Vérifie : accueil dans un onglet neuf (l'écran joue), rechargement (il ne joue pas), arrivée par une autre page (il ne joue pas), réduction des mouvements (il ne joue pas), JavaScript coupé (pas d'écran, le site s'affiche).
5. Remplace les couleurs et la police par celles du site. Elles sont marquées `/* à remplacer */` quand on ne les a pas vues.
