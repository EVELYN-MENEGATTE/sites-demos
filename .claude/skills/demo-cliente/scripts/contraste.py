#!/usr/bin/env python3
"""Confere o contraste (WCAG) entre pares de cores do :root.

Uso: python3 contraste.py TEXTO:FUNDO [TEXTO:FUNDO ...]
Ex.: python3 contraste.py 1c1e1d:f4f2ee ffffff:2f5d50 5a5e5b:f4f2ee eeece6:1f2622 a9cfbf:1f2622

Pares que sempre conferir:
  --tinta sobre --fundo e --alt      (texto)
  --tinta-2 sobre --fundo e --alt    (texto secundário)
  --acao-tinta sobre --acao          (botão; Pro: --fundo sobre --tinta e --destaque-tinta sobre --destaque)
  --escuro-tinta sobre --escuro      (seções escuras)
  --acao-no-escuro sobre --escuro    (Plus/Basic: links e destaque no escuro)
Mínimo: 4.5 para texto normal; 3.0 só para títulos grandes e ícones.
"""
import sys

def lum(h):
    h = h.strip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)

if len(sys.argv) < 2:
    sys.exit(__doc__)
falhou = False
for par in sys.argv[1:]:
    a, b = par.split(":")
    la, lb = lum(a), lum(b)
    r = (max(la, lb) + .05) / (min(la, lb) + .05)
    ok = "ok" if r >= 4.5 else ("só título grande" if r >= 3 else "FALHA")
    falhou |= r < 4.5
    print(f"#{a.strip('#')} sobre #{b.strip('#')}: {r:.2f}  {ok}")
sys.exit(1 if falhou else 0)
