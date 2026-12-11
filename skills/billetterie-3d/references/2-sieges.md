# 2. Les sièges, par dizaines de milliers

## Un seul objet pour tous les sièges

Ne crée jamais un objet par siège. Utilise un seul `THREE.InstancedMesh` : une forme de siège, dessinée N fois par la carte graphique.

```js
const inst = new THREE.InstancedMesh(geoSiege, materiau, sieges.length);
sieges.forEach((s, i) => { /* matrice : position + rotation vers le centre */ inst.setMatrixAt(i, m4); inst.setColorAt(i, base[i]); });
```

Garde à côté un tableau simple `sieges[i] = { x, y, z, ry, tribune, bloc, rang, n }`. Toute la logique (survol, prix, caméra) lit ce tableau, jamais la scène 3D.

## Le budget

| Sièges | Triangles par siège | Résultat constaté |
|---|---|---|
| 89 856 | 64 | 120 images par seconde sur un MacBook Pro de 2026 (une seule mesure) |

Au-delà de 6 millions de triangles au total, simplifie le siège. Sur téléphone, vise 4 fois moins.

## La forme : une coque, pas deux boîtes

Deux boîtes (assise et dossier) donnent un rendu de jeu vidéo ancien. Une coque arrondie coûte le même prix.

1. Dessine le profil de côté en 9 points : bord avant de l'assise, assise, pli, dossier, haut du dossier. Cotes en mètres (hauteur, profondeur) : assise de 0,39 à 0,44 de haut, de +0,23 à -0,09 ; pli à (0,46 ; -0,18) ; dossier jusqu'à (0,93 ; -0,24). Largeur : 0,48.
2. Étire ce profil sur 5 colonnes de large.
3. Creuse : l'assise remonte sur les bords, le dossier s'avance sur les bords. Les coins du haut se resserrent.
4. Lisse les normales (`computeVertexNormals` sur une géométrie indexée) et rends les deux faces (`side: THREE.DoubleSide`).

Matériau : `MeshStandardMaterial`, `roughness` vers 0,36, blanc. La couleur vient de chaque siège.

## Les couleurs

1. Un ton par bloc, parmi 3 tons proches : on lit les blocs de loin.
2. Une variation au hasard de ±14 % par siège : les rangs cessent d'être des aplats.
3. Garde ces couleurs dans un tableau `base[i]`. Le survol et la sélection repeignent, puis on revient à `base[i]`.
4. Trois couleurs d'état, et pas plus : survol, bloc ouvert, place choisie. Par défaut : bleu clair, doré, blanc. Prends 3 couleurs absentes de la palette des sièges : du doré sur des sièges orange ne se lit pas.

Après chaque `setColorAt`, écris `inst.instanceColor.needsUpdate = true`.

## Viser un siège avec la souris

Ne lance jamais de rayon sur l'`InstancedMesh` : avec 90 000 sièges, chaque mouvement de souris fige la page.

1. **Sur le plan** : lance le rayon sur les gradins (`cibles`). Il rend un point. Cherche le siège le plus proche de ce point dans une grille (cases de 3 m). Son bloc est le bloc survolé.
2. **Dans un bloc** : parcours seulement les sièges du bloc choisi (quelques centaines). Garde ceux dont le centre du dossier est à moins de 0,4 m du rayon. Prends le plus proche de la caméra.
