# 7. Les contrôles avant de rendre

Fais chaque contrôle dans le navigateur. Note « Vu », « À corriger » ou « Non vérifié ». Un contrôle « Non vérifié » part dans la liste « À vérifier par vous ».

## A. Le parcours complet

1. Sur le plan : glisser fait tourner le lieu, la molette zoome et dézoome.
2. Le survol d'un bloc l'éclaire et affiche son nom et son prix.
3. Un clic ouvre le bloc. Tout le bloc est doré. Aucune place n'est blanche ni bleue à l'ouverture.
4. Le survol d'un siège l'éclaire et affiche son rang et sa place.
5. Un clic sur un siège emmène la caméra à cette place. La carte affiche ce rang et cette place.
6. Depuis la place : glisser à droite fait venir à droite ce qui était au centre.
7. Retour ramène au bloc. Retour ramène au plan. Plus rien n'est doré ni blanc.
8. Les flèches passent au bloc voisin, dans le bon sens, même en cliquant vite.

## B. Les pièges connus

1. Glisse lentement sur le plan, puis relâche : aucun bloc ne doit s'ouvrir.
2. Si tu as un toit : plonge vers un bloc de l'étage du haut. Un écran rempli d'une couleur unie veut dire que la caméra traverse le toit : à corriger. Sans toit, note « Sans objet ».
3. Si tu as des panneaux ou des écrans : depuis une place, le texte se lit à l'endroit, pas en miroir.
4. Ouvre la console : aucune erreur.
5. Si tu as un mode film : la page ouverte sans paramètre répond à la souris.
6. Chaque nom de classe CSS que tu as ajouté n'apparaît qu'à un seul usage dans la page.

## B bis. Les places et la photo

1. Places sans vue (fiche 8) : les contrôles de la fiche 8. Sans cette fiche, note « Sans objet ».
2. Photo du match (fiche 9) : les contrôles de la fiche 9. Sans cette fiche, note « Sans objet ».

## C. La fluidité

1. Mesure les images par seconde sur le plan, pendant 2 secondes. Seuil : 50 ou plus sur l'ordinateur de la personne.
2. Sous 30 : réduis les triangles par siège, puis le nombre de sièges.

## D. Le fond

1. Aucun nom réel de lieu, de club, de ligue ou de sponsor, sauf accord dit par la personne.
2. Le nombre de sièges annoncé est le nombre compté dans le code (`sieges.length`).
3. Les prix suivent la table des catégories, sans exception.
4. La page s'ouvre par double-clic (mode fichier) ou dit qu'elle a besoin d'internet (mode aperçu).

## E. La relecture par un agent neuf

Fais-la avant de rendre, et avant toute vidéo ou démo. Tu as construit la page : tu ne vois plus ses défauts.

1. Lance un agent neuf (un sous-agent, ou une nouvelle conversation). Donne-lui l'adresse de la page et le parcours : plan, survol, bloc, place, Réserver, retour. Ne lui donne pas ton avis.
2. Demande-lui de faire le parcours en entier dans le navigateur, avec des captures, et de lister ce qui gêne un visiteur.
3. Corrige ce qu'il trouve. Ce que tu ne corriges pas part dans « À vérifier par vous », avec sa raison.

Défauts trouvés par cette relecture sur le stade de Tint Studio, tous passés inaperçus pendant la construction :
1. « Réserver » ne montrait rien : il faut un compteur visible (« Mes billets · 1 »).
2. Un coin de l'interface était illisible sur une vue sombre : il faut un fond sombre derrière le texte.
3. L'étiquette du siège survolé se perdait sur la pelouse : même remède.
4. Le bouton « Plein écran » restait affiché en plein écran.
5. Des places sans vue étaient à vendre (fiche 8).
