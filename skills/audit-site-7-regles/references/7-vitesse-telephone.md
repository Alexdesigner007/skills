# Règle 7 : rapide, solide, pensé pour le téléphone

## Pourquoi

Quand le chargement passe de 1 à 3 secondes, le risque que le visiteur reparte augmente de 32 % (Google et SOASTA, 2017). La plupart des visiteurs d'un commerce local arrivent depuis un téléphone.

Deux temps comptent :

1. **Le premier affichage** (FCP) : le moment où le visiteur voit quelque chose apparaître. C'est le « la page charge tout de suite ». Google le juge bon sous 1,8 s.
2. **L'affichage principal** (LCP) : le moment où le plus gros élément du premier écran (la grande photo ou le titre) est affiché. C'est le « la page est là ». Google le juge bon sous 2,5 s.

Une bonne vitesse ne fait pas venir de clients. Elle enlève un frein. Ne survends pas la note.

## Mesurer la vitesse

1. Appelle l'outil gratuit de Google, en mode téléphone :
   `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<adresse encodée>&strategy=mobile&category=performance`
2. Si l'appel renvoie l'erreur 429 (trop de demandes sans clé), n'insiste pas. Demande à la personne d'ouvrir https://pagespeed.web.dev, de coller son adresse, de choisir « Mobile » et de te donner les 4 chiffres (FCP, LCP, INP, CLS) ou une capture.
3. Lis d'abord les **données réelles des visiteurs** (bloc « Découvrez ce que vivent vos utilisateurs réels », champ `loadingExperience` de l'API). Elles valent plus que la mesure de laboratoire. Si elles manquent, le site a trop peu de visites : utilise la mesure de laboratoire et dis-le.
4. La note sur 100 varie de 10 à 20 points d'un passage à l'autre. Ne conclus jamais sur la note seule.

## Les seuils (Google)

| Mesure | Ce qu'elle dit | Bon | À améliorer | À corriger |
|---|---|---|---|---|
| FCP | Premier affichage | 1,8 s ou moins | 1,8 à 3 s | plus de 3 s |
| LCP | Affichage principal | 2,5 s ou moins | 2,5 à 4 s | plus de 4 s |
| INP | Réaction à un clic | 200 ms ou moins | 200 à 500 ms | plus de 500 ms |
| CLS | La page saute pendant le chargement | 0,1 ou moins | 0,1 à 0,25 | plus de 0,25 |

## Les points à vérifier

| # | Point | Bon si | Se voit en |
|---|---|---|---|
| 1 | Les 4 mesures | Toutes « bon » selon le tableau | PageSpeed |
| 2 | La grande image du haut | Format WebP ou AVIF, pas de `loading="lazy"` sur elle | code |
| 3 | Des images à leur taille | Pas d'image plus de 3 fois plus grande que sa taille affichée ; versions pour le téléphone (`srcset`) | code, PageSpeed |
| 4 | Des images qui ne font pas sauter la page | `width` et `height` sur chaque image | code |
| 5 | Une vidéo légère | Vidéo du haut de page : une version pour le téléphone, une image d'attente (`poster`), sans son | code |
| 6 | Le texte présent sans JavaScript | Le titre, les chiffres, les avis et les réponses de la FAQ sont dans le code reçu. Sinon, Google et les IA (ChatGPT, Perplexity) risquent de voir une page vide | code |
| 7 | Adapté au téléphone | Balise `viewport` présente, une seule fois | code |
| 8 | Un titre et une description pour Google | `<title>` de 60 caractères au plus, qui dit le métier et la ville ; `meta description` d'environ 140 à 160 caractères | code |
| 9 | Visible par Google | Pas de `noindex` sur les pages publiques ; `robots.txt` ne bloque pas tout (`Disallow: /`) | code |
| 10 | Une adresse unique | http mène à https, et la version avec ou sans www mène à l'autre, en une seule redirection | code |
| 11 | Une vraie page d'erreur | Une adresse inventée renvoie le code 404 | code |
| 12 | Une mesure des visites | Un outil de mesure est installé (Google Analytics, Plausible, PostHog, Matomo). Sans lui, l'entreprise ne sait pas d'où viennent ses clients. Si un bandeau cookies est présent et qu'aucun outil n'apparaît, note « Non vérifié » : l'outil peut se charger après l'accord | code |

## Points bloquants (note « À corriger » d'office)

1. LCP de plus de 4 s dans les données réelles des visiteurs.
2. Un `noindex` sur la page d'accueil en ligne.
3. Pas de balise `viewport`.

Si la vitesse n'est pas mesurée, note la règle avec les autres points, et écris « vitesse non mesurée » dans la ligne du tableau.
