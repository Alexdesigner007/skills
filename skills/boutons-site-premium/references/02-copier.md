# 2. Copier qui devient Copié

Dépôt : https://github.com/kokonut-labs/kokonutui, fichier `hooks/use-copy-to-clipboard.ts` (Kokonut UI, MIT)
Exemple d'idée : https://motion.dev/examples/react-copy-button (Motion ; licence non indiquée : inspiration seulement, pas de copie)

## Ce que fait le bouton

Le visiteur clique sur « Copier ». L'icône des deux feuilles se change en coche, le texte devient « Copié », le bouton passe à la couleur du succès. Après 1,5 à 2 s, tout revient seul.

À quoi il sert : le visiteur garde l'adresse, le numéro, le code promo, sans le recopier à la main. Il sait que c'est fait. Pose-le à côté de l'adresse, du numéro de téléphone, d'un code de réduction, d'un IBAN de paiement par virement.

Réglage de départ : échange des icônes en 0,2 s (l'ancienne rétrécit et s'efface, la nouvelle grandit), retour après 1,8 s.

## Next.js

1. `navigator.clipboard.writeText(texte)`. Elle demande une page en `https` (ou `localhost`). Appelle-la dans le clic lui-même : Safari refuse la copie si elle part après une attente (un `fetch`, une minuterie). Texte à charger d'abord : `new ClipboardItem` avec une promesse. Elle renvoie une promesse : n'affiche « Copié » qu'après sa réussite.
2. Échec (navigateur ancien, page en `http`) : sélectionne le texte et affiche « Sélectionné, faites Copier ».
3. L'échange d'icônes : `AnimatePresence` de Motion, `mode="wait"`, chaque icône avec `initial={{ scale: 0.5, opacity: 0 }}`. Le hook `use-copy-to-clipboard` de Kokonut UI gère la copie et le retour à l'état de repos : lis-le, reprends-le.
   N'utilise pas `components/copy-toast.tsx` du même dépôt : c'est un message flottant du site de Kokonut, pas un bouton, et il ne s'installe pas.
4. La zone `aria-live` qui annonce « Copié » est dans la page dès le chargement, vide. Elle reçoit le texte au bon moment.
5. La minuterie du retour se nettoie quand le composant disparaît (fiche 0, F).
6. La largeur du bouton ne change pas entre « Copier » et « Copié » : fixe-la (`min-width`) pour que rien ne saute.

## Site classique

1. Un `<button data-copy="texte à copier">`. Un script de 10 lignes : `writeText`, puis classe `is-copied` pendant 1,8 s.
2. CSS : les deux icônes superposées, l'une à `opacity: 0; transform: scale(.5)`, échange par la classe.

## Contrôles propres à ce bouton

1. Colle le texte ailleurs : c'est le bon texte, sans espace en trop.
2. Le lecteur d'écran annonce « Copié ».
3. Le bouton ne change pas de largeur.
