# Skills gratuits de Tint Studio

Des skills pour Claude et Codex, offerts par [Tint Studio](https://www.tintstudio.io).

| Skill | Ce qu'il fait |
|---|---|
| [analyse-logo](skills/analyse-logo) | Compare les proportions de ton logo horizontal à la règle du ×2 et vérifie son centrage, son espacement et sa lisibilité sur téléphone. |
| [audit-seo-7-points](skills/audit-seo-7-points) | Analyse le SEO d'un site en 7 points (title, meta description, balises Hn, textes alt, données structurées, sitemap, SSR) : un score sur 7, puis les 3 corrections à faire en premier. |
| [audit-site-7-regles](skills/audit-site-7-regles) | Audite le site d'une entreprise locale avec nos 7 règles : un score sur 7, puis les 3 corrections qui rapportent le plus. |
| [billetterie-3d](skills/billetterie-3d) | Construit une billetterie en 3D d'un stade, d'une salle ou d'un théâtre : on clique un siège et on voit la vue depuis sa place. |
| [effets-site-premium](skills/effets-site-premium) | Ajoute à un site les 7 effets qui le font paraître haut de gamme, sans le ralentir, à partir de dépôts gratuits dont les auteurs sont cités. |
| [boutons-site-premium](skills/boutons-site-premium) | Pose sur un site les 11 boutons animés qui le font paraître haut de gamme (cœur, Copié, interrupteur, glisser pour réserver, verre liquide…), à partir de dépôts gratuits dont les auteurs sont cités. |
| [transitions-page-premium](skills/transitions-page-premium) | Pose sur un site une transition de page qui marque les esprits, choisie parmi 7 vues sur de vrais sites (images dépliantes, tracé bleu, zoom de fenêtre, fondu avec balayage, pile de couleurs, ouverture oblique, rideau avec le logo), avec les liens des 7 sites. |
| [preloaders-site-premium](skills/preloaders-site-premium) | Pose sur un site un écran de chargement qui donne tout de suite envie, choisi parmi 7 vus sur de vrais sites (zoom sur les projets, lettres tranchées, rideau qui monte, balayage dégradé, cube qui tourne, ouverture floue, descente), une fois par visite, avec les liens des 7 sites. |
| [regle-60-30-10](skills/regle-60-30-10) | Répartit les couleurs entre le fond, le contenu et l’action principale. Vérifie le contraste des textes et des boutons. |

## Installer un skill

### Claude Code ou Codex

Collez cette phrase dans Claude Code ou Codex, avec le nom du skill :

```
Installe le skill audit-site-7-regles depuis https://github.com/Alexdesigner007/skills : copie le dossier skills/audit-site-7-regles dans ~/.claude/skills/ si tu es Claude Code, ou dans ~/.agents/skills/ si tu es Codex. Puis dis-moi comment le lancer.
```

### App Claude (claude.ai, Mac, Windows)

L'app a besoin du skill en fichier zip. Le zip et la marche à suivre sont sur la page de chaque ressource de [tintstudio.io](https://www.tintstudio.io).

## Licence

MIT. Les skills effets-site-premium, boutons-site-premium, transitions-page-premium et preloaders-site-premium ne contiennent aucun code des dépôts qu'ils citent : chacun garde sa licence (MIT, ou licence gratuite de GSAP). La bibliothèque Three.js du dossier `billetterie-3d/exemple/vendor` garde sa propre licence MIT (Three.js Authors).
