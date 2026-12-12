# 5. Le code faux qui tremble

Modèle : le tremblement de la page de connexion de WordPress, corrigé pour respecter la réduction des mouvements (ticket WordPress 49723, core.trac.wordpress.org).
Lecture : Flavio Copes, « CSS keyframes and prefers-reduced-motion » (flaviocopes.com).

## Ce que fait le bouton

Le visiteur tape un code faux (code promo, code cadeau, mot de passe, code reçu par SMS). La case tremble de gauche à droite, son bord passe au rouge, et un message dit ce qui ne va pas.

À quoi il sert : le visiteur comprend l'erreur avant de lire. Il corrige au lieu de partir. Pose-le sur les champs où une erreur arrive souvent.

Réglage de départ : 0,35 s, 4 allers et retours qui diminuent (8 px, 6 px, 4 px, 2 px). Le message s'affiche en même temps.

## Partout (Next.js et site classique)

Le tremblement se fait en CSS dans les deux cas :

```css
@keyframes tremble {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(2px); }
}
.is-wrong { border-color: #c62828; animation: tremble .35s cubic-bezier(.36,.07,.19,.97); }
@media (prefers-reduced-motion: reduce) {
  .is-wrong { animation: none; }  /* le bord rouge reste */
}
```

1. Pour rejouer le tremblement à la deuxième erreur : retire la classe, force le navigateur à recalculer (`void el.offsetWidth`), remets la classe. Ou écoute `animationend` pour la retirer.
2. Le message : `role="alert"` pour qu'il soit lu dès qu'il apparaît, relié au champ par `aria-describedby`, champ marqué `aria-invalid="true"`. Le message dit quoi faire (« Ce code a expiré le 30 novembre »), pas seulement « Erreur ».
3. Avec `reduce` : seul le bord rouge et le message restent.
4. Un code à plusieurs cases (code SMS) : tout le groupe tremble, pas chaque case.

## Contrôles propres à ce bouton

1. Deux erreurs de suite : le tremblement rejoue la deuxième fois.
2. Le lecteur d'écran lit le message.
3. Le rouge n'est pas le seul signe : le message écrit est là (personnes qui ne voient pas les couleurs).
