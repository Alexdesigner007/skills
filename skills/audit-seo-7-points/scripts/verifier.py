#!/usr/bin/env python3
"""Relève les 7 points SEO d'une page, sans exécuter le JavaScript. Lecture seule, aucun module à installer.

Usage : python3 verifier.py https://exemple.fr
"""
import gzip
import http.client
import json
import re
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import quote, urljoin, urlsplit

AGENT = "Mozilla/5.0 (compatible; audit-seo-7-points/1.0)"
MAX = 8_000_000
MUETS = {"script", "style", "noscript", "template", "svg"}
CACHES = {"noscript", "template"}


def lire(url):
    """Rend (code, adresse finale, texte, en-têtes). Code 0 : pas de réponse."""
    try:
        m = urlsplit(url)
        hote = m.hostname.encode("idna").decode() + (f":{m.port}" if m.port else "")
        url = m._replace(netloc=hote, path=quote(m.path, safe="/%:@!$&'()*+,;=~"),
                         query=quote(m.query, safe="/%:@!$&'()*+,;=~?"), fragment="").geturl()
    except (ValueError, AttributeError) as e:
        return 0, url, f"adresse mal écrite : {e}", {}
    req = urllib.request.Request(url, headers={"User-Agent": AGENT, "Accept-Language": "fr,en;q=0.7"})
    try:
        r = urllib.request.urlopen(req, timeout=20)
    except urllib.error.HTTPError as e:
        r = e
    except (OSError, ValueError, http.client.HTTPException) as e:
        return 0, url, str(e), {}
    try:
        brut = r.read(MAX)
        if brut[:2] == b"\x1f\x8b":
            brut = gzip.decompress(brut)
    except (OSError, EOFError, http.client.HTTPException) as e:
        return 0, url, str(e), {}
    jeu = r.headers.get_content_charset()
    if not jeu:
        m = re.search(rb'charset=["\']?([\w-]+)', brut[:4000])
        jeu = m.group(1).decode() if m else "utf-8"
    try:
        texte = brut.decode(jeu, "replace")
    except LookupError:
        texte = brut.decode("utf-8", "replace")
    return r.getcode(), r.geturl(), texte, r.headers


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.titles, self.descriptions, self.robots, self.titres = [], [], [], []
        self.images, self.jsonld, self.mots, self.liens, self.scripts = [], [], [], 0, 0
        self.canonique = self.langue = None
        self.muet, self.titre, self.bloc, self.dans_title = [], None, None, False

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        cache = CACHES & set(self.muet)
        if tag == "html":
            self.langue = a.get("lang")
        elif tag == "body":
            self.muet = []
        elif tag == "title" and "svg" not in self.muet:
            self.dans_title = True
            self.titles.append("")
        elif tag == "meta":
            nom = a.get("name", "").lower()
            if nom == "description":
                self.descriptions.append(a.get("content", "").strip())
            elif nom in ("robots", "googlebot"):
                self.robots.append(a.get("content", "").lower())
        elif tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonique = a.get("href")
        elif tag == "img" and not cache:
            self.images.append((a.get("src") or a.get("data-src") or "", a["alt"].strip() if "alt" in a else None))
            if self.titre and a.get("alt"):
                self.titre[1] += " " + a["alt"]
        elif tag == "a" and a.get("href") and not cache:
            self.liens += 1
        elif re.fullmatch("h[1-6]", tag) and not cache:
            self.titre = [tag, ""]
        if tag == "script":
            self.scripts += 1
            if "ld+json" in a.get("type", "").lower():
                self.bloc = ""
        if tag in MUETS:
            self.muet.append(tag)

    def handle_endtag(self, tag):
        if tag == "title":
            self.dans_title = False
        if tag == "script" and self.bloc is not None:
            self.jsonld.append(self.bloc)
            self.bloc = None
        if self.titre and tag == self.titre[0]:
            self.titres.append((tag, " ".join(self.titre[1].split())))
            self.titre = None
        if tag in self.muet:
            while self.muet.pop() != tag:
                pass

    def handle_data(self, d):
        if self.dans_title:
            self.titles[-1] += d
        elif self.bloc is not None:
            self.bloc += d
        elif not self.muet:
            self.mots += d.split()
            if self.titre:
                self.titre[1] += d


def reste(liste, n):
    if len(liste) > n:
        print(f"  … et {len(liste) - n} autres")


