# 11. Le bouton en verre liquide

Dépôts : https://github.com/shuding/liquid-glass (Shu Ding, MIT) | https://github.com/nikdelvin/liquid-glass (CSS et filtres SVG, contient un bouton, MIT) | https://github.com/rdev/liquid-glass-react (composant React, MIT, plus mis à jour depuis juin 2025)

## Ce que fait le bouton

Un bouton transparent posé sur une photo. Les bords tordent la photo derrière comme une goutte d'eau, le centre la floute un peu, un reflet clair suit le bord du haut. Au toucher, le bouton se déforme légèrement.

À quoi il sert : le bouton de l'action se pose sur la grande photo sans la cacher. Le visiteur voit le lieu et le bouton en même temps. Pose-le sur une photo, une seule fois par page, jamais sur un fond uni (sur un fond uni, le verre ne se voit pas).

Réglage de départ : déformation des bords de 20 à 40 (échelle du filtre SVG), flou léger de 2 px, reflet du haut à 30 % de blanc. Le texte doit rester lisible sur la photo : verre teinté sombre (noir à 35 à 50 %) et texte blanc gras, ou verre clair et texte foncé. Mesure le contraste (contrôle 1).

## La limite à dire à la personne

La déformation des bords (filtre SVG dans `backdrop-filter`) marche dans Chrome et Edge. Safari et Firefox ne la font pas (plusieurs sources ; à vérifier sur la version du jour). Les iPhone passent tous par Safari : prévois donc un repli qui reste beau, le verre dépoli.

Piège vu en test : un moteur WebKit accepte `url(#verre)` dans le CSS sans l'appliquer. L'ordre des déclarations ne suffit donc pas pour le repli. Active la déformation seulement après un test du navigateur, comme `supportsBackdropFilterUrl` dans `nikdelvin/liquid-glass`.

## Partout

1. Le repli d'abord, pour tous : `backdrop-filter: blur(10px) saturate(140%)` (et `-webkit-backdrop-filter` pour Safari), teinte du verre, bord de 1 px blanc à 40 %, ombre douce.
2. La déformation ensuite, pour Chrome et Edge seulement (test du point précédent) : `<feDisplacementMap>`, qui tord l'image de derrière en lisant une carte de déplacement (une image où le bord est marqué). `<feTurbulence>` seul ne tord rien de propre : il fabrique un bruit qui tord toute la surface au hasard. Reprends la carte et le filtre de `nikdelvin/liquid-glass` ou de `shuding/liquid-glass`, garde leur licence.
3. Ne mets pas un grand flou avec la déformation : vu en test, `url(#verre) blur(10px)` efface toute la déformation. Écris `blur(2px) url(#verre)`, ou l'ordre de `nikdelvin/liquid-glass`.
4. Next.js : le filtre SVG est posé une fois dans le gabarit, caché (`width="0" height="0"`). Le bouton reste un composant serveur si rien ne bouge au toucher.
5. La déformation au toucher : `transform: scale(0.97)` sur `:active`, 0,12 s. Pas plus.

## Contrôles propres à ce bouton

1. Contraste du texte : 4,5 pour 1 au moins. Méthode : capture la zone sans le texte, prends la couleur du pixel le plus clair derrière les lettres, compare-la à la couleur du texte avec un outil de contraste (outils de développement de Chrome, pipette du sélecteur de couleur).
2. Safari sur iPhone : le repli dépoli s'affiche, propre, sans bord noir.
3. Vitesse : le filtre est lourd. Un seul bouton en verre liquide par page. Vérifie que la page défile sans saccade au téléphone.
