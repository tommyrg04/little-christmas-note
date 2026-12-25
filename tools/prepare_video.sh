#!/usr/bin/env bash
# Prepara el video de fondo para la web.
# Uso: bash tools/prepare_video.sh mi-video.mp4 [segundos_a_conservar]
#  - corta el video (para quitar finales tipo TikTok)
#  - le quita el audio (la música va aparte)
#  - lo comprime para móvil y genera la imagen de portada y el fondo borroso
set -euo pipefail
IN="$1"; KEEP="${2:-}"
OUT=assets/video
mkdir -p "$OUT"
T=(); [ -n "$KEEP" ] && T=(-t "$KEEP")
ffmpeg -v error -y -i "$IN" "${T[@]}" -an \
  -vf "scale=576:-2:flags=lanczos" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 25 -preset slow -movflags +faststart \
  "$OUT/snoopy.mp4"
ffmpeg -v error -y -i "$OUT/snoopy.mp4" -frames:v 1 -q:v 7 "$OUT/poster.jpg"
ffmpeg -v error -y -ss 2 -i "$OUT/snoopy.mp4" -frames:v 1 \
  -vf "scale=144:-2,gblur=sigma=5,scale=432:-2" -q:v 5 "$OUT/blur.jpg"
ls -la "$OUT"
