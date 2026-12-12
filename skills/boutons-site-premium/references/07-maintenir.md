# 7. Rester appuyé pour confirmer

Dépôt : https://github.com/kokonut-labs/kokonutui, fichier `components/kokonutui/hold-button.tsx` (Kokonut UI, MIT)
Lecture : Emil Kowalski, « Building a hold to delete component » (emilkowal.ski).

## Ce que fait le bouton

Le visiteur appuie et garde le doigt sur le bouton. Une couleur remplit le bouton de gauche à droite. Au bout, l'action part et le bouton dit « Commandé ». S'il lâche avant, la couleur repart vite en arrière, et rien ne part.

À quoi il sert : le visiteur confirme une action qui coûte (commande payée, annulation, suppression) sans fenêtre « Êtes-vous sûr ? ». Il ne la fait jamais par erreur. Pose-le sur une seule action par page, celle qui engage.

Réglage de départ : remplissage en 1,2 à 1,5 s (courbe `linear` : le temps se voit), retour en 0,2 s quand on lâche. Texte sur le bouton : « Maintenez pour commander ».

## Next.js

1. Le remplissage : un calque coloré par-dessus, animé par `clip-path: inset(0 100% 0 0)` jusqu'à `inset(0 0 0 0)`. C'est la méthode d'Emil Kowalski : `clip-path` ne refait pas la mise en page (exception permise, fiche 0, D).
2. `pointerdown` lance, `pointerup`, `pointerleave` et `pointercancel` arrêtent. L'action part sur `transitionend` (remplissage par `transition`) ou `animationend` (par `@keyframes`), jamais avant. Bloque `contextmenu` sur le bouton : sur Android, l'appui long ouvre ce menu.
3. Ouvre `hold-button` de Kokonut UI pour la version Motion.
4. Clavier : garder Entrée appuyée fait la même chose. Ignore les `keydown` qui ont `e.repeat` : sinon le remplissage repart à chaque répétition de la touche. Autre voie obligatoire (fiche 0, B, point 6) : un lien « ou confirmer ici » qui ouvre une confirmation simple.
5. iPhone : `-webkit-user-select: none` et `-webkit-touch-callout: none` sur le bouton, sinon l'appui long ouvre le menu du système.

## Site classique

1. Le même calque en CSS, une classe `is-holding` posée par `pointerdown`, retirée par `pointerup`.
2. `transition: clip-path 1.3s linear` en appui, `0.2s ease-out` au relâchement.

## Contrôles propres à ce bouton

1. Lâcher à mi-chemin : rien ne part.
2. Garder jusqu'au bout : l'action part une seule fois.
3. Au téléphone : aucun menu système ne s'ouvre pendant l'appui.
4. Avec `reduce` : le remplissage reste (il montre le temps, il ne fait rien bouger), sans rebond à la fin.
