# Examiner trois rôles

| Repère | Première vérification | Deuxième vérification |
|---|---|---|
| 60 % · dominante | Une famille de couleurs structure les grandes surfaces de fond. | Les sections observées gardent cette base ou une variation cohérente, sans grand aplat concurrent. |
| 30 % · secondaire | Le titre et le texte se détachent de leur fond. | Les textes et surfaces secondaires suivent une hiérarchie stable sans détourner l’attention du bouton. |
| 10 % · accent | L’action principale se distingue des actions secondaires et son libellé est lisible. | L’accent reste rare. Les décorations, liens secondaires ou grandes surfaces ne rivalisent pas avec l’action. |

Sur un seul écran, limite la deuxième vérification aux surfaces visibles. Un rappel sur quelques mots du titre peut guider le regard. Une couleur de texte ne doit pas couvrir littéralement 30 % des pixels. Les neutres et les variations d’une teinte peuvent partager un rôle.

Si la personne demande des surfaces chiffrées, indique la zone mesurée, la taille et la méthode. Délimite des zones disjointes, exclus photos et illustrations multicolores, indique la part exclue. Rattache les variantes justifiables au rôle de leur composant. Conserve une catégorie indéterminée. Divise chaque aire par la somme des aires retenues, indéterminées comprises. Sans mesure, donne uniquement les rôles et les cibles. Ne compte jamais les occurrences d’un code couleur dans une feuille de style.

## Trancher les cas ambigus

Regroupe les boutons qui mènent au même résultat. Un bouton répété dans la navigation et dans le premier écran compte comme une seule action. Deux actions différentes traitées avec le même aplat, la même taille et le même contraste échouent au premier test de l’accent si aucune priorité ne se dégage. Si aucun bouton secondaire n’est présent, compare le bouton principal au fond.

Un mot ou une ligne de titre en couleur peut attirer le regard avant le bouton. Accepte ce rappel si le bouton reste le seul contrôle mis en avant et si l’accent ne sert pas aussi de grande surface de fond. Signale une concurrence uniquement en citant un élément précis et la propriété qui rend l’action ambiguë. Distingue une suggestion à tester d’un échec constaté.

Sur une photo en pleine largeur, identifie la base dans les surfaces de l’interface. Un voile peut les unifier. Ne donne pas de teinte de fond opaque ni de contraste exact à partir du seul voile. Un style injecté lors de la compilation, un thème non résolu ou une classe dynamique demandent une vérification dans le rendu. Sans rendu, limite les conclusions aux propriétés dont l’application est établie.

## Exemple du premier écran

Un fond vert citron couvre la page et le bouton blanc se perd dans les autres éléments. Conserve la palette et redistribue-la.

| Repère | Teinte | Placement |
|---|---|---|
| 60 % | Vert forêt `#122213` | Fond et navigation |
| 30 % | Blanc cassé `#F3EDE4` | Texte courant et première ligne du titre |
| 10 % | Vert citron `#56E048` | Bouton principal et quelques mots de la seconde ligne du titre |

Écris le libellé du bouton en vert forêt. Le contraste sur le citron passe de 1,49 pour 1 avec du blanc cassé à 9,61 pour 1 avec le vert forêt. Vérifie que le bouton se distingue toujours lorsque le titre revient à la ligne sur téléphone.
