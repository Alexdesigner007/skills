# 8. Les places sans vue : les fermer d'office

Dans un vrai lieu, certaines places ne voient pas le terrain. Une billetterie ne les vend pas. Si ta page les laisse ouvertes, le visiteur clique, la caméra arrive, et il regarde un mur.

Trois obstacles reviennent :
1. Le vomitoire (le couloir qui sort dans la tribune) : les places juste derrière regardent dans le trou.
2. L'avant de la tribune du dessus : il coupe le haut de la vue des derniers rangs.
3. Un écran géant ou un poteau, posé trop près.

## La règle

Une place est fermée si un obstacle est à moins de 12 m de l'œil, dans le regard vers le terrain.

1. Pose l'œil à 1,4 m au-dessus du sol du rang (même hauteur que la caméra de la fiche 4).
2. Lance 7 rayons depuis l'œil : un droit vers le centre du terrain, puis six autour (un peu plus haut, un peu plus bas, à gauche, à droite). Écarts conseillés : 0,35 rad de côté, de +0,25 à -0,2 rad en hauteur.
3. Limite chaque rayon à 12 m (`raycaster.far = 12`).
4. Un rayon qui touche un obstacle ferme la place.
5. Ignore tout ce qui est plus bas que le premier rang du bloc + 1,2 m : le sol, la piste et le muret du bord du terrain. Sinon tout le premier rang se ferme.
6. Ignore les gradins du bloc lui-même et les sièges : ils sont sous l'œil, pas devant.

Pour que ce soit rapide :
1. Ne lance pas les rayons sur toute la scène. Garde seulement les triangles à moins de 14 m du bloc, dans une seule géométrie de travail. Jette-la après le calcul (`dispose()`).
2. Calcule un bloc au moment où on l'ouvre, pas tous au chargement.

## Le calcul fait d'avance

Constaté sur le stade de Tint Studio (85 202 sièges) : 0,6 s de gel à l'ouverture de chaque bloc. On le voit à l'écran.

Si tu vois ce gel :
1. Ouvre les blocs un par un dans la console, une seule fois. Garde la liste des places fermées.
2. Écris-la dans la page : une constante `SANS_VUE = { sieges: 85202, places: [...] }`. En mode dossier, elle peut aller dans un fichier JSON à côté.
3. Au chargement, utilise la liste seulement si `SANS_VUE.sieges === sieges.length`. Si le lieu a changé, la liste est fausse : la page recalcule bloc par bloc.

Ordre de grandeur constaté : 10 656 places fermées sur 85 202 (12,5 %). Sur ton lieu, le chiffre sera différent.

## L'affichage

1. Une place fermée a la couleur des places prises : sombre, sans survol, sans clic.
2. Une place gardée exprès (par exemple la place d'une photo, fiche 9) ne passe pas par le calcul.

## Contrôle

1. Ouvre un bloc derrière un vomitoire : les places juste derrière le trou sont fermées.
2. Ouvre un bloc sous une tribune : les derniers rangs sous l'avant sont fermés.
3. Le premier rang de chaque bloc est ouvert.
4. Clique trois places ouvertes au hasard : chacune voit le terrain.
