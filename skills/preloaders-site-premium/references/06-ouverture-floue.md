# 6. L'ouverture floue

À voir en vrai : https://www.aupalevodka.com/en/ (premier chargement, onglet neuf). Le site demande d'abord l'âge du visiteur : l'ouverture joue juste après la réponse « Yes ».
Idée d'origine et crédits : aucun dépôt cité : code écrit de zéro. Le site anime son haut de page avec anime.js 4.2.2 (Julian Garnier, MIT) ; ce code n'en a pas besoin.

## Ce que fait l'écran

1. Le visiteur voit une page blanche.
2. La vidéo du haut de page s'ouvre depuis le centre : elle grandit, penchée, et se découpe du bas vers le haut, avec des coins arrondis.
3. Elle est floue, puis devient nette.
4. Ses coins redeviennent droits quand elle remplit l'écran.
5. Pendant ce temps, les lignes du titre montent l'une après l'autre, puis la petite vidéo, le texte et le bouton.

Il n'y a pas d'écran à part : c'est le haut de page qui joue l'écran de chargement. Le calque `#chargement` n'est qu'un aplat blanc pour la toute première image.

À quoi il sert : la première image est le produit, sans logo d'attente. Il va à une marque qui a une belle vidéo ou une belle photo (boisson, mode, hôtel, voyage, immobilier de prestige).

## Les réglages

Relevés sur aupalevodka.com le 14 décembre 2026, lus dans `/_astro/Hero.e8IbyQZu.js` (la frise du haut de page) et `/_astro/TweenText.rYyjC-zX.js` (les deux mouvements de base). Arrondi : `calc(var(--spacing) * 4)`, avec `--spacing: .25rem` (lu dans `index.BI9LBDU3.css`) : 1rem.

| Temps | Ce qui bouge | Durée | Courbe |
|---|---|---|---|
| 0 s | Tout le haut de page : flou de 15 px à 0 | 2,5 s | `outExpo` |
| 0 s | La vidéo : de `scale(0) skewX(12deg) skewY(10deg)`, opacité 0, découpe `inset(100% 0 0 0 round 1rem)` à sa place, découpe `inset(0 round 1rem)` | 0,8 s | `outExpo` |
| 0,8 s | La vidéo : coins de 1rem à 0 | 0,8 s | `outExpo` |
| 0,5 s | 3 lignes du titre, 0,1 s d'écart : de `translateY(100%) skewX(10deg) scale(1.04)`, opacité 0, à leur place | 0,7 s annoncée | ressort |
| 0,7 s | La petite vidéo : même mouvement que la grande | 0,8 s | `outExpo` |
| 0,9 s | Les lignes du texte puis le bouton, 0,1 s d'écart : même mouvement que le titre | 0,7 s annoncée | ressort |

Les courbes :
1. `outExpo` d'anime.js : approchée par `cubic-bezier(0.16, 1, 0.3, 1)`.
2. Le ressort (le mouvement dépasse un peu sa place, puis y revient) : `spring({ bounce: 0.214, duration: 700 })`. Recalculé avec la formule d'anime.js : il dure 1,18 s jusqu'au repos et dépasse de 1,8 %. Le code le rend avec `linear()`, point par point.
3. Les temps 0,5 s, 0,7 s et 0,9 s sont déduits des positions de la frise (`"<-=100"`, `"<<-=200"`, `"<<+=200"`) : à vérifier à l'œil.

Durée totale : 2,5 s (la fin du flou). Le mouvement visible finit vers 2,3 s.

Non vu en vrai pendant le relevé : le site ouvre d'abord une question d'âge, à laquelle seul le visiteur répond. Le mouvement décrit vient du code, et notre test l'a rejoué.

Un changement par rapport à aupalevodka.com : le site floute tout le haut de page, texte compris. Ici seule la vidéo est floue (fiche 0, partie A : jamais de flou sur toute la page, pour le téléphone).

## Le code

