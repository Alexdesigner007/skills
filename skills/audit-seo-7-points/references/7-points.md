# Les 7 points : seuils, points bloquants, exemples

Les longueurs sont des repères d'affichage, pas des règles de Google. Google coupe selon la largeur de l'écran et peut réécrire le titre ou la description.

## 1. Title

La balise `<title>`. C'est le petit titre bleu dans les résultats.

- Bon : dit l'activité avec les mots que les clients tapent, la ville si le commerce est local, environ 30 à 60 caractères, différent sur chaque page.
- À améliorer : trop long, trop vague, ou le nom de la marque seul.
- Bloquant : absent, vide, resté au nom de l'outil (« Vite App », « Create Next App »), ou sans aucun sens seul (« Accueil »).

Avant : `Accueil`
Après : `Coach sportif à Annecy | Studio Tempo`

## 2. Meta description

La balise `<meta name="description">`. Elle ne fait pas monter la page : elle donne envie de cliquer.

- Bon : dit ce que la page offre et une raison de venir, environ 70 à 160 caractères, propre à la page.
- À améliorer : trop courte, trop longue, ou une liste de mots-clés.
- À corriger : absente ou vide.

Avant : `Bienvenue sur notre site internet.`
Après : `Une heure avec ton coach à Annecy, en studio ou en plein air. Ta première séance est offerte.`

## 3. Balises Hn

Les titres `h1` à `h6`. Ils donnent la structure au lecteur, à Google et aux lecteurs d'écran.

- Bon : un `h1` qui dit le sujet, puis des `h2` pour les parties et des `h3` à l'intérieur.
- À améliorer : niveaux sautés, titres choisis pour leur taille, plusieurs `h1` sans raison. Plusieurs `h1` ne sont pas interdits par Google : un seul reste plus clair.
- Bloquant : aucun `h1` dans le HTML, ou un `h1` vide.

## 4. Texte alt

L'attribut `alt` des images. Il dit ce que montre l'image à Google et aux personnes qui ne la voient pas.

- Bon : chaque image utile a une description courte et vraie. Une image de décor a `alt=""`, c'est correct.
- À améliorer : quelques images utiles sans description, ou des noms de fichier (« IMG_2034 »).
- À corriger : l'attribut manque sur la moitié des images ou plus.
- Aucune balise image dans le HTML : note « Non vérifié » et cherche les images posées en fond ou par JavaScript.

Avant : `alt="image1"`
Après : `alt="Salle de sport à Annecy, barres et poids"`

## 5. Données structurées

Un bloc `<script type="application/ld+json">` au format schema.org.

- Bon : un type qui va à l'activité, lisible, et rempli avec les mêmes informations que la page. Commerce local : nom, adresse, téléphone, horaires, adresse du site. Choisis le type le plus précis (`Restaurant`, `Dentist`, `HealthClub`), sinon `LocalBusiness`.
- À améliorer : seulement `WebSite` ou `WebPage`, ou des informations qui manquent.
- À corriger : absent, ou code illisible.
- Interdit : une note, un avis ou un prix qui n'est pas visible sur la page.

Ces données aident Google à comprendre. Elles ne garantissent pas un affichage enrichi.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "[nom du commerce]",
  "url": "[adresse du site]",
  "telephone": "[téléphone]",
  "priceRange": "[gamme de prix]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[rue et numéro]",
    "postalCode": "[code postal]",
    "addressLocality": "[ville]",
    "addressCountry": "[pays, 2 lettres]"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "[07:00]",
    "closes": "[20:00]"
  }]
}
</script>
```

## 6. Sitemap

Un fichier, souvent `/sitemap.xml`, qui liste les adresses du site. `robots.txt` peut donner son emplacement.

- Bon : il s'ouvre, contient les pages importantes, avec le bon domaine.
- À améliorer : il existe mais manque dans `robots.txt`, ou contient des pages d'essai, ou oublie des pages.
- À corriger : absent, vide, ou les adresses listées sont celles d'un autre domaine. Pour un petit site bien relié, c'est un manque léger : Google peut trouver les pages par les liens.

Le sitemap aide Google à découvrir les pages. Il ne garantit pas qu'elles soient affichées.

## 7. HTML d'abord (SSR)

Le texte doit être dans le HTML que le serveur envoie, avant tout JavaScript. On l'obtient par un rendu côté serveur (SSR) ou par des pages préparées à l'avance (SSG). Les deux conviennent. Le contraire, le CSR, envoie une page presque vide que le navigateur remplit.

Ce n'est pas un ordre donné à Google : c'est la façon dont le site est construit.

- Bon : le titre principal, les textes et les liens sont dans le HTML brut.
- À améliorer : le titre est là, mais une partie importante manque (prix, avis, liste des offres).
- Bloquant : le HTML ne contient presque que `<div id="root"></div>` et des scripts.

Google sait exécuter le JavaScript, mais plus tard et sans garantie. Plusieurs robots d'IA ne l'exécutent pas : pour eux, la page est vide.

Corriger, selon l'outil :

- Next.js : garder les textes dans des composants serveur. Un composant `"use client"` est quand même rendu côté serveur au premier chargement ; le problème vient des textes chargés dans `useEffect` ou avec `ssr: false`.
- Vite avec React ou Vue : préparer les pages à la construction (prérendu), ou passer à un outil qui le fait (Astro, Next.js, Nuxt). Effort moyen à gros.
- Outil sans code : chercher l'option de rendu serveur ou de prérendu. Sans option, le dire franchement.

## L'ordre des corrections

1. Une page bloquée (`noindex`, `robots.txt`) alors qu'elle doit être trouvée.
2. Un point 7 bloquant : sans texte, les autres points perdent leur effet.
3. Title et `h1`.
4. Le reste, du plus utile au moins utile pour ce site ; à utilité égale, le plus petit effort d'abord.
