# 7. Le rideau avec le logo

À voir en vrai : https://www.dapper.agency/ (de l'accueil à une page service).
Code prêt et testé : `assets/rideau-next/` (Next.js) et `assets/rideau-classique/` (site classique), chacun avec son `LISEZ-MOI.md`. Pars de lui. Il applique déjà les réglages ci-dessous : si un chiffre diffère, le code fait foi.
Idée d'origine : `curtain.ts` dans https://github.com/codrops/interlude (Manoela Ilic, MIT). Il est écrit avec GSAP et fait grandir un panneau : lis-le pour l'idée seulement, n'ajoute pas GSAP pour lui.

## Ce que fait la transition

Le visiteur clique. L'ancienne page recule un peu et s'assombrit. Un rideau de la couleur de la marque monte par le bas. Ses coins arrondis deviennent droits en arrivant. Au centre, le logo éclot. Puis le rideau repart vers le haut, et la nouvelle page apparaît en avançant légèrement.

À quoi elle sert : la marque signe chaque changement de page. Elle va bien à un logo simple et fort (agence, restaurant, hôtel, boutique).

## Les réglages

Relevés sur dapper.agency (lus dans son code, site Webflow avec Barba et GSAP). `yPercent` est le déplacement en pourcentage de la hauteur de l'élément.

**Couvrir, 0,8 s :**
1. Rideau : de `translateY(100%)` à 0. Coins : de `4em` à 0.
2. Courbe : `cubic-bezier(0.625, 0.05, 0.01, 0.99)`.
3. Ancienne page : de `scale(1)` à `scale(0.8)`, en 1,2 s.
4. Voile noir sur l'ancienne page : opacité de 0 à 0,75. Il est dans `assets/rideau-next/`. Dans `assets/rideau-classique/`, la page recule sans voile : le rideau la couvre vite.
5. Logo : de `scale(0) rotate(15deg)` à sa place. Courbe `cubic-bezier(0.16, 1, 0.3, 1)`.

**Découvrir, 1,2 s, dès que la nouvelle page est peinte sous le rideau :**
1. Rideau : de 0 à `translateY(-100%)`. Coins : de retour à `4em`, en bas.
2. Courbe : `cubic-bezier(0.87, 0, 0.13, 1)`.
3. Nouvelle page : de `scale(0.9)` à 1, en 1,6 s.

**Deux changements par rapport à dapper.agency**, faits après nos tests :
1. Le logo dure 0,6 s, à partir de 0,2 s : il a fini quand le rideau couvre (0,8 s). Sur dapper.agency, il dure 1 s : avec un vrai changement de page, son animation serait coupée.
2. Aucune attente avant de découvrir. Les 0,3 s d'attente de dapper.agency laissaient le logo seul et immobile.

Durée totale : 2 s, plus le temps de chargement de la page.

## Le logo

1. Le logo du site en SVG, en blanc ou dans la couleur qui se lit sur le rideau.
2. Une animation courte, faite pour lui : ses parties grandissent l'une après l'autre (comme les deux feuilles de dapper.agency), ou son tracé se dessine. Une seule idée, 0,6 s.
3. Logo en image (PNG, JPEG) ou sans parties séparables : il grandit en entier avec la petite rotation.
4. Pas de logo : le nom du site en texte, dans la police du site.

## Next.js

Suis `assets/rideau-next/LISEZ-MOI.md`. En résumé :
1. Le rideau vit dans `app/layout.tsx`, après une enveloppe `<div id="page-contenu">` autour de `{children}`. C'est elle qui recule : le rideau fixe ne doit pas reculer avec la page.
2. Chaque lien interne devient `<LienTransition>`.
3. Ne mets pas `<ViewTransition>` en plus : `router.push` le déclencherait aussi, et deux transitions joueraient ensemble.

## Site classique

Suis `assets/rideau-classique/LISEZ-MOI.md` : c'est la voie 2 de la fiche 0, partie D, déjà codée. Le rideau couvre aussi le temps du chargement : il cache une page qui se charge lentement.

Avec swup (voie 1), garde les mêmes deux temps, dans les hooks de la fiche 0, partie D.

## Version courte

Pour un commerce : couvrir en 0,5 s, logo en 0,35 s à partir de 0,1 s, découvrir en 0,7 s, sans recul de la page ni voile. Total : 1,2 s.

Quand la personne a nommé le rideau : pose la version qu'elle a vue dans la démo (la longue), et propose la courte en une ligne dans le rendu.

## Contrôles propres à cette transition

1. Le logo est net sur tous les écrans (SVG, pas une petite image agrandie).
2. Au ralenti : aucun éclair de la nouvelle page avant que le rideau couvre tout.
3. Le logo a fini d'éclore avant que le rideau reparte.
4. Bouton Précédent : la page revient, ni le rideau ni le recul de la page ne restent à l'écran.
5. Avec la réduction des mouvements : pas de rideau.