Remplace les classes `.haut-de-page-*` par celles du haut de page du site. `.haut-de-page-media` va sur le bloc qui contient la vidéo (Webflow : l'élément « Background Video » ; ailleurs : le `<div>` autour de `<video>`), jamais sur `<video>` seule. Pas de petite vidéo en bas : supprime `.haut-de-page-carte` et sa règle. Chaque ligne de texte a `--i` = son rang. Le titre doit avoir `overflow: clip` : les lignes montent depuis son bord bas.

```html
<div id="chargement" aria-hidden="true"></div>

<!-- Le haut de page du site, avec ces classes : -->
<section class="haut-de-page">
  <div class="haut-de-page-media" aria-hidden="true"></div>
  <h1 class="haut-de-page-titre">
    <span style="--i:0">Né des grandes</span><span style="--i:1">vallées</span><span style="--i:2">du Nord.</span>
  </h1>
  <div class="haut-de-page-bas">
    <div class="haut-de-page-carte"></div>
    <div class="haut-de-page-legende">
      <p style="--i:0">Une eau claire, un grain choisi, une distillation lente.</p>
      <a style="--i:1" href="#suite">Découvrir notre histoire</a>
    </div>
  </div>
</section>
```

Dans le `<head>` : le script de la fiche 0, partie B, tel quel, puis le style.


```css
/* 6. L'ouverture floue : idée relevée sur aupalevodka.com, code écrit de zéro (skill preloaders-site-premium, MIT). */
:root {
  --chargement-fond: #ffffff;
  --ch-vitesse: 1;          /* 1 = réglages d'aupalevodka.com (2,5 s) ; 0.48 = version courte (1,2 s) */
  --ch-k: var(--ch-vitesse);
  --ch-rayon: 1rem;
  --ch-expo: cubic-bezier(0.16, 1, 0.3, 1);   /* outExpo d'anime.js, approché */
  /* Ressort d'anime.js (bounce 0.214, 0,7 s), recalculé point par point : dépasse de 1,8 %. */
  --ch-ressort: linear(0, 0.106, 0.318, 0.537, 0.719, 0.85, 0.935, 0.984, 1.008, 1.017,
                       1.018, 1.015, 1.011, 1.007, 1.004, 1.002, 1.001, 1);
}
@media (max-width: 767.98px) {
  :root { --ch-k: calc(var(--ch-vitesse) * 0.8); }
}

/* Le calque : un aplat du fond, qui couvre la toute première image puis s'efface. */
#chargement { display: none; }
@media (prefers-reduced-motion: reduce) { #chargement { display: none !important; } }
html.avec-chargement #chargement {
  display: block; position: fixed; inset: 0; z-index: 2147483000;
  background: var(--chargement-fond); pointer-events: none;
  animation: ch6-calque calc(0.3s * var(--ch-k)) ease-out 0s both;
}

/* Le haut de page joue l'écran. Remplace les classes par celles du site. */
html.avec-chargement .haut-de-page { background: var(--chargement-fond); }

html.avec-chargement .haut-de-page-media {
  transform-origin: 50% 50%;
  animation:
    ch6-ouvre calc(0.8s * var(--ch-k)) var(--ch-expo) 0s both,
    ch6-coins calc(0.8s * var(--ch-k)) var(--ch-expo) calc(0.8s * var(--ch-k)) forwards,
    ch6-net calc(2.5s * var(--ch-k)) var(--ch-expo) 0s both;
}
html.avec-chargement .haut-de-page-carte {
  animation: ch6-ouvre calc(0.8s * var(--ch-k)) var(--ch-expo) calc(0.7s * var(--ch-k)) both;
}
/* Chaque ligne de texte : --i = son rang, 100 ms d'écart. */
html.avec-chargement .haut-de-page-titre > span {
  animation: ch6-texte calc(1.18s * var(--ch-k)) var(--ch-ressort)
    calc((0.5s + var(--i) * 0.1s) * var(--ch-k)) both;
}
html.avec-chargement .haut-de-page-legende > * {
  animation: ch6-texte calc(1.18s * var(--ch-k)) var(--ch-ressort)
    calc((0.9s + var(--i) * 0.1s) * var(--ch-k)) both;
}

@keyframes ch6-calque { to { opacity: 0; visibility: hidden; } }
@keyframes ch6-ouvre {
  from {
    scale: 0; transform: skew(12deg, 10deg); opacity: 0;
    clip-path: inset(100% 0 0 0 round var(--ch-rayon));
  }
  to {
    scale: 1; transform: skew(0deg, 0deg); opacity: 1;
    clip-path: inset(0 0 0 0 round var(--ch-rayon));
  }
}
@keyframes ch6-coins {
  from { clip-path: inset(0 0 0 0 round var(--ch-rayon)); }
  to { clip-path: inset(0 0 0 0 round 0px); }
}
@keyframes ch6-net { from { filter: blur(15px); } to { filter: blur(0); } }
@keyframes ch6-texte {
  from { translate: 0 100%; transform: skewX(10deg); scale: 1.04; opacity: 0; }
  to { translate: 0 0; transform: skewX(0deg); scale: 1; opacity: 1; }
}


/* À garder hors de l'écran : une ligne de titre par span. */
.haut-de-page-titre { overflow: clip; }
.haut-de-page-titre > span { display: block; }
```

Vu en test : aucun éclair du site avant l'ouverture, aucun calque resté, et au rechargement dans le même onglet, pas d'ouverture.

## Next.js

1. Colle le script dans `app/layout.tsx`, dans `<head>`, avec `<script dangerouslySetInnerHTML={{ __html: "..." }} />`.
2. Ajoute `suppressHydrationWarning` sur `<html>` : le script lui ajoute une classe avant React.
3. Colle le style dans `app/globals.css`, et le calque en premier dans `<body>`.
4. Image du haut de page avec `next/image` : garde `priority`. L'image se charge pendant l'ouverture.

## Site classique

1. WordPress : colle le script et le style dans le `<head>` (extension « en-tête et pied de page », ou `header.php`).
2. Colle le calque juste après `<body>` (crochet `wp_body_open`).
3. Ajoute les classes `.haut-de-page-*` aux blocs du haut de page (Elementor : « Classes CSS » de chaque bloc).
4. Webflow : script et style dans « Head code », calque dans un bloc « Embed » en premier dans le Body, dans un composant commun à toutes les pages.

## Version courte

Écris `--ch-vitesse: 0.48;`. Tout le mouvement garde son ordre et dure 1,2 s au total. Au téléphone : 0,96 s.

## Contrôles propres à cet écran

1. La vidéo a une image d'attente (`poster`) : sinon, elle s'ouvre noire.
2. Au ralenti, la vidéo ne déborde jamais de l'écran quand elle penche.
3. Au téléphone, le flou ne saccade pas. S'il saccade, passez-le de 15 px à 8 px.
4. Sans l'écran (deuxième page vue), le titre garde ses lignes : `display: block` est hors de `html.avec-chargement`.
5. Le texte blanc se lit sur l'image, à toutes les étapes.
