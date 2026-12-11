# 9. La photo du match, depuis une place précise

Facultatif. À faire seulement si la personne veut une image de fin : une vidéo, une démo, une capture pour les réseaux.

La vue 3D montre un stade vide. Une photo réaliste montre la même vue, avec un match et un public. On la génère avec une IA d'images, depuis la vue d'une seule place. Elle ne vaut que pour cette place.

```
Vue 3D de la place ──capture──→ IA d'images ──photo──→ La page l'affiche sur cette place seulement
```

## Fabriquer la photo

1. Choisis une place qui voit bien le terrain. Note son bloc, son rang et sa place.
2. Fais la capture de la vue 3D depuis cette place, avec l'interface visible : la carte affiche le bloc, le rang et la place. Garde cette capture. Sans elle, on ne retrouve plus la place d'origine.
3. Donne la capture à l'IA d'images. Demande la même vue, le même cadrage, avec un match en cours, des joueurs et un public plein.
4. Pas de vrai logo, de vrai club ni de vrai sponsor dans la consigne (règle de l'étape 1).
5. Garde la photo au même format que l'écran (par exemple 1920 × 1080).

## L'afficher dans la page

1. Active la photo par un paramètre d'adresse : `?fin=match`. Sans lui, la page reste en 3D partout.
2. Pose la photo dans une balise `<img>` par-dessus le canvas, `pointer-events: none`, `opacity: 0`.
3. Charge-la dès l'ouverture de la page. Montre-la seulement quand elle est chargée (`img.complete && img.naturalWidth > 0`). Une photo à moitié chargée casse l'effet.
4. Montre-la seulement si les trois conditions sont vraies : état `siege`, la caméra ne vole plus, la place choisie est la place d'origine.
5. Fondu d'opacité de 0,7 s (`transition: opacity .7s`). Constaté : une coupe nette surprend, 0,7 s se lit comme une arrivée.
6. L'interface reste par-dessus la photo : retour, carte, bouton « Réserver ».
7. La photo disparaît dès qu'on quitte la place (retour au bloc).
8. Aucun aimant ni clic forcé vers la place : c'est le visiteur qui la trouve et la clique.

Toute autre place garde la vue 3D. Ne montre jamais la photo depuis une autre place : la vue ne correspondrait pas.

Si tu fermes les places sans vue (fiche 8), sors la place de la photo du calcul.

## Contrôle

1. Sans `?fin=match` : aucune photo, nulle part.
2. Avec `?fin=match` : la photo arrive en fondu à la fin du vol vers la place d'origine.
3. La photo couvre tout l'écran, sans décalage ni bande vide.
4. Une place voisine (rang ou place +1) garde la 3D.
5. Retour : la photo disparaît.
