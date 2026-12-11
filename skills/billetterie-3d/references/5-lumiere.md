# 5. La lumière d'un soir de match

Un lieu éclairé de partout a l'air d'une maquette en plastique. Un soir de match a trois niveaux : le terrain brille, les tribunes sont dans une pénombre bleue, quelques lumières éblouissent.

## Les trois niveaux

1. **Le terrain éclaire le lieu.** Pose 2 lumières ponctuelles (`PointLight(couleur, force, 0, 2)`) au-dessus du terrain, à 0,45 × `A0` de chaque côté du centre. Hauteur : celle du milieu des tribunes (26 m pour un stade de 50 m de haut). Force : 6 000 à 7 500 pour un stade, 1 500 pour une aréna. Une force de 1 donne du noir. Elles éclairent les rangs du bas, et de moins en moins les rangs du haut. Cette baisse donne la profondeur.
2. **Une pénombre bleue partout.** Une lumière de ciel bleutée (`HemisphereLight`) et une ambiance blanche faible. Sans elles, le dos des sièges est noir. Ajoute 2 lumières directionnelles faibles (0,7 et 0,5) : elles font briller les coques.
3. **Des sources qui éblouissent.** Bandeaux des façades, projecteurs, panneaux, écrans géants. Donne-leur une couleur plus forte que 1 (multiplie la couleur par 1,1 à 7 : 1,1 pour une ligne discrète, 2,5 pour un bandeau, 7 pour un projecteur). Ce dépassement nourrit le halo.

Le terrain lui-même ne reçoit pas la lumière : matériau `MeshBasicMaterial` avec sa texture, multiplié par 1,35. Il reste égal et lumineux.

## Le halo (bloom), écrit à la main

Three.js en script classique n'apporte pas le post-traitement. Le halo tient en 40 lignes :

1. Dessine la scène dans une cible `HalfFloatType` (elle garde les valeurs au-dessus de 1), avec 4 échantillons d'anticrénelage.
2. Garde ce qui dépasse 1. Réduis à la moitié, floute en deux passes (horizontale, verticale, 9 points).
3. Refais-le au quart, au huitième, au seizième.
4. Additionne les quatre flous à l'image, avec une force de 0,5.
5. Applique à la fin, et seulement là, la courbe de tons (`ACESFilmicToneMapping`) et la conversion vers l'écran : dans un `ShaderMaterial`, termine par `#include <tonemapping_fragment>` puis `#include <colorspace_fragment>`.

Ajoute un léger assombrissement des coins (vignette). Il concentre le regard.

## Vue de haut et vue de la place : deux réglages

Lis la hauteur de la caméra et règle la lumière avec elle.

| | Vue de haut | Sous le toit |
|---|---|---|
| Lumière de ciel | 0,34 | 1,15 |
| Ambiance blanche | 0,14 | 0,55 |
| Lumières du terrain (stade) | 7 500 | 6 000 |
| Toit | caché | visible, éclairé par dessous |

Vue de haut, garde ce qui dit « c'est un stade » : le bord du toit en anneau lumineux, les mâts avec un feu en tête, la façade avec ses colonnes de lumière, des lampadaires sur le parvis. Sans ces pièces, le lieu flotte dans le noir et on ne comprend pas sa hauteur.

## Le toit

1. Une bande de verre au bord intérieur, presque transparente.
2. Une sous-face en métal, chaude près des lampes, sombre vers l'extérieur (couleurs par sommet).
3. Des poutres fines en rayons, deux rangées de petites lampes chaudes, une ligne de projecteurs blancs au bord.
4. Tous ses matériaux sont transparents : on règle leur opacité d'un coup pour le faire apparaître.

## Le brouillard

Un brouillard noir fond le lointain dans la nuit. Fais-le commencer plus loin que la caméra du plan, zoom arrière compris, sinon il éteint le lieu vu de haut.
