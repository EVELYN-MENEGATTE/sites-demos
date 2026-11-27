#!/usr/bin/env python3
"""Prepara uma foto para o template: corta no centro na proporção pedida, reduz e salva em JPG.

Uso: python3 fotos.py ORIGEM DESTINO.jpg LARGURAxALTURA [--topo]
  --topo  corta mantendo a parte de cima (bom para retratos)
Ex.:  python3 fotos.py ~/fotos/fachada.png clientes/padaria/img/hero.jpg 1800x1000
"""
import sys
from PIL import Image, ImageOps

if len(sys.argv) < 4:
    sys.exit(__doc__)
orig, dest, tam = sys.argv[1], sys.argv[2], sys.argv[3]
topo = "--topo" in sys.argv
W, H = map(int, tam.lower().split("x"))
im = ImageOps.exif_transpose(Image.open(orig)).convert("RGB")
w, h = im.size
if w < W * .6 or h < H * .6:
    print(f"AVISO: {orig} é pequena ({w}×{h}) para {W}×{H}; vai ficar borrada. Peça uma maior.")
alvo = W / H
if w / h > alvo:
    nw = round(h * alvo); x = (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
else:
    nh = round(w / alvo); y = 0 if topo else (h - nh) // 2; im = im.crop((0, y, w, y + nh))
if im.size[0] > W:
    im = im.resize((W, H), Image.LANCZOS)
im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
print(f"ok {dest} {im.size[0]}×{im.size[1]}")