def types(noeud):
    """Tous les @type d'un bloc, même imbriqués."""
    if isinstance(noeud, list):
        return [t for n in noeud for t in types(n)]
    if not isinstance(noeud, dict):
        return []
    t = noeud.get("@type", [])
    return ([t] if isinstance(t, str) else t if isinstance(t, list) else []) + [x for v in noeud.values() for x in types(v)]


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    url = sys.argv[1] if "://" in sys.argv[1] else "https://" + sys.argv[1]
    if urlsplit(url).scheme not in ("http", "https"):
        sys.exit("Adresse http ou https seulement.")
    code, finale, html, entetes = lire(url)
    if code != 200:
        raison = f"réponse {code}" if code else html
        sys.exit(f"Page non lue ({raison}). Ne conclus rien sur le site. Vérifie l'adresse, essaie « curl -sL », "
                 "puis demande le code source à la personne.")
    p = Page()
    p.feed(html)
    p.close()
    print(f"PAGE {finale}\nLangue : {p.langue or 'absente'} | Adresse canonique : {p.canonique or 'absente'}")
    indexation = p.robots + [str(entetes.get("X-Robots-Tag") or "").lower()]
    if any({"noindex", "none"} & set(re.split(r"[\s,:]+", x)) for x in indexation):
        print("ATTENTION : noindex, la page demande à ne pas être dans Google.")

    print("\n1. TITLE")
    for t in p.titles or [""]:
        t = " ".join(t.split())
        print(f"  {len(t)} caractères : {t}" if t else "  absent ou vide")
    print("\n2. META DESCRIPTION")
    for t in p.descriptions or [""]:
        print(f"  {len(t)} caractères : {t}" if t else "  absente ou vide")

    print(f"\n3. BALISES HN : {sum(n == 'h1' for n, _ in p.titres)} h1, {len(p.titres)} titres")
    avant = 0
    for n, t in p.titres[:120]:
        saut = "  <- niveau sauté" if int(n[1]) > avant + 1 else ""
        avant = int(n[1])
        print(f"  {'  ' * (avant - 1)}{n} {t[:100] or '(vide)'}{saut}")
    reste(p.titres, 120)

    sans = [s for s, a in p.images if a is None]
    vides = [s for s, a in p.images if a == ""]
    print(f"\n4. TEXTE ALT : {len(p.images)} images, {len(sans)} sans attribut alt, {len(vides)} avec alt vide (correct si décor)")
    for nom, liste in (("sans alt", sans), ("alt vide", vides)):
        for s in liste[:20]:
            print(f"  {nom} : {s[:110]}")
        reste(liste, 20)
    decrites = [a for _, a in p.images if a]
    for a in decrites[:60]:
        print(f"  alt : {a[:110]}")
    reste(decrites, 60)

    print(f"\n5. DONNÉES STRUCTURÉES : {len(p.jsonld)} bloc(s) JSON-LD")
    for b in p.jsonld:
        try:
            print("  types : " + ", ".join(dict.fromkeys(map(str, types(json.loads(b))))))
        except ValueError as e:
            print(f"  bloc illisible : {e}")
    if re.search(r"\sitemscope[\s>=]", html):
        print("  microdonnées présentes dans le HTML (autre format, à lire à la main)")

    print("\n6. SITEMAP")
    c, _, robots, _ = lire(urljoin(finale, "/robots.txt"))
    robots = robots if c == 200 and "<html" not in robots[:500].lower() else ""
    print("  robots.txt : " + ("présent" if robots else f"non lu (réponse {c})"))
    if re.search(r"(?im)^\s*disallow:\s*/\s*(#.*)?$", robots):
        print("  À LIRE : robots.txt contient « Disallow: / ». Vérifie à quels robots il s'applique.")
    declares = re.findall(r"(?im)^\s*sitemap:\s*(\S+)", robots)
    print(f"  déclaré dans robots.txt : {', '.join(declares[:5]) or 'non'}")
    for s in (declares or [urljoin(finale, "/sitemap.xml"), urljoin(finale, "/sitemap_index.xml")])[:3]:
        c, _, x, _ = lire(urljoin(finale, s))
        adresses = re.findall(r"<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]\s]+)", x) if c == 200 else []
        genre = "sous-sitemaps" if "<sitemapindex" in x[:3000] else "adresses"
        print(f"  {s} : réponse {c or 'aucune'}, {len(adresses)} {genre}")
        for a in adresses[:15]:
            print(f"    {a}")
        reste(adresses, 15)
        if genre == "sous-sitemaps":
            print("  À OUVRIR : lis le sous-sitemap de la langue de la page avant de noter ce point.")

    print("\n7. HTML D'ABORD (lu sans JavaScript)")
    print(f"  {len(p.mots)} mots, {p.liens} liens, {p.scripts} scripts")
    print(f"  début du texte : {' '.join(p.mots[:45])}")
    if len(p.mots) < 60:
        print("  ALERTE : presque pas de texte dans le HTML. Compare avec ce que montre le navigateur.")


if __name__ == "__main__":
    main()
