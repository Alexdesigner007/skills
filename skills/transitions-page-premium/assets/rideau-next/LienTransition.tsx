"use client";
// Idée : rideau avec le logo de https://www.dapper.agency/ et curtain.ts de https://github.com/codrops/interlude (Manoela Ilic, MIT). Réécrit de zéro.
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { rideau } from "./rideau";

type Props = ComponentProps<typeof Link> & { href: string };

export default function LienTransition({ href, onClick, target, ...reste }: Props) {
  function clic(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    // Nouvel onglet, clic du milieu, autre site, ancre seule : comportement normal (fiche 0, D.5 ; fiche 8, B.3 et B.4).
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (target && target !== "_self") return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname) return;
    // Réduction des mouvements : la page change sans rideau (fiche 0, E.1).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!rideau.aller) return;
    e.preventDefault();
    rideau.aller(href);
  }
  return <Link href={href} target={target} onClick={clic} {...reste} />;
}
