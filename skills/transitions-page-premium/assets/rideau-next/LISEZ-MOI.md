# Rideau avec le logo, Next.js (App Router)

Testé le 13 décembre 2026 sur un site Next.js 16.5.1 et React 19.3.1 (avec `cacheComponents`), dans Chromium et WebKit : aucun éclair, 10 changements de page rapides sans rideau bloqué, `next build` sans erreur.

## Poser

1. Copie les 4 fichiers dans `src/components/rideau/` (ou `components/rideau/`).
2. Dans `app/layout.tsx` :
   ```tsx
   import { Suspense } from "react";
   import RideauLogo from "@/components/rideau/RideauLogo";
   // …
   <body>
     <div id="page-contenu">{children}</div>
     <Suspense fallback={null}><RideauLogo /></Suspense>
   </body>
   ```
   `<Suspense>` est demandé par Next.js 16 avec `cacheComponents`, car le rideau lit l'adresse (`usePathname`).
3. Remplace chaque lien interne `<Link>` par `<LienTransition>` (mêmes propriétés). Un lien laissé en `<Link>` change de page sans rideau.
4. Mets le logo du site en SVG dans `public/` et son chemin dans `RideauLogo.tsx`. Règle `--couleur-marque` dans le CSS global.

## Ce que le code gère déjà

1. Nouvel onglet (Cmd, Ctrl, clic du milieu), autre site, même page : pas de rideau.
2. Un clic pendant le rideau : la dernière adresse gagne, elle est jouée ensuite.
3. Page qui ne vient pas : le rideau repart après 5 s.
4. Réduction des mouvements : pas de rideau.
5. Téléphone : durées × 0,7 sous 768 px.
6. Focus sur le titre `h1` de la nouvelle page.

Ne mets pas `<ViewTransition>` en plus sur le même site : les deux transitions joueraient ensemble.

## Adapter au tracé (2) ou au balayage (4)

Garde `LienTransition.tsx` et `rideau.ts`. Dans `RideauLogo.tsx`, remplace la toile et ses animations par celles de la fiche.
