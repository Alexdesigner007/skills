# 8. Les contrôles avant de rendre

Fais chaque contrôle dans le navigateur. Note « Vu », « À corriger » ou « Non vérifié ». Un contrôle « Non vérifié » part dans la liste « À vérifier par vous », avec la façon de le faire en 2 minutes.

En mode conseil (sans terminal), tu ne fais aucun contrôle. Les contrôles de cette fiche vont dans la partie « À donner à votre développeur ». Le patron reçoit seulement le test de 2 minutes (fiche mère, étape 6).

Pas de navigateur que tu peux piloter ? Un navigateur automatique (Playwright) fait l'affaire : son réglage `reducedMotion: 'reduce'` remplace le menu de Chrome. Si Playwright n'a pas ses navigateurs, il peut utiliser le Chrome installé (`channel: 'chrome'`). Sinon, chaque contrôle passe dans « À vérifier par vous ».

## A. Chaque effet

1. Les contrôles propres à l'effet, en bas de sa fiche.
2. L'effet sert l'action du site : dis en une phrase ce qu'il fait faire au visiteur.

## B. La réduction des mouvements

1. Active `prefers-reduced-motion: reduce` (fiche 0, B), recharge.
2. Parcours toute la page : tout le contenu se lit, rien ne glisse, aucun défilement doux, aucun curseur.

## C. Le téléphone

1. Largeur 375 px, en mode tactile.
2. Aucun effet de survol collé, aucun curseur, aucune information perdue.
3. Rien ne dépasse sur le côté.
4. Défilement naturel au doigt.

## D. La vitesse

1. Lance Lighthouse (outils de développement de Chrome, onglet Lighthouse, mode téléphone) avant et après les effets, sur la même page. Mesure la version de production (Next.js : `npm run build` puis `npm start`), jamais le mode développement. Fais 2 passages chaque fois : la note varie d'un passage à l'autre. En terminal : `npx lighthouse <adresse> --only-categories=performance --chrome-flags="--headless=new"` (mode téléphone par défaut). Curseur posé (effet 5) : un passage de plus avec `--preset=desktop`, car le mode téléphone ne le charge pas.
2. Compare LCP, CLS et TBT (le temps où la page ne répond pas, proche de l'INP en laboratoire). Seuils de la fiche 0, C.
3. Si une mesure passe de « bon » à « à améliorer » : trouve l'effet en cause, allège-le ou propose de le retirer. Dis le coût à la personne ; elle tranche.
4. Sans Lighthouse : demande-lui de lancer https://pagespeed.web.dev sur l'adresse d'essai et de te donner les chiffres.

## E. Le code

1. Console du navigateur : aucune erreur due aux effets. Une erreur qui ne vient pas des effets (icône du site manquante, script d'une extension) se signale en une ligne. Un avertissement de Motion sous la réduction des mouvements, en mode développement, est normal.
2. Next.js, ou site classique avec swup : changer 5 fois de page, aucun effet en double (un seul curseur, un seul défilement doux).
3. Chaque bibliothèque n'est chargée qu'une fois par page (onglet Réseau : un seul `gsap`).
4. Chaque fichier d'effet cite son dépôt, son créateur et sa licence en commentaire.
5. Next.js : le site se construit sans erreur (`npm run build`).
6. Site classique sans npm : la page fonctionne servie par un serveur local, et en navigation privée (sans cache).

## F. La relecture par un regard neuf

Tu as posé les effets : tu ne vois plus leurs défauts.

1. Si tu peux lancer un agent neuf (un sous-agent, ou une nouvelle conversation), donne-lui l'adresse de la page et la liste des effets, sans ton avis. Demande-lui de parcourir la page à l'ordinateur et au téléphone, et de dire ce qui gêne un visiteur.
2. Sinon, demande à la personne de faire ce parcours.
3. Corrige ce qui touche aux effets. Ce que tu ne corriges pas part dans « À vérifier par vous », avec sa raison. Un défaut hors des effets (bouton sans destination, contraste faible) se signale en une ligne, sans le corriger sans accord.
