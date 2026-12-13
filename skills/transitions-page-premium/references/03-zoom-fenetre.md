# 3. Le zoom de fenêtre

À voir en vrai : https://www.coffee-tech.com/ (de « Technology » à « About »).
Idées de départ : `frame.ts` dans https://github.com/codrops/interlude (Manoela Ilic, MIT), écrit avec GSAP : lis-le pour l'idée seulement ; démo « Circle » de https://view-transitions.chrome.dev (Bramus Van Damme, Apache 2.0) pour la technique `clip-path` avec la transition de vue.

## Ce que fait la transition

Le visiteur clique. L'ancienne page monte de 300 px et s'assombrit. La nouvelle page s'ouvre depuis une petite fenêtre en bas de l'écran, qui grandit jusqu'à remplir l'écran. Le contenu de la nouvelle page monte en même temps.

À quoi elle sert : le visiteur a l'impression d'entrer dans la page, comme on ouvre une porte. Elle va bien à un site qui montre des objets ou des lieux.

Réglages relevés sur coffee-tech.com (lus dans son code) :
1. Tout dure 0,7 s. Courbe : `cubic-bezier(0.6, 0.3, 0.01, 0.99)`.
2. Fenêtre de départ : `clip-path: inset(90% 30% 15% 29%)`. `inset` découpe la page : 90 % en haut, 30 % à droite, 15 % en bas, 29 % à gauche.
3. Ancienne page : `translateY(-300px)`, voile noir à 40 %.
4. Contenu de la nouvelle page : de `translateY(300px)` à 0.
5. Au téléphone, le site passe à un fondu de 0,4 s.

Réglage de départ conseillé : une fenêtre un peu plus grande au départ, pour qu'on la voie tout de suite : `inset(62% 30% 6% 30% round 16px)`.

## Site classique (CSS seul)

```css
/* Idée : coffee-tech.com ; technique : view-transitions.chrome.dev (Bramus Van Damme, Apache 2.0). Réécrit pour ce skill. */
@view-transition { navigation: auto; }

.entete { view-transition-name: entete; } /* l'en-tête fixe du site reste en place : mets sa vraie classe */
::view-transition { background: #111111; } /* le fond qui apparaît sous l'ancienne page quand elle monte */
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; }

::view-transition-old(root) {
  animation: zoom-ancienne 0.7s cubic-bezier(0.6, 0.3, 0.01, 0.99) both;
}
::view-transition-new(root) {
  animation: zoom-nouvelle 0.7s cubic-bezier(0.6, 0.3, 0.01, 0.99) both;
}
@keyframes zoom-ancienne {
  to { transform: translateY(-300px); filter: brightness(0.6); }
}
/* La fenêtre montre le milieu de la nouvelle page, là où il y a du contenu, et monte en s'ouvrant. */
@keyframes zoom-nouvelle {
  from { clip-path: inset(30% 28% 30% 28% round 16px); transform: translateY(20vh); }
  to { clip-path: inset(0 0 0 0 round 0); transform: none; }
}

/* Téléphone : un fondu court, comme coffee-tech.com */
@media (max-width: 767px) {
  ::view-transition-old(root) { animation: zoom-fondu-sortie 0.4s ease both; }
  ::view-transition-new(root) { animation: zoom-fondu-entree 0.4s ease both; }
}
@keyframes zoom-fondu-sortie { to { opacity: 0; } }
@keyframes zoom-fondu-entree { from { opacity: 0; } }
```

`filter: brightness()` sur l'image de l'ancienne page remplace le voile noir de coffee-tech.com. Sur ce site, la fenêtre part du bas de l'écran et le contenu y descend de 300 px. Avec la transition de vue du navigateur, on ne peut pas déplacer le contenu dans la fenêtre : ce skill ouvre donc la fenêtre au milieu de la page, et la fait monter de 20 % de l'écran.

## Next.js

Le même CSS, sur `::view-transition-old(.page)` et `::view-transition-new(.page)`, avec `<ViewTransition default="page">` autour du contenu de chaque page, et le fondu du reste de la page éteint (fiche 0, partie C, Next.js).

## Contrôles propres à cette transition

1. Au ralenti : la fenêtre part du milieu et monte en s'ouvrant, sans saut à la fin.
2. L'en-tête fixe ne monte pas avec l'ancienne page : sinon, donne-lui un `view-transition-name`.
3. Au départ, la fenêtre montre du contenu, pas une carte vide.
4. Au téléphone : fondu court, pas de zoom.
