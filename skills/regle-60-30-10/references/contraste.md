# Vérifier les paires de couleurs

Teste séparément texte et fond, titre et fond, libellé et bouton, puis les repères nécessaires pour identifier les contrôles. Sur un dégradé ou une image, vérifie la zone la moins contrastée derrière les lettres. Si le fond effectif reste inconnu, indique « Non vérifié ». Résous les transparences avant calcul. Ne conclus jamais à la conformité du site entier.

Pour deux couleurs sRGB opaques, utilise le calculateur fourni si tu peux exécuter du code depuis la racine du skill.

```sh
python3 scripts/contraste.py '#122213' '#56E048'
```

Pour un calcul alternatif, convertis chaque canal en fraction de 255. Si cette fraction vaut au plus 0,04045, divise-la par 12,92. Sinon, élève ((fraction + 0,055) / 1,055) à la puissance 2,4. Calcule la luminance avec 0,2126 R + 0,7152 V + 0,0722 B sur les canaux convertis. Divise la luminance la plus forte augmentée de 0,05 par la plus faible augmentée de 0,05. Compare avant d’arrondir. Sans calcul fiable, ne donne aucun rapport inventé.

* [WCAG 2.2, contraste du texte](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Vise 4,5 pour 1 en texte courant. Le seuil de 3 pour 1 s’applique dès 24 px CSS ou 14 points en gras, environ 18,67 px CSS. En cas de doute, garde 4,5 comme cible prudente et signale la taille inconnue.
* [WCAG 2.2, contraste des éléments graphiques](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Vérifie 3 pour 1 contre les couleurs adjacentes pour les informations visuelles nécessaires à l’identification du contrôle ou de son état. Une bordure décorative ne suffit pas à conclure à un échec.

Si une paire échoue, essaie d’abord d’inverser le libellé clair et sombre avec une teinte de la palette. Recalcule. Si nécessaire, propose une variante de luminosité en précisant qu’elle est nouvelle. Conserve les indices autres que la couleur, comme un soulignement et un contour de focus.
