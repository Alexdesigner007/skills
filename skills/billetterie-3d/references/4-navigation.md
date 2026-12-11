# 4. La navigation : plan, bloc, place

## Trois états, pas plus

| État | Ce qu'on voit | Ce que fait la souris |
|---|---|---|
| `plan` | le lieu entier, de haut | glisser : tourner ; molette : zoomer ; survol : un bloc s'éclaire avec son prix ; clic : ouvre le bloc |
| `bloc` | un bloc de face, à 16 m | survol : un siège s'éclaire avec son rang et sa place ; clic : part vers cette place ; flèches : bloc voisin |
| `siege` | le terrain depuis la place | glisser : tourner la tête ; bouton : réserver |

Le bouton retour remonte d'un cran : de la place au bloc, du bloc au plan. Jamais de la place au plan d'un coup.

## Les règles que les gens remarquent

Chacune vient d'un retour réel pendant la construction du stade.

1. **Rien ne s'allume sans raison.** À l'ouverture, tout le bloc passe en doré : on voit ce qu'on a ouvert. Aucune place n'est blanche tant qu'on n'a pas cliqué. Seul le survol éclaire un siège.
2. **On clique la place, la caméra y va.** Le clic suffit, sans passer par un bouton.
3. **La caméra pivote à plat.** Entre le bloc et la place, elle avance et fait un demi-tour sur le côté. Si tu interpoles seulement le point regardé, elle bascule vers l'avant : c'est désagréable.
4. **L'image suit la main.** Depuis la place, glisser vers la droite fait venir à droite ce qui était au centre, comme quand on tire une photo. Vérifie le signe à l'écran.
5. **Le plan se regarde de biais.** Une caméra à 55° au-dessus de l'horizon montre la hauteur des tribunes. À 70° et plus, le lieu a l'air d'une assiette.

## La caméra

Chaque état donne une cible : position, point regardé, angle de champ.

```js
// plan : orbite. az = tour, el = hauteur (0,95 rad ≈ 55°), r = distance ≈ 2,3 × la demi-longueur extérieure du lieu
//        zoom à la molette entre 0,35 × r et 1,4 × r
// bloc : devant le siège du milieu (le plus proche du centre du bloc), reculé de 1,2 × la largeur du bloc, 16 m au plus, 6 m plus haut, champ 48°
// siege : à 1,4 m au-dessus du sol du rang, regard droit devant le siège, 0,15 rad sous l'horizon, champ 62°
//         avec une scène : le regard vise le milieu de la scène, à 1,6 m de haut
```

Un changement d'état lance un vol : 1,2 s entre plan et bloc, 1,9 s entre bloc et place. Pendant un vol, interpole la position avec une courbe douce (lente, rapide, lente).

Le demi-tour à plat : calcule l'angle horizontal et l'angle vertical du regard au départ et à l'arrivée. Interpole ces deux angles, pas le point regardé.

## Les pièges

1. **Clic ou glisser.** Au-delà de 4 points de déplacement, c'est un glisser. Mesure la distance depuis le point d'appui, pas entre deux mouvements. Sinon un glisser lent est pris pour un clic et ouvre un bloc.
2. **Pas de clic sur le lieu pendant un vol.** Ignore les clics sur le canvas tant que la caméra vole. Les flèches et le bouton retour restent actifs.
3. **Le bloc voisin.** Choisis-le par sa position dans le lieu, pas par sa position à l'écran : l'écran bouge pendant le vol. Calcule la droite de celui qui regarde le bloc depuis le terrain, puis prends parmi `bloc + 1` et `bloc - 1` celui qui est de ce côté. Dans un lieu ouvert, cache la flèche au dernier bloc.
4. **Le toit, si tu en poses un.** Cache-le sur le plan, sinon il couvre les places. Fais-le apparaître seulement quand la caméra est passée dessous. S'il apparaît plus tôt, la caméra le traverse et l'écran se remplit de sa couleur.
5. **L'heure.** Ne lis pas l'horloge du navigateur dans la logique. Passe l'heure en paramètre (`pas(ms)`). Tu pourras ainsi rejouer un parcours image par image.
6. **Le mode film.** Si tu ajoutes un mode qui joue le parcours tout seul (pour une vidéo), il ignore la souris. Ne le déclenche jamais par un paramètre d'adresse courant. Constaté : `?v=`, `?t=` et `?auto`, ajoutés pour forcer le rechargement, ont passé la page en mode film. Un outil de test automatique (Playwright) met `navigator.webdriver` à vrai : si ton mode film s'allume sur ce signal, force-le à faux pour tester la souris.
7. **Les noms de classe CSS.** Un nom court et courant (`.vue`, `.carte`, `.photo`) est peut-être déjà pris dans la page. Constaté : la photo de la fiche 9 a reçu la classe `.vue` d'une étiquette centrée, avec son `translateX(-50%)`. Elle s'est décalée d'une demi-largeur d'écran. Cherche le nom dans la page avant de l'utiliser, ou cible la pièce par son `id`.
8. **Le regard autour.** Depuis la place, borne l'angle (pas de demi-tour vers le fond de la tribune) et garde une vitesse lente. Constaté : à pleine vitesse, un petit geste fait tourner la tête trop loin.

## L'interface

Peu de pièces, toutes en HTML par-dessus le canvas :
1. Une étiquette qui suit la souris : « Bloc M30 · dès 150 € », puis « Rang 10 · Place 14 ».
2. Une carte en bas à gauche : tribune, bloc, rang, place, prix, bouton. Depuis la place, le bouton dit « Réserver » : il ajoute la place aux billets et l'affiche en haut (« Mes billets · 1 »). Le compteur pulse une fois à chaque ajout : sans signe visible, on croit que le clic n'a rien fait. Au retour dans le bloc, la place réservée reste dorée.
3. Un bouton retour en haut à gauche, qui dit où il ramène : « ← Bloc M30 » ou « ← Plan du lieu ».
4. Deux flèches rondes sur les côtés, dans l'état `bloc`.

Toute pièce de texte posée sur la 3D a un fond sombre à demi opaque (par exemple `#04060ccc`) : l'étiquette qui suit la souris, la carte, les coins. Le fond 3D change de lumière à chaque vue. Un texte blanc sans fond devient illisible sur la pelouse ou sur un projecteur. Le siège survolé passe en blanc vif, pour se détacher des couleurs de prix.

Si tu ajoutes un bouton « Plein écran », cache-le une fois en plein écran (événement `fullscreenchange`). La touche Échap suffit pour sortir.

Mets `pointer-events: none` sur le calque de l'interface et `pointer-events: auto` sur les seuls boutons. Sinon l'interface vole les clics du canvas.
