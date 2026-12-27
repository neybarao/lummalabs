"""Gera os webp de public/fotos e as miniaturas de app/fotos-blur.ts.

Uso, na raiz do repo:  python3 scripts/fotos.py <pasta-com-os-originais-png>

O nome do original é o nome da foto no site; "-v" no fim é a versão em pé do carrossel.
Para cada largura, procura a menor qualidade que ainda fica visualmente igual ao original.
"""
import base64, glob, io, json, os, sys
import numpy as np
from PIL import Image

OUT = "public/fotos/"
ALVO = 0.955  # semelhança mínima (SSIM em blocos de 8 px, na luminância)


def larguras(nome, w):
    if nome.startswith("trabalho-"):
        return [480, 720, min(w, 1000)]
    if nome.endswith("-v"):
        return [480, 640, 828, 1024]
    if nome.endswith(("-no-computador", "-no-celular")):
        return [1024, 1366, 1672]
    return [x for x in (480, 640, 828, 1024, 1280, 1536) if x <= min(w, 1536)] + ([1913] if w > 1900 else [])


def ssim(a, b):
    def bl(i):
        g = np.asarray(i.convert("L"), float)
        h, w = g.shape[0] // 8 * 8, g.shape[1] // 8 * 8
        return g[:h, :w].reshape(h // 8, 8, w // 8, 8).transpose(0, 2, 1, 3).reshape(-1, 64)
    x, y = bl(a), bl(b)
    mx, my = x.mean(1), y.mean(1)
    c = ((x - mx[:, None]) * (y - my[:, None])).mean(1)
    return float((((2 * mx * my + 6.5) * (2 * c + 58.5)) / ((mx**2 + my**2 + 6.5) * (x.var(1) + y.var(1) + 58.5))).mean())


def webp(im, q):
    f = io.BytesIO()
    im.save(f, "WEBP", quality=q, method=6)
    return f.getvalue()


def menor(im):
    lo, hi = 60, 74
    while lo < hi:
        q = (lo + hi) // 2
        if ssim(im, Image.open(io.BytesIO(webp(im, q)))) >= ALVO:
            hi = q
        else:
            lo = q + 1
    return lo, webp(im, lo)


blur = {}
for p in sorted(glob.glob(os.path.join(sys.argv[1], "*.png"))):
    nome = os.path.basename(p)[:-4]
    im = Image.open(p).convert("RGB")
    for w in larguras(nome, im.width):
        r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        q, d = menor(r)
        open(f"{OUT}{nome}-{w}.webp", "wb").write(d)
        print(f"{nome}-{w} q{q} {len(d) // 1024} KB")
    m = im.copy()
    m.thumbnail((20, 20), Image.LANCZOS)
    blur[nome] = "data:image/webp;base64," + base64.b64encode(webp(m, 40)).decode()

hero = {k: v for k, v in blur.items() if k.removesuffix("-v").endswith(("-no-computador", "-no-celular"))}
resto = {k: v for k, v in blur.items() if k not in hero}
with open("app/fotos-blur.ts", "w") as f:
    f.write("// Gerado por scripts/fotos.py. Miniaturas de 20 px que aparecem desfocadas enquanto a foto carrega.\n")
    for n, d in (("heroBlur", hero), ("photoBlur", resto)):
        f.write(f"export const {n}: Record<string, string> = {json.dumps(d, indent=2)};\n")
