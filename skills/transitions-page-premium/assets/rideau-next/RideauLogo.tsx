"use client";
// Idée : rideau avec le logo de https://www.dapper.agency/ (principe et réglages relevés) et curtain.ts de https://github.com/codrops/interlude (Manoela Ilic, MIT). Réécrit de zéro, sans bibliothèque.
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { rideau } from "./rideau";
import "./rideau.css";

// Réglages relevés sur dapper.agency (fiche 7), resserrés pour supprimer le temps mort. Durées en ms.
// Pose : <div id="page-contenu">{children}</div> puis <Suspense fallback={null}><RideauLogo /></Suspense> dans app/layout.tsx.
// Chaque lien interne du site devient <LienTransition href="...">.
const COURBE_COUVRIR = "cubic-bezier(0.625, 0.05, 0.01, 0.99)";
const COURBE_DECOUVRIR = "cubic-bezier(0.87, 0, 0.13, 1)"; // expo.inOut
const COURBE_LOGO = "cubic-bezier(0.16, 1, 0.3, 1)"; // expo.out
const COUVRIR = 800;
const RECUL_PAGE = 1200;
const LOGO = 600; // fini quand le rideau couvre (0,2 + 0,6 = 0,8 s)
const LOGO_RETARD = 200;
const DECOUVRIR_RETARD = 0; // le rideau repart dès que la nouvelle page est peinte : aucun temps mort
const DECOUVRIR = 1200;
const AVANCE_PAGE = 1600;
const COINS = "4em";
const SECURITE = 5000; // la page n'a pas changé après 5 s : le rideau repart quand même

type Etat = "repos" | "couvre" | "couvert" | "decouvre";

export default function RideauLogo() {
  const router = useRouter();
  const chemin = usePathname();
  const calque = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLDivElement>(null);
  const voile = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const etat = useRef<Etat>("repos");
  const cheminDepart = useRef(chemin);
  const enAttente = useRef<string | null>(null);
  const minuteur = useRef<number | undefined>(undefined);
  const cheminCible = useRef<string | null>(null);

  // Téléphone : durées × 0,7 sous 768 px (fiche 0, G).
  const d = (ms: number) => (window.matchMedia("(max-width: 767px)").matches ? Math.round(ms * 0.7) : ms);
  const page = () => document.getElementById("page-contenu");
  const centrer = (el: HTMLElement) => {
    el.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
  };

  async function decouvrir() {
    const c = calque.current, t = toile.current, v = voile.current, p = page();
    if (!c || !t || !v || etat.current !== "couvert") return;
    window.clearTimeout(minuteur.current);
    etat.current = "decouvre";
    // Deux images pour que la nouvelle page soit peinte sous le rideau.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    v.getAnimations().forEach((a) => a.cancel());
    v.style.opacity = "0";
    const anims: Animation[] = [
      t.animate(
        [{ transform: "translateY(0)", borderRadius: "0" }, { transform: "translateY(-100%)", borderRadius: `0 0 ${COINS} ${COINS}` }],
        { duration: d(DECOUVRIR), delay: d(DECOUVRIR_RETARD), easing: COURBE_DECOUVRIR, fill: "both" },
      ),
    ];
    if (p) {
      p.getAnimations().forEach((a) => a.cancel());
      centrer(p);
      anims.push(p.animate([{ transform: "scale(0.9)" }, { transform: "scale(1)" }], { duration: d(AVANCE_PAGE), delay: d(DECOUVRIR_RETARD), easing: COURBE_DECOUVRIR, fill: "both" }));
    }
    await Promise.all(anims.map((a) => a.finished.catch(() => {})));
    // Nettoyage : aucune animation ni style ne reste (fiche 0, H.3).
    [t, v, logo.current, p].forEach((el) => el?.getAnimations().forEach((a) => a.cancel()));
    if (p) p.style.transformOrigin = "";
    c.hidden = true;
    etat.current = "repos";
    // Focus sur le titre de la nouvelle page (fiche 0, E.2).
    const titre = document.querySelector<HTMLElement>("#page-contenu h1");
    if (titre) {
      if (!titre.hasAttribute("tabindex")) titre.setAttribute("tabindex", "-1");
      titre.focus({ preventScroll: true });
    }
    const suivant = enAttente.current;
    enAttente.current = null;
    if (suivant) aller(suivant);
  }

  function aller(href: string) {
    const c = calque.current, t = toile.current, v = voile.current, l = logo.current, p = page();
    if (!c || !t || !v || !l) { router.push(href); return; }
    // Un clic pendant la transition : on garde la dernière adresse, jouée ensuite.
    if (etat.current === "couvre") { cheminCible.current = href; return; }
    if (etat.current !== "repos") { enAttente.current = href; return; }
    etat.current = "couvre";
    cheminDepart.current = window.location.pathname;
    cheminCible.current = href;
    router.prefetch(href);
    c.hidden = false;
    // Premier temps, dans la même image que le clic (fiche 0, F.4).
    const anims = [
      t.animate(
        [{ transform: "translateY(100%)", borderRadius: `${COINS} ${COINS} 0 0` }, { transform: "translateY(0)", borderRadius: "0" }],
        { duration: d(COUVRIR), easing: COURBE_COUVRIR, fill: "both" },
      ),
      v.animate([{ opacity: 0 }, { opacity: 0.75 }], { duration: d(COUVRIR), easing: COURBE_COUVRIR, fill: "both" }),
      l.animate(
        [{ transform: "scale(0) rotate(15deg)" }, { transform: "scale(1) rotate(0)" }],
        { duration: d(LOGO), delay: d(LOGO_RETARD), easing: COURBE_LOGO, fill: "both" },
      ),
    ];
    if (p) {
      centrer(p);
      p.animate([{ transform: "scale(1)" }, { transform: "scale(0.8)" }], { duration: d(RECUL_PAGE), easing: COURBE_COUVRIR, fill: "both" });
    }
    anims[0].finished.then(() => {
      etat.current = "couvert";
      const cible = cheminCible.current ?? href;
      const vers = new URL(cible, window.location.href).pathname;
      router.push(cible);
      // Même page, ou page qui ne vient pas : le rideau repart quand même.
      if (vers === cheminDepart.current) decouvrir();
      else minuteur.current = window.setTimeout(decouvrir, SECURITE);
    }).catch(() => {});
  }
  // Le lien de transition appelle ce calque.
  useEffect(() => {
    rideau.aller = aller;
    return () => { rideau.aller = null; };
  });

  // Second temps : l'adresse a changé pendant que le rideau couvre.
  useEffect(() => {
    if (chemin !== cheminDepart.current && etat.current === "couvert") decouvrir();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chemin]);

  // Le logo du site, en SVG, dans public/ : remplace "/logo.svg" par son chemin.
  return (
    <div ref={calque} className="rideau-calque" aria-hidden="true" hidden>
      <div ref={voile} className="rideau-voile" />
      <div ref={toile} className="rideau-toile">
        <img ref={logo} src="/logo.svg" alt="" className="rideau-logo" />
      </div>
    </div>
  );
}
