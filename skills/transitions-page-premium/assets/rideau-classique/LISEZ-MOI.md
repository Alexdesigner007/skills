# Rideau avec le logo, site classique, sans bibliothèque

Testé le 13 décembre 2026 sur un site de 3 pages HTML, dans Chrome 159 et WebKit 27.2 : aucun éclair de page nue, retour arrière propre, second clic gardé.

## Poser

1. Copie `transition-rideau.css` et `transition-rideau.js` à côté des pages.
2. Dans le `<head>` de chaque page, dans cet ordre :
   ```html
   <link rel="stylesheet" href="transition-rideau.css">
   <script>if(sessionStorage.getItem("transition")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("rideau-couvre")</script>
   <script src="transition-rideau.js" defer></script>
   ```
   Le petit script en ligne, sans `defer`, pose le rideau avant le premier affichage : c'est lui qui évite l'éclair.
3. En premier dans le `<body>` de chaque page :
   ```html
   <div class="rideau" aria-hidden="true"><span class="rideau-logo">Nom du site</span></div>
   ```
   Remplace le texte par le logo en SVG (`<svg class="rideau-logo">…</svg>`) quand il existe.
4. Change les couleurs dans `transition-rideau.css`.

WordPress : le `<div>` va dans `wp_body_open`, le CSS et le JS par `wp_enqueue_style` et `wp_enqueue_script`, le petit script en ligne par `wp_head` (priorité 1).

## Adapter au tracé (2) ou au balayage (4)

Garde le même fichier JS : remplace le calque `.rideau` et ses deux animations (couvrir, découvrir) par celles de la fiche. Le reste (clic, mot dans `sessionStorage`, retour arrière, préchargement) ne change pas.
