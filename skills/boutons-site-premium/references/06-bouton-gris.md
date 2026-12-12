# 6. Le bouton gris qui dit ce qui manque

Lectures : CSS-Tricks, article sur les boutons désactivés (« Making Disabled Buttons More Inclusive ») | MDN, page `aria-disabled`.
Pour une bulle en React : https://github.com/radix-ui/primitives (Popover, WorkOS, MIT). Pas le Tooltip de Radix : il s'ouvre au survol et au focus, jamais au toucher.

## Ce que fait le bouton

Tant que le formulaire n'est pas complet, le bouton est gris. Le visiteur le touche quand même : une bulle dit ce qui manque (« Choisissez une heure »), et le champ qui manque s'entoure de couleur.

À quoi il sert : le visiteur ne reste jamais bloqué devant un bouton mort. Il sait quoi faire pour finir sa réservation. Pose-le sur le bouton d'envoi d'un formulaire en plusieurs choix (date, heure, nombre de personnes).

Réglage de départ : la bulle apparaît en 0,15 s, reste 2,5 s ou jusqu'au prochain geste.

## La règle qui compte

N'utilise pas l'attribut `disabled`. Un bouton `disabled` ne reçoit plus le focus et ne réagit plus au toucher : le visiteur au clavier ne saura jamais ce qui manque. Utilise `aria-disabled="true"` : le bouton garde le focus et réagit.

## Next.js

1. `<button aria-disabled={!complet} onClick={...}>`. Au clic, si incomplet : affiche la bulle, place le focus sur le premier champ vide, ne fais rien d'autre.
2. La bulle : par défaut, un simple `<p role="status">` sous le bouton, présent dans la page dès le chargement. Un Popover Radix si le site veut une vraie bulle. Le texte dit le premier manque seulement.
3. Le bouton reste gris (couleur atténuée, curseur `not-allowed` à la souris) mais lisible : contraste 4,5 pour 1 au moins sur son texte.
4. Quand tout est rempli, le bouton reprend sa couleur : un calque gris posé dessus s'efface (`opacity`, 0,2 s). Il ne bouge pas.

## Site classique

1. Même principe : `aria-disabled`, et un script qui intercepte le clic.
2. Formulaire d'une extension WordPress : elle valide déjà les champs. Garde sa validation ; ajoute seulement le message au-dessus du bouton.

## Contrôles propres à ce bouton

1. Au clavier : Tab atteint le bouton gris, Entrée affiche la bulle et place le focus sur le champ vide.
2. Le lecteur d'écran lit la bulle.
3. Le texte du bouton gris se lit (contraste).
