# 8. Glisser pour réserver

Dépôt : https://github.com/kokonut-labs/kokonutui, fichier `components/kokonutui/slide-to-confirm.tsx` (Kokonut UI, MIT ; utilise Motion et lucide-react)

## Ce que fait le bouton

Une pastille avec une flèche est posée à gauche d'une piste. Le visiteur la fait glisser jusqu'au bout. La piste se remplit, la pastille montre une coche, le texte dit « Réservé ». S'il lâche avant le bout, la pastille revient à gauche avec un rebond.

À quoi il sert : personne ne réserve par erreur en faisant défiler la page. C'est le geste du téléphone qu'on déverrouille : le visiteur le comprend sans explication. Pose-le au téléphone sur une action qui engage, une seule par page.

Réglage de départ : seuil de réussite à 90 % de la piste. Retour de la pastille par un ressort (`stiffness: 400, damping: 30`). Piste de 56 px de haut au moins.

## Next.js

1. Motion : `drag="x"`, `dragConstraints` sur la piste, `dragElastic={0}`. Au `onDragEnd`, si la pastille a passé 90 %, l'action part ; sinon, retour à 0.
2. Ouvre `slide-to-confirm` de Kokonut UI pour la mise en place.
3. `touch-action: none` sur la pastille seulement (fiche 0, E, point 5).
4. Un simple toucher sur la pastille ne réserve jamais : seul le glisser jusqu'à 90 % compte. Autre voie obligatoire (fiche 0, B, point 6, et règle WCAG 2.5.1 : toute action faite par un geste se fait aussi d'un seul toucher) : un petit bouton « Confirmer » séparé, à côté de la piste, qui marche au doigt et au clavier.
5. À l'ordinateur, la souris glisse mal : affiche un bouton classique au-dessus de 1024 px si le public vient surtout de l'ordinateur.

## Site classique

1. Une pastille déplacée par `pointerdown`, `pointermove`, `pointerup`, avec `setPointerCapture`. 25 lignes de JavaScript.
2. Le retour : une classe qui pose `transition: transform .3s cubic-bezier(0.34, 1.56, 0.64, 1)`.

## Contrôles propres à ce bouton

1. Lâcher à 80 % : la pastille revient, rien ne part.
2. Au téléphone : la page défile encore quand on touche ailleurs que la pastille.
3. Un toucher sur la pastille, sans glisser : rien ne part.
4. Le bouton « Confirmer » séparé réserve, au doigt et au clavier.
