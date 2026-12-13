# 5. Le site qui réagit à la souris

Dépôt : https://github.com/Cuberto/mouse-follower
Créateur : Cuberto. Licence : MIT. Demande GSAP (licence GSAP gratuite, voir fiche 3).
Démo : https://cuberto.com (le site de l'agence qui a écrit le dépôt).

## Ce que fait l'effet

Un rond suit la souris avec un léger retard. Au survol d'une carte, il grandit et affiche un mot (« Voir »), une image ou une vidéo. Au survol d'un bouton, il peut s'y coller.

À quoi il sert : montrer qu'une carte se clique et inviter au clic. Il se pose sur la photo des cartes cliquables (réalisations, plats, chambres, produits), pas sur la carte entière : posé sur toute la carte, le rond agrandi cache le titre.

Le mot du rond dit où mène le clic. « Voir » mène à la réalisation ; « Devis » mène au formulaire de devis. Un mot qui ment fait perdre confiance.

Pose cet effet seulement si plus de la moitié des visiteurs vient de l'ordinateur (règle de la fiche mère, étape 3). Pour un commerce local dont les visiteurs viennent surtout du téléphone, il rapporte peu.

**Rien de ceci n'existe au téléphone.** Il n'y a pas de souris. Le curseur ne doit jamais porter une information seule : la carte a aussi son titre, une flèche ou un bouton visibles. Dis-le à la personne avant de poser l'effet, surtout si son public vient du téléphone.

## Ce qu'il faut savoir sur le dépôt

1. Paquet npm `mouse-follower`. Il ne contient pas GSAP : installe `gsap` aussi, puis branche-le par `MouseFollower.registerGSAP(gsap)` (README).
2. La feuille de style est à importer à part (README).
3. Les états au survol se règlent par des attributs sur les éléments : texte, icône, image, vidéo, effet collé. Liste dans le README.
4. Le dépôt ne coupe pas le curseur au toucher (tickets ouverts n° 22 et n° 28). C'est à toi de le faire.
5. Il ne gère pas la réduction des mouvements. C'est à toi de le faire.
6. Il ne cache pas la flèche normale de la souris. Garde-la visible : le visiteur sait toujours où il clique.
7. Noms dans le navigateur, en CDN : `window.MouseFollower`, branché par `MouseFollower.registerGSAP(window.gsap)`.
8. Aucune option ne cache le rond au défilement (version 1.2.1). Écris-le : `cursor.hide()` au défilement, `cursor.show()` au mouvement de la souris.
9. Le rond agrandi (environ 40 px de rayon avec un mot) déborde de la photo quand la souris est au bas de celle-ci, et peut toucher le titre. Garde un mot court, et réduis le rond si besoin : `html .mf-cursor.-text::before { transform: scale(1.2); }`. Le `html` en tête est nécessaire : la feuille du curseur, chargée après celle du site, gagnerait sinon, sans erreur. Vérifie le rond agrandi à l'écran.

## La condition de départ, dans les deux familles

Crée le curseur seulement si ces deux tests sont vrais :
1. `window.matchMedia("(hover: hover) and (pointer: fine)").matches` : une vraie souris ou un trackpad ;
2. `window.matchMedia("(prefers-reduced-motion: reduce)").matches` est faux.

Sinon, ne crée rien et ne charge pas GSAP pour lui :
1. Next.js : importe `gsap` et `mouse-follower` par `await import(...)` dans le `useEffect`, après le test. Un import en haut du fichier les chargerait toujours.
2. Site classique : crée les balises `<script>` et le `<link>` de la feuille de style par JavaScript, après le test. Des balises écrites dans le HTML se chargent toujours.
3. GSAP déjà chargé sur la page (parallaxe, fiche 3) : réutilise `window.gsap`, ne le charge pas une deuxième fois. Attends qu'il soit prêt : le script du curseur part après celui de GSAP.

Cache le rond quand la souris ne bouge pas pendant le défilement : sinon il reste affiché au milieu de la page, sur ce qui défile dessous.

## Next.js

1. Installe `mouse-follower` et `gsap`.
2. Crée un composant client posé une fois, dans le gabarit des pages qui ont des cartes cliquables (fiche 0, C).
3. Dans un `useEffect` : la condition de départ, puis le curseur. Au démontage : `cursor.destroy()`.
4. Au changement de page, l'état du curseur reste parfois affiché (ticket n° 45 : le texte reste après une navigation dans Next.js). Remets le curseur à zéro à chaque changement d'adresse (`usePathname`).
5. Mets les attributs de survol sur les cartes, dans les composants des cartes.

## Site classique

1. Charge GSAP puis mouse-follower après le test de départ. Adresses fixées, vérifiées le 12 décembre 2026 (le README cite une version ancienne de GSAP) :
   1. `https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js`
   2. `https://cdn.jsdelivr.net/npm/mouse-follower@1.2.1/dist/mouse-follower.min.js`
   3. `https://cdn.jsdelivr.net/npm/mouse-follower@1.2.1/dist/mouse-follower.min.css`
2. Même condition de départ, puis le curseur.
3. Charge le curseur seulement sur les pages qui ont des cartes cliquables.
4. WordPress : fiche 0, F. Les attributs de survol se posent dans l'éditeur quand il le permet (Elementor Pro). Sinon, mets une classe CSS sur la photo et pose les attributs par le script, sur cette classe.

## Contrôles propres à cet effet

1. Souris : le rond suit sans à-coup, grandit sur la photo d'une carte, affiche son mot, et ne cache pas le titre.
2. Fais défiler la page à la molette sans bouger la souris : le rond ne reste pas affiché.
3. Change de page en survolant une carte : la nouvelle page n'a pas de texte resté collé, et un seul rond.
4. Téléphone (ou outils de développement en mode tactile) : aucun rond, les cartes se lisent et se touchent.
5. Avec `reduce` : aucun rond.
6. La flèche normale reste visible.
7. Vitesse : le passage Lighthouse en mode téléphone ne charge pas le curseur. Fais un passage de plus en mode ordinateur (`--preset=desktop`).
