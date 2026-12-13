# 1. Transitions entre sections

Dépôt : https://github.com/codrops/SeamTransitions
Créateur : Codrops (Manoela Ilic). Licence : MIT.
Démo : https://tympanus.net/Demos/SeamTransitions/

## Ce que fait l'effet

La section suivante monte par-dessus la précédente pendant le défilement. Leur bord commun n'est pas une ligne droite : c'est une matière qui se déchire, coule ou s'effrite (encre, carreaux, brume, marbre, racines, et d'autres : 11 variantes dans la démo).

À quoi il sert : marquer le passage d'une idée à la suivante. Exemple : du haut de page (la promesse) à la première preuve. Une seule jonction par page. Deux, c'est déjà un effet qu'on regarde.

## Ce qu'il faut savoir sur le dépôt

1. C'est une démo à adapter, pas un paquet npm. Une page par variante (`index.html` à `index11.html`).
2. Il utilise GSAP (ScrollTrigger, ScrollSmoother, SplitText, et Physics2DPlugin pour certaines variantes), chargé en fichiers copiés dans `js/`.
3. 7 variantes sont en WebGL (dessin par la carte graphique), 4 en canvas 2D. Le WebGL pèse plus sur un petit téléphone.
4. La réduction des mouvements est gérée : avec `reduce`, aucun effet ne se charge et le bord reste droit. Garde ce comportement.
5. La démo utilise ScrollSmoother (le défilement doux de GSAP). Si le site a déjà Lenis (fiche 3), retire ScrollSmoother. Un seul défilement doux.
6. La démo est pensée pour une jonction : le haut de page qui laisse monter la page suivante. Plus bas dans la page, il faut adapter les points de départ et d'arrivée du défilement.
7. La démo cache la page jusqu'au chargement des images et des polices (classe `loading`). Ne reprends pas cette attente (fiche 0, C). Certaines variantes agrandissent le cadre de la photo au démarrage (réglage `bleed`, voir le `AGENTS.md` du dépôt) : pose cette hauteur finale en CSS dès le départ, sinon la page saute.

## Choisir la variante

1. Ouvre la démo en ligne depuis le README et regarde les 11 variantes.
2. Prends la matière qui rappelle le métier. Les 11 variantes : en WebGL, Ink (encre), Fray (tissu), Typeset (lettres), Contour, Marble (marbre), Mist (brume), Craquelure ; en canvas 2D, Crumble (miettes), Roots (racines), Sediment (sable), Shavings (copeaux). Exemples : Ink pour un studio créatif, Shavings pour un menuisier, Marble pour un tailleur de pierre, Mist pour un hôtel en montagne. Dis ce lien à la personne en une phrase.
3. Préfère une variante en canvas 2D si le public vient surtout du téléphone.

## Next.js

1. Installe GSAP depuis npm (`gsap`, `@gsap/react`). N'utilise pas les fichiers copiés de la démo.
2. Crée un composant client (`"use client"`, il tourne dans le navigateur) pour la jonction. Il entoure les deux sections concernées.
3. Lis dans le dépôt le fichier de la variante choisie (dossier `js/seams` ; le dossier `js/gl` contient le dessin WebGL commun), puis réécris-le dans ce composant avec `useGSAP` de `@gsap/react`. Garde le fichier `LICENSE` de Codrops à côté.
4. Charge le composant par `dynamic(() => import(...), { ssr: false })`. Le texte des deux sections reste dans la page serveur.
5. Reprends le test de réduction des mouvements de la démo (`index.js` du dépôt).
6. Sous 768 px, si la fluidité tombe sous 50 images par seconde : garde le bord droit au téléphone.

## Site classique

1. Copie dans le thème les fichiers de la variante choisie et ceux de GSAP qu'elle utilise.
2. Sers la page par un serveur : les modules JavaScript ne se chargent pas en ouvrant le fichier par double-clic.
3. WordPress : charge les scripts par le thème enfant (`functions.php`) ou une extension d'insertion de code, sur la page concernée seulement.
4. Webflow : ajoute les scripts dans le code personnalisé de la page, pas du site entier.

## Contrôles propres à cet effet

1. Défile lentement, puis vite, puis remonte : le bord se dessine dans les deux sens, sans trou blanc.
2. Avec `reduce` : bord droit, page lisible.
3. Au téléphone : fluidité de 50 images par seconde ou plus, sinon bord droit.
