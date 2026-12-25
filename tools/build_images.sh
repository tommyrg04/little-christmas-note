#!/usr/bin/env bash
# Regenera todas las ilustraciones desde raw/ con el tamaño justo para cada uso
# (pensado para pantallas retina 3x). Uso: bash tools/build_images.sh
set -euo pipefail
P="python3 tools/prepare_images.py"
$P raw/snoopy-sign.jpg             assets/img/snoopy-sign.webp             420
$P raw/snoopy-snowman.jpg          assets/img/snoopy-snowman.webp          380
$P raw/snoopy-tree.jpg             assets/img/snoopy-tree.webp             420
$P raw/snoopy-woodstock-cookie.jpg assets/img/snoopy-woodstock-cookie.webp 440
$P raw/snoopy-coffee.jpg           assets/img/snoopy-coffee.webp           360
$P raw/gingerbread.jpg             assets/img/gingerbread.webp             260
$P raw/felt-star.jpg               assets/img/felt-star.webp               200
$P raw/felt-garland.jpg            assets/img/felt-garland.webp            750
$P raw/merry-christmas-sign.jpg    assets/img/merry-christmas-sign.webp    560 --todo
$P raw/garland-bells.jpg           assets/img/garland-bells.webp           760 --todo
