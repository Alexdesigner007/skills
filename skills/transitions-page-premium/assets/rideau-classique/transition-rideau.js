// Rideau avec le logo | skill transitions-page-premium (Tint Studio, MIT) | idée : dapper.agency et codrops/interlude curtain.ts (Manoela Ilic, MIT) | réécrit sans bibliothèque
(() => {
  const html = document.documentElement;
  const rideau = document.querySelector(".rideau");
  const logo = document.querySelector(".rideau-logo");
  const calmes = matchMedia("(prefers-reduced-motion: reduce)");
  const k = () => (matchMedia("(max-width: 767px)").matches ? 0.7 : 1); // téléphone : durées × 0,7 (fiche 0, G)
  const courbe = "cubic-bezier(0.625, 0.05, 0.01, 0.99)";
  const expoInOut = "cubic-bezier(0.87, 0, 0.13, 1)";
  const expoOut = "cubic-bezier(0.16, 1, 0.3, 1)";
  let decouverte = []; // animations du second temps, pour pouvoir les arrêter
  const page = () => [...document.body.children].filter((el) => el !== rideau && !(el instanceof HTMLScriptElement));
  let enCours = false;
  let cible = null; // un second clic pendant la couverture change la destination, il ne se perd pas

  // Chaque bloc recule autour du centre de l'écran, comme une seule page
  const reculer = (de, a, duree, retard = 0) =>
    page().map((el) => {
      const r = el.getBoundingClientRect();
      el.style.transformOrigin = `${innerWidth / 2 - r.left}px ${innerHeight / 2 - r.top}px`;
      return el.animate([{ transform: `scale(${de})` }, { transform: `scale(${a})` }], { duration: duree, delay: retard, easing: expoInOut, fill: "both" });
    });

  const remettre = () => {
    html.classList.remove("rideau-couvre");
    [rideau, logo, ...page()].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    page().forEach((el) => (el.style.transformOrigin = ""));
    rideau.style.visibility = "";
    sessionStorage.removeItem("transition");
    decouverte = [];
    enCours = false;
  };

  // Temps 2 : découvrir la nouvelle page
  if (html.classList.contains("rideau-couvre")) {
    if (calmes.matches) remettre();
    else {
      const t = k();
      const a = rideau.animate(
        [{ transform: "translateY(0)", borderRadius: "0" }, { transform: "translateY(-100%)", borderRadius: "0 0 4em 4em" }],
        { duration: 1200 * t, easing: expoInOut, fill: "both" }
      );
      decouverte = [a, ...reculer(0.9, 1, 1600 * t)];
      a.finished.then(remettre).catch(() => {});
    }
  }

  // Retour arrière depuis le cache du navigateur : cacher le rideau tout de suite
  addEventListener("pageshow", (e) => { if (e.persisted) remettre(); });

  const interne = (lien, e) =>
    lien && lien.origin === location.origin && !lien.target && !lien.hasAttribute("download") &&
    !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) &&
    !(lien.pathname === location.pathname && lien.search === location.search); // même page (ancre comprise) : comportement normal

  // Temps 1 : couvrir, puis aller à l'adresse
  document.addEventListener("click", (e) => {
    const lien = e.target.closest("a[href]");
    if (!interne(lien, e) || calmes.matches) return;
    e.preventDefault();
    cible = lien.href;
    // Clic pendant que le rideau repart : on l'arrête, la classe rideau-couvre le remet en place d'un coup, on part.
    if (decouverte.length && html.classList.contains("rideau-couvre")) {
      decouverte.forEach((an) => an.cancel());
      decouverte = [];
      enCours = true;
      sessionStorage.setItem("transition", "1");
      location.href = cible;
      return;
    }
    if (enCours) return;
    enCours = true;
    const t = k();
    rideau.style.visibility = "visible";
    rideau.animate(
      [{ transform: "translateY(100%)", borderRadius: "4em 4em 0 0" }, { transform: "translateY(0)", borderRadius: "0" }],
      { duration: 800 * t, easing: courbe, fill: "both" }
    ).finished.then(() => {
      sessionStorage.setItem("transition", "1");
      location.href = cible;
    });
    logo.animate([{ transform: "scale(0) rotate(15deg)" }, { transform: "scale(1) rotate(0)" }], { duration: 600 * t, delay: 200 * t, easing: expoOut, fill: "both" });
    reculer(1, 0.8, 1200 * t);
  });

  // Précharger la page au survol, pour que le rideau couvre moins longtemps
  const vus = new Set();
  const precharger = (e) => {
    const lien = e.target.closest && e.target.closest("a[href]");
    if (!lien || lien.origin !== location.origin || vus.has(lien.href)) return;
    vus.add(lien.href);
    const l = document.createElement("link");
    l.rel = "prefetch"; l.href = lien.href;
    document.head.appendChild(l);
  };
  document.addEventListener("pointerover", precharger);
  document.addEventListener("focusin", precharger);
})();
