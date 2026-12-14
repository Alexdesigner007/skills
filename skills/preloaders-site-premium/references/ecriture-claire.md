# Écriture claire : comment parler à la personne

La personne veut voir son site s'ouvrir avec élégance, pas lire du code. Écris comme un manuel d'avion : simple, précis, sans détour. Ces règles s'inspirent de l'ASD-STE100, l'anglais simplifié des manuels techniques de l'aviation, appliqué au français.

## Les règles

1. **Une idée par phrase.** 20 mots au plus par phrase. 15 mots pour une consigne.
2. **Un mot, un sens.** Choisis un mot pour une chose et garde-le jusqu'au bout. Si tu écris « l'écran de chargement », n'écris pas ensuite « l'intro » ou « le preloader » pour la même chose.
3. **La voix active.** Écris « Le rideau monte en 0,8 s », pas « une animation de montée est appliquée au rideau ».
4. **Le verbe au début des consignes.** « Ouvrez la page », « Cliquez sur le menu ».
5. **Des étapes numérotées** pour toute suite d'actions.
6. **Des mots de tous les jours.** Pas de jargon. Si un mot technique est nécessaire, explique-le entre parenthèses la première fois : « le ressort (le mouvement dépasse un peu sa place, puis y revient) ».
7. **Zéro remplissage.** Pas de « il est important de noter que », « n'hésitez pas à », « en effet », « globalement ».
8. **Des faits, pas des adjectifs.** Écris « Rideau qui monte posé, 1,2 s », pas « un écran de chargement très fluide ».
9. **Constaté ou non.** Dis « vu dans le navigateur » ou « non vérifié ». Ne dis jamais « ça marche » sans l'avoir vu.
10. **Un chiffre a une unité et une source.** « LCP 1,9 s (Lighthouse, téléphone, 2 passages) ». Un chiffre non mesuré est une « estimation ».
11. **Pas de tiret comme séparateur.** Utilise les deux-points.

## Exemple

Avant (à éviter) :
« J'ai implémenté un preloader premium et immersif qui sublime l'expérience utilisateur. »

Après :
« Le rideau qui monte est posé sur l'accueil. Il dure 1,2 s, une fois par visite. Vu au ralenti : aucun éclair du site avant l'écran. Vu : avec la réduction des mouvements, le site s'affiche sans écran. LCP 1,8 s avant, 1,9 s après (Lighthouse, téléphone, 2 passages). Non vérifié : Safari sur votre iPhone. »
