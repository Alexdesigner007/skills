# 1. La forme du lieu et les gradins

Tout le lieu se décrit par une seule courbe fermée et un décalage. Les gradins, les sièges, le toit et les murs suivent cette courbe. Change la courbe, tout suit.

## La courbe : une superellipse

```js
const A0 = 80, B0 = 47;  // demi-longueur et demi-largeur du bord intérieur, en mètres
const EXP = 2.7;         // 2 = ovale, 2.7 = rectangle arrondi, 4 et plus = presque rectangle
function pt(th, d) {     // point à l'angle th, décalé de d mètres vers l'extérieur
  const c = Math.cos(th), s = Math.sin(th);
  return [(A0 + d) * Math.sign(c) * Math.pow(Math.abs(c), 2 / EXP),
          (B0 + d) * Math.sign(s) * Math.pow(Math.abs(s), 2 / EXP)];
}
```

| Lieu | A0 × B0 | EXP |
|---|---|---|
| Stade de rugby ou de foot | 80 × 47 | 2.7 |
| Aréna de basket | 17 × 10,5 | 3 à 4 |
| Aréna de hockey | 33 × 18 | 3 à 4 |
| Court de tennis | 15 × 9 | 4 |
| Salle de concert de 3 000 places | 22 × 17 | 2,3 |
| Salle ronde | même valeur | 2 |

`A0` et `B0` sont des demi-mesures. Règle : la moitié du terrain, plus 2 à 3 m de dégagement. Trop grand, le terrain flotte dans une dalle vide.

Fer à cheval ou théâtre : garde la courbe, mais ne pose des gradins que sur une partie des angles (par exemple de 20° à 340°).

## Les étages

Un étage se décrit en 5 nombres.

```js
const TRIBUNES = [ // premier rang : décalage et hauteur ; nombre de rangs ; montée par rang ; nombre de blocs
  { nom: 'B', d0: 1.5,  rangs: 30, h0: 1.0,  dh: 0.42, blocs: 36 },
  { nom: 'M', d0: 24.5, rangs: 18, h0: 17.5, dh: 0.52, blocs: 40 },
  { nom: 'H', d0: 37.5, rangs: 36, h0: 29.5, dh: 0.58, blocs: 44 },
];
const PAS = 0.85, LARGEUR = 0.56, ALLEE = 1.3; // profondeur d'un rang, largeur d'un siège, largeur d'une allée
```

Règles de proportion :
1. La montée par rang grandit avec la hauteur (0,42 puis 0,52 puis 0,58 m). Sinon les rangs du haut ne voient pas le terrain.
2. `h0` est la hauteur du sol du premier rang. Un étage commence 2 à 5 m plus haut que la fin du précédent. Ce vide se voit : il donne la hauteur.
3. Vu de haut, un étage avance de 1 à 2,5 m au-dessus du dernier rang du dessous : `d0` = fin du précédent moins 1,5.
4. Un bloc fait 12 à 20 m de large. Calcule le nombre de blocs avec la longueur de la courbe.
5. Pour viser un nombre de places : rangs au total ≈ places × 0,56 ÷ (longueur de la courbe moins blocs × 1,3). Compte les sièges posés, puis ajuste d'un rang.

## Placer à distance égale le long de la courbe

L'angle ne donne pas une distance régulière : les sièges se serrent dans les virages. Mesure la courbe une fois, puis place par distance.

```js
function anneau(d, N = 360) {
  const p = [], cum = [0];
  for (let i = 0; i <= N; i++) p.push(pt((i / N) * Math.PI * 2, d));
  for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return { p, cum, L: cum[N] };
}
```

```js
function surAnneau(r, s) { // point et direction de la courbe à la distance s
  s = ((s % r.L) + r.L) % r.L;
  let i = 1; while (r.cum[i] < s) i++;
  const f = (s - r.cum[i - 1]) / (r.cum[i] - r.cum[i - 1]), a = r.p[i - 1], b = r.p[i];
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, tx: b[0] - a[0], tz: b[1] - a[1] };
}
```

Pour chaque rang : `anneau(d0 + rang * PAS)`, coupé en `blocs` parts égales. Dans chaque part, saute `ALLEE` mètres puis pose un siège tous les `LARGEUR` mètres. Le siège regarde vers l'intérieur : sa direction est la perpendiculaire à la courbe. Avec une scène au bout, tourne les sièges des deux bouts vers la scène.

## Les gradins en béton

Un seul maillage par étage : pour chaque rang et chaque segment de la courbe, une marche (plate) et une contremarche (verticale).

Trois détails font la différence entre « boîtes plates » et « béton » :
1. Des couleurs par sommet : marche claire au nez (1,0), sombre au fond (0,42) ; contremarche sombre en bas (0,32), claire en haut (0,78). On lit chaque marche, sans calculer une seule ombre.
2. Une petite texture de grain répétée (canvas de 256 px, bruit gris).
3. Une façade verticale à l'avant de chaque étage. Sur les étages du dessus, un bandeau lumineux.

Garde ces maillages dans une liste `cibles` : la souris les visera (fiche 4).
