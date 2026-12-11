# 6. Les prix par catégorie

Une vraie billetterie vend par catégories, pas par étage. Deux blocs de deux étages différents peuvent avoir le même prix.

## La règle

Le prix dépend de deux choses : l'étage et la position autour du terrain.

1. Trouve la position du bloc avec l'angle de son centre, ramené à la forme : `angle = atan2(z / B0, x / A0)`. À moins de 35° d'un bout du terrain : « virage » (derrière les buts ou les poteaux). À moins de 22° du milieu d'un grand côté : « centrale ». Le reste : « latérale ».
2. Range chaque couple étage et position dans une catégorie.

| Catégorie | Où | Prix d'exemple |
|---|---|---|
| 1 | étage du milieu, centrale | 150 € |
| 2 | bas centrale, milieu latérale | 110 € |
| 3 | bas latérale, haut centrale | 80 € |
| 4 | haut latérale, virages du bas et du milieu | 50 € |
| 5 | haut, virage | 25 € |

Adapte la table à ce qu'on regarde :
1. Rugby, foot : le milieu vaut plus que le bas. On lit mieux le jeu avec un peu de hauteur.
2. Basket, hockey, tennis : le bas vaut plus que le haut.
3. Concert, théâtre : le prix baisse avec la distance à la scène. Le parterre de face vaut le plus.
4. Lieu à 2 étages : bas centrale ; puis bas latérale et haut centrale ; puis bas virage et haut latérale ; puis haut virage.

## Avec une scène au bout

| Catégorie | Où | Prix d'exemple |
|---|---|---|
| 1 | parterre avant, au centre | 120 € |
| 2 | parterre avant sur les côtés, parterre milieu au centre | 95 € |
| 3 | parterre milieu sur les côtés, parterre arrière au centre, balcon de face | 70 € |
| 4 | parterre arrière sur les côtés, balcon de biais | 50 € |
| 5 | balcon sur le côté de la scène | 30 € |

Position d'un bloc de balcon : l'angle de son centre, vu du milieu de la salle. À plus de 135° de la scène : face. De 80° à 135° : biais. À moins de 80° : côté de scène.

## Ce qu'on affiche

1. Au survol d'un bloc : « Bloc M30 · dès 150 € ».
2. Sur la carte : la tribune, la position et la catégorie en une ligne, puis le prix.
3. Écris les prix comme des exemples. Demande les vrais à la personne. Si elle ne les donne pas, garde la table et écris « prix d'exemple » dans ton rendu.

## Contrôle

Fais le tour de tous les blocs et compte les couples (étage, position, prix). Tu dois trouver exactement les lignes de ta table, sans prix isolé.
