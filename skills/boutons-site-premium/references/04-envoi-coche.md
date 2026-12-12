# 4. Réserver : ça tourne, puis une coche

Idée en SVG : la coche qui se dessine par `stroke-dashoffset` (nombreux exemples publics sur CodePen, licence MIT par défaut). Démo complète : `assets/demo-11-boutons.html` de ce skill.
Pour l'échange de texte seul : https://github.com/magicuidesign/magicui, fichier `apps/www/registry/magicui/animated-subscribe-button.tsx` (Magic UI, MIT). Il échange deux textes qui glissent ; il n'a ni rond qui tourne, ni coche.

## Ce que fait le bouton

Le visiteur clique sur « Réserver ». Le texte s'efface, le bouton se resserre en rond, un trait tourne. Quand le serveur répond, le trait devient une coche qui se dessine, et le bouton dit « Réservé ».

À quoi il sert : le visiteur sait que sa réservation, son paiement ou son message est parti. Il ne clique pas deux fois. C'est le bouton le plus proche de la vente : pose-le d'abord sur le bouton de l'action du site.

Il demande un envoi qui se passe sur le site (formulaire du site, paiement du site). La réservation se fait dans un outil externe (TheFork, Zenchef, CoverManager, Calendly), souvent dans un cadre `<iframe>` ? Le site ne voit pas l'envoi : ne pose pas ce bouton, dis-le. Le bouton qui ouvre cet outil peut quand même s'enfoncer au toucher (fiche 0, A).

Réglage de départ : resserrement en 0,25 s, rotation de 0,8 s par tour (courbe `linear`), coche en 0,35 s. Si le serveur répond en moins de 0,5 s, garde quand même le rond 0,5 s : sinon le visiteur voit un clignotement.

## Next.js

1. Trois états : repos, envoi, réussi. Plus un quatrième : erreur.
2. Pendant l'envoi : `aria-disabled="true"` et le clic ignoré (jamais `disabled` : le visiteur au clavier perdrait le focus). « Envoi en cours » s'écrit dans une zone `aria-live` présente dans la page dès le chargement.
3. Le resserrement : le texte s'efface, et un rond séparé apparaît au centre. Motion `layout` sur le bouton marche aussi. Jamais `transform: scaleX` sur le bouton (vu en test : ses coins arrondis s'écrasent en tonneau), jamais `width` image par image (fiche 0, D).
4. Avec la réduction des mouvements : pas de resserrement ; le rond est remplacé par le texte « Envoi… », puis la coche s'affiche en fondu.
5. La coche : un `<path>` SVG, `pathLength` de Motion de 0 à 1.
6. Erreur : le bouton revient à « Réserver », un message dit quoi faire (« Créneau pris, choisissez une autre heure »).
7. Branche le bouton sur la vraie action du site (Server Action, `fetch`).
8. Même bouton que le bouton 6 (formulaire incomplet) : le bouton 6 agit avant l'envoi, le bouton 4 pendant. Les deux utilisent `aria-disabled`, jamais `disabled`.

## Site classique

1. Le formulaire garde son bouton `type="submit"`. Le script ajoute `is-loading`, puis `is-done`, selon la réponse.
2. Formulaire d'une extension WordPress : écoute son événement de réussite (fiche 0, G, point 3).

## Contrôles propres à ce bouton

1. Ralentis le réseau (outils de développement, onglet Network, « Slow 4G ») : le rond tourne, rien ne saute.
2. Coupe le réseau : le message d'erreur s'affiche, le bouton revient.
3. Double clic rapide : une seule réservation part.
