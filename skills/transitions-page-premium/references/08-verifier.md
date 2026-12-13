# 8. Les contrôles avant de rendre

Fais chaque contrôle dans le navigateur. Note « Vu », « À corriger » ou « Non vérifié ». Un contrôle « Non vérifié » part dans la liste « À vérifier par vous », avec la façon de le faire en 2 minutes.

En mode conseil (sans terminal), tu ne fais aucun contrôle : rends cette liste à la personne, à faire après la pose.

Pas de navigateur que tu peux piloter ? Un navigateur automatique (Playwright) fait l'affaire : son réglage `reducedMotion: 'reduce'` remplace le menu de Chrome.
1. Playwright déjà présent sur la machine : sers-t'en. Sinon, demande l'accord de la personne avant de l'installer dans un dossier d'essai (`npm i -D playwright`).
2. Il ne trouve pas ses navigateurs : `channel: 'chrome'` utilise le Chrome installé, ou `executablePath` vers un navigateur déjà téléchargé (`~/Library/Caches/ms-playwright/` sur Mac). WebKit d'une autre version se lance aussi par `executablePath` (son fichier `pw_run.sh`).
3. Playwright coupe le cache de retour arrière du navigateur. Pour tester le bouton Précédent comme un vrai visiteur, lance Chromium avec `ignoreDefaultArgs: ["--disable-back-forward-cache"]`.
4. Sans aucun navigateur, chaque contrôle passe dans « À vérifier par vous ».

## A. Le mouvement, image par image

Une transition dure moins de 2 s : à vitesse normale, on ne voit pas ses défauts.

1. Ralentis-la : outils de développement de Chrome, menu ⋮, More tools, Animations, vitesse 10 %. Avec Playwright : une session du protocole de Chrome (`newCDPSession`), commande `Animation.setPlaybackRate` à 0,1, puis une capture toutes les 2 s réelles (soit 0,2 s de transition). Au bouton Précédent, attends la page avec `waitUntil: "commit"` : une page qui sort du cache n'envoie pas l'évènement `load`. Le ralenti reste actif sur la nouvelle page (vu en test).
2. Regarde chaque capture : aucun éclair de page nue, aucun bord coupé, aucun saut à la fin, aucun calque resté à l'écran.
3. Les contrôles propres à la transition, en bas de sa fiche.

## B. La navigation

1. Change 10 fois de page, vite, par le menu : aucune page blanche, aucune transition en double, aucun calque bloqué.
2. Bouton Précédent, puis Suivant : la page revient, au bon endroit du défilement, sans calque bloqué.
3. Cmd ou Ctrl + clic, et clic du milieu : la page s'ouvre dans un nouvel onglet, sans transition dans l'onglet de départ.
4. Un lien vers un autre site, un lien `#ancre`, un lien `mailto:` ou `tel:`, un lien vers la page déjà ouverte : aucune transition.
5. Après un changement de page, le formulaire, le carrousel et le menu du téléphone marchent encore.

## C. Le clavier et le lecteur d'écran

1. Navigue au clavier (Tab, Entrée) : la transition joue, puis le focus est sur la nouvelle page, pas perdu au milieu de l'ancienne.
2. Le titre de l'onglet (`<title>`) change à chaque page.
3. Le calque porte `aria-hidden="true"`.

## D. La réduction des mouvements

1. Active `prefers-reduced-motion: reduce` (fiche 0, E), recharge.
2. Change de page : la page change, par un fondu court ou sans effet. Aucun rideau, aucun trait, aucune page qui glisse.

## E. Le téléphone

1. Largeur 375 px, en mode tactile : la transition est fluide, le calque couvre tout l'écran, barre d'adresse comprise.
2. Un vrai moteur WebKit (Safari, ou Playwright `webkit`) : la transition joue ou, sur un ancien iPhone, la page change sans effet. Rien ne casse.

## F. Le code et la vitesse

1. Console du navigateur : aucune erreur venue de la transition (une icône d'onglet absente, `favicon.ico` en 404, ne compte pas).
2. Le fichier de la transition cite sa source, son créateur et sa licence en commentaire.
3. Le site se construit sans erreur (commande de construction du projet ; Next.js : `npm run build`).
4. Lighthouse (l'outil de mesure de Chrome, onglet Lighthouse des outils de développement) sur une page, avant et après : le score de performance ne baisse pas de plus de 3 points. Il varie d'un passage à l'autre : fais 2 passages. Sans Chrome à piloter, ne l'installe pas sans l'accord de la personne : écris « Non vérifié ».

## G. La relecture par un regard neuf

Tu as posé la transition : tu ne vois plus ses défauts.

1. Si tu peux lancer un agent neuf (un sous-agent, ou une nouvelle conversation), donne-lui l'adresse du site et le nom de la transition, sans ton avis. Demande-lui de changer 10 fois de page à l'ordinateur et au téléphone, et de dire ce qui gêne un visiteur.
2. Sinon, demande à la personne de faire ce parcours.
3. Corrige ce qui touche à la transition. Ce que tu ne corriges pas part dans « À vérifier par vous », avec sa raison.
