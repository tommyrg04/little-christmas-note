#!/usr/bin/env python3
"""
Prepara las ilustraciones para la web:
  - quita el fondo blanco (solo el que toca los bordes, el blanco de Snoopy se queda)
  - recorta el espacio sobrante
  - redimensiona y guarda en WebP (ligero para móvil)

Uso:
  python3 tools/prepare_images.py raw/mi-imagen.jpg assets/img/mi-imagen.webp [ancho_max] [--todo]

  --todo  quita TODO el blanco, también el encerrado (huecos de letras, etc.).
          Úsalo en imágenes sin partes blancas propias (no en Snoopy).

Necesita: pip install pillow numpy
"""
import sys
from collections import deque

import numpy as np
from PIL import Image

THRESHOLD = 226      # qué tan claro tiene que ser un píxel para contar como "fondo"
MAX_CHROMA = 34      # qué tan gris (poco color) tiene que ser
EDGE_BAND = 3        # px de borde suave alrededor del dibujo


def remove_background(img: Image.Image, everything: bool = False) -> Image.Image:
    rgb = np.asarray(img.convert("RGB")).astype(np.int16)
    h, w, _ = rgb.shape
    mn = rgb.min(axis=2)
    mx = rgb.max(axis=2)
    near_white = (mn >= THRESHOLD) & ((mx - mn) <= MAX_CHROMA)

    # Flood fill desde los bordes (o todo el blanco con --todo)
    bg = near_white.copy() if everything else np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near_white[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if near_white[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    while q and not everything:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and near_white[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # Banda alrededor del fondo para suavizar el borde
    band = bg.copy()
    for _ in range(EDGE_BAND):
        grown = band.copy()
        grown[1:, :] |= band[:-1, :]
        grown[:-1, :] |= band[1:, :]
        grown[:, 1:] |= band[:, :-1]
        grown[:, :-1] |= band[:, 1:]
        band = grown
    band &= ~bg

    alpha = np.ones((h, w), dtype=np.float32)
    alpha[bg] = 0.0
    soft = np.clip((255 - mn.astype(np.float32)) / 90.0, 0.0, 1.0)
    alpha[band] = soft[band]

    # Quitar el halo blanco (des-mezclar con blanco)
    out = rgb.astype(np.float32)
    a = alpha[..., None]
    safe = np.maximum(a, 0.05)
    unmixed = (out - 255.0 * (1.0 - a)) / safe
    mask = band[..., None] & (a > 0)
    out = np.where(mask, np.clip(unmixed, 0, 255), out)

    rgba = np.dstack([out, alpha * 255.0]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def main():
    if len([a for a in sys.argv[1:] if a != "--todo"]) < 2:
        print(__doc__)
        sys.exit(1)
    everything = "--todo" in sys.argv
    args = [a for a in sys.argv[1:] if a != "--todo"]
    src, dst = args[0], args[1]
    max_w = int(args[2]) if len(args) > 2 else 720

    img = remove_background(Image.open(src), everything)
    bbox = img.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox:
        pad = 6
        l, t, r, b = bbox
        img = img.crop((max(l - pad, 0), max(t - pad, 0),
                        min(r + pad, img.width), min(b + pad, img.height)))
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    img.save(dst, "WEBP", quality=int(__import__("os").environ.get("Q", 80)), method=6)
    print(f"{dst}: {img.size[0]}x{img.size[1]}")


if __name__ == "__main__":
    main()
