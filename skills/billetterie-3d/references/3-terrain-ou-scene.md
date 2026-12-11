# 3. Ce qu'on regarde : terrain ou scène

C'est le centre de l'image. Il doit briller plus que tout le reste.

## Un terrain (rugby, foot, basket, court)

1. Un plan à plat, matériau `MeshBasicMaterial` : il ne reçoit pas la lumière, il reste égal et lumineux.
2. Une texture dessinée dans un canvas, à 20 points par mètre. Dans l'ordre : le fond (piste ou parquet), l'herbe ou le sol de jeu, des bandes de tonte de 5 m dans les deux sens, un léger grain, puis les lignes blanches de 0,2 m.
3. Multiplie la couleur du matériau par 1,35.
4. Les poteaux, les paniers ou le filet : quelques cylindres blancs, en `MeshBasicMaterial` aussi.
5. Des panneaux lumineux au bord : un ruban de 1 m de haut avec le nom inventé du lieu. Vérifie depuis une place que le texte se lit à l'endroit. S'il est en miroir, inverse le sens de la texture ou tourne le panneau. N'utilise jamais une échelle négative.

## Une scène (concert, théâtre)

1. Une boîte de 20 × 12 × 1,5 m pour un concert, 14 × 10 m pour un théâtre, à un bout du lieu.
2. Un écran lumineux derrière (couleur multipliée par 2) pour un concert. Un cadre de scène et un rideau pour un théâtre.
3. Deux tours de lumière sur les côtés.
4. Aucun gradin derrière la scène.
5. Le parterre est à l'intérieur de la courbe, pas sur elle. Pose des rangs droits face à la scène, tous les 0,9 m, avec une montée de 0,10 à 0,15 m par rang. Coupe chaque rang à 1,5 m du bord de la courbe. Laisse 2 allées de 1,3 m. Un bloc est une case de cette grille. Ajoute le sol du parterre à la liste `cibles`.
6. Les lumières sont au-dessus de la scène, pas au milieu de la salle.

## Un lieu ouvert (fer à cheval, théâtre)

1. La scène est à l'angle 0. Pose les gradins, les sièges et le mur seulement entre un angle de début et un angle de fin. Prends 40° à 320° : à 20°, le balcon passe au-dessus de la scène. Mesure seulement cet arc (`anneau(d)` limité à ces deux angles).
2. Ferme les deux bouts par un mur.
3. Les blocs se comptent sur la partie posée, pas sur le tour complet.
4. Les flèches s'arrêtent au premier et au dernier bloc : elles ne font pas le tour.
5. Le plafond d'une salle se traite comme un toit : caché sur le plan, visible depuis la place.
6. Les murs d'une salle fermée se dessinent d'un seul côté, face tournée vers l'intérieur. Le mur proche de la caméra disparaît et ne cache plus les places.
