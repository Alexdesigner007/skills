# 12. Les contrôles avant de rendre

Fais chaque contrôle dans le navigateur. Note « Vu », « À corriger » ou « Non vérifié ». Un contrôle « Non vérifié » part dans la liste « À vérifier par vous », avec la façon de le faire en 2 minutes.

En mode conseil (sans terminal), tu ne fais aucun contrôle : rends cette liste à la personne, à faire après la pose.

Pas de navigateur que tu peux piloter ? Un navigateur automatique (Playwright) fait l'affaire : son réglage `reducedMotion: 'reduce'` remplace le menu de Chrome. Installe-le dans un dossier d'essai (`npm i -D playwright`). S'il n'a pas ses navigateurs, `channel: 'chrome'` utilise le Chrome installé. Un bouton `aria-disabled` lui paraît inactif : clique-le avec `force: true`. Sans aucun navigateur, chaque contrôle passe dans « À vérifier par vous ».

## A. Chaque bouton

1. Les contrôles propres au bouton, en bas de sa fiche.
2. Le bouton sert l'action du site : dis en une phrase ce qu'il fait faire au visiteur.
3. Regarde l'animation au ralenti : outils de développement de Chrome, menu ⋮, More tools, Animations, vitesse 10 %. Avec Playwright : `document.getAnimations()` et des captures prises pendant le mouvement. Un saut, un bord coupé, un texte qui bouge se voient là.

## B. Le clavier et le lecteur d'écran

1. Atteins chaque bouton avec Tab. Le contour de focus se voit.
2. Active-le avec Entrée, puis avec Espace.
3. Les boutons à maintenir et à glisser ont leur autre voie au clavier (fiche 0, B, point 6).
4. Le texte annoncé (« Copié », « Réservé », « Code incorrect ») est dans une zone `aria-live`. Vérifie-le dans l'arbre d'accessibilité (outils de développement, onglet Elements, panneau Accessibility).

## C. La réduction des mouvements

1. Active `prefers-reduced-motion: reduce` (fiche 0, C), recharge.
2. Refais chaque geste : l'état change, rien ne rebondit, rien ne tremble.

## D. Le téléphone

1. Largeur 375 px, en mode tactile.
2. Chaque zone touchée mesure 44 px au moins.
3. Aucun effet de survol collé après un toucher.
4. Le bouton à glisser ne fait pas défiler la page ; la page défile encore partout ailleurs.
5. Le bouton à maintenir ne fait pas apparaître le menu « Copier, Rechercher » de l'iPhone (`-webkit-user-select: none` et `-webkit-touch-callout: none` sur le bouton).

## E. Le code

1. Console du navigateur : aucune erreur venue des boutons (une icône d'onglet absente, `favicon.ico` en 404, ne compte pas).
2. Clique 10 fois très vite sur chaque bouton : aucun état bloqué, aucun double envoi.
3. Next.js : change 5 fois de page, puis reviens : aucune minuterie qui tourne encore, aucun bouton en double.
4. Chaque fichier de bouton cite son dépôt, son créateur et sa licence en commentaire.
5. Le site se construit sans erreur (commande de construction du projet ; Next.js : `npm run build`).

## F. La relecture par un regard neuf

Tu as posé les boutons : tu ne vois plus leurs défauts.

1. Si tu peux lancer un agent neuf (un sous-agent, ou une nouvelle conversation), donne-lui l'adresse de la page et la liste des boutons, sans ton avis. Demande-lui de faire chaque geste à l'ordinateur et au téléphone, et de dire ce qui gêne un visiteur.
2. Sinon, demande à la personne de faire ce parcours.
3. Corrige ce qui touche aux boutons. Ce que tu ne corriges pas part dans « À vérifier par vous », avec sa raison.
