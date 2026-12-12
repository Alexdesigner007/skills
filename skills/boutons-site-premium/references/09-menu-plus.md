# 9. Le plus qui ouvre trois raccourcis

Comportement de référence : SpeedDial de https://github.com/mui/material-ui (MUI, MIT ; clavier et lecteur d'écran déjà pensés). Démo sans bibliothèque : `assets/demo-11-boutons.html` de ce skill.
Pour l'ouverture en React : https://github.com/ibelick/motion-primitives, fichier `components/core/morphing-popover.tsx` (Julien Thibeaut, MIT).

## Ce que fait le bouton

Un bouton rond « + » flotte en bas de l'écran. Le visiteur le touche : le + tourne de 45° et devient une croix, trois boutons montent l'un après l'autre (Appeler, Itinéraire, Réserver). Un toucher sur la croix ou à côté referme tout.

À quoi il sert : les trois actions qui rapportent restent à un pouce, sur toutes les pages, sans encombrer l'écran. Pose-le au téléphone sur un site de commerce local (restaurant, boutique, artisan, cabinet).

Réglage de départ : rotation du + en 0,2 s. Chaque raccourci monte de 12 px avec un fondu, 0,25 s, décalé de 0,04 s du précédent : le plus proche du + part en premier. Fermeture en 0,2 s, tous ensemble.

## Next.js

1. Le bouton : `<button aria-expanded aria-controls="raccourcis" aria-label="Raccourcis">`.
2. Les raccourcis sont des liens : `tel:` suivi du numéro au format international, lien Google Maps, page de réservation. Chacun a son texte écrit à côté de l'icône.
3. Motion : `AnimatePresence`, et `transition={{ delay: i * 0.04 }}` pour la montée l'un après l'autre, en comptant depuis le +. Sans Motion, la partie « Site classique » marche aussi dans Next.js.
4. Échap ferme le menu et rend le focus au +.
5. Le + fermé ne cache ni le bouton de l'action en bas de page, ni le bandeau des cookies : décale-le s'il le faut, et ajoute en bas de page une marge égale à sa hauteur. Ouvert, il peut couvrir le contenu un instant : c'est normal.

## Site classique

1. Un `<button>` et une liste de 3 liens cachés. Une classe `is-open` posée au clic.
2. CSS : `transition-delay` différent sur chaque lien (`calc(var(--i) * 40ms)`).

## Contrôles propres à ce bouton

1. Chaque raccourci marche vraiment : l'appel part, la carte s'ouvre, la réservation s'ouvre.
2. Échap et un toucher à côté referment.
3. À 375 px, le + fermé ne cache aucun bouton en bas de page.
