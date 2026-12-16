"""Compare deux teintes sRGB opaques. Aucun accès réseau."""
import argparse
import re

def luminance(code):
    if not re.fullmatch(r"#?(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})", code):
        raise ValueError("Utilise une couleur opaque au format #RGB ou #RRGGBB.")
    code = code.lstrip("#")
    if len(code) == 3:
        code = "".join(c*2 for c in code)
    rgb = [int(code[i:i+2],16)/255 for i in (0,2,4)]
    linear = [v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    return sum(c*w for c,w in zip(linear,(.2126,.7152,.0722)))

def contraste(a,b):
    low, high = sorted((luminance(a),luminance(b)))
    return (high+.05)/(low+.05)

if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("premier")
    parser.add_argument("second")
    args=parser.parse_args()
    try:
        r=contraste(args.premier,args.second)
    except ValueError as e:
        parser.error(str(e))
    print(f"Rapport {r:.4f} pour 1")
    for seuil in (4.5,3):
        print(f"Seuil {seuil} {'atteint' if r>=seuil else 'non atteint'}")
