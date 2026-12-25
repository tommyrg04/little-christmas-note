#!/usr/bin/env python3
"""
Genera familia/index.html a partir de index.html (misma página, versión "familia",
sin redirección para que abra más rápido). Córrelo después de editar index.html:
  python3 tools/build_pages.py
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
base = "https://tommyrg04.github.io/little-christmas-note/"

pairs = [
    ('<html lang="es">', '<html lang="es" data-variant="familia">'),
    ('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">'),
    ('<title>Una notita de Navidad para ti</title>', '<title>Un regalito de Navidad para ti ♡</title>'),
    ('<meta property="og:title" content="Una notita de Navidad para ti">',
     '<meta property="og:title" content="Un regalito de Navidad para ti ♡">'),
    (f'<meta property="og:url" content="{base}">', f'<meta property="og:url" content="{base}familia/">'),
]
for old, new in pairs:
    assert old in html, old
    html = html.replace(old, new)

out = root / "familia" / "index.html"
out.write_text(html, encoding="utf-8")
print("familia/index.html listo")
