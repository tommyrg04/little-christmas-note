# A Little Christmas Note 🎄

Una pequeña sorpresa navideña para mis amigos: un video de Snoopy de entrada, un sobre que se abre, una carta escrita a mano y, al final, una fiesta navideña sorpresa (nieve, los Snoopys bailando y la música más alta).

Es un sitio estático (HTML, CSS y JavaScript, sin dependencias ni paso de build), pensado primero para móvil.

## Enlaces

- Versión principal: `https://tommyrg04.github.io/little-christmas-note/`
- Versión 2, más directa y menos cursi: `https://tommyrg04.github.io/little-christmas-note/?v=2`
- Versión para la familia: `https://tommyrg04.github.io/little-christmas-note/familia/` (equivale a `?v=familia`)

Todas usan la misma página; solo cambia el texto.

## Estructura

```
index.html              estructura de la experiencia
css/styles.css          estilos
js/content.js           ← TEXTOS, IMÁGENES Y MÚSICA (lo único que normalmente editas)
js/main.js              animaciones e interacción
assets/img/             ilustraciones (WebP con fondo transparente)
assets/video/           video de fondo, portada y fondo borroso
assets/audio/           música: Last Christmas, respaldo "Noche de Paz" (dominio público) y campanita
assets/fonts/           tipografías auto-alojadas (Fraunces, Caveat, Nunito Sans · licencia OFL)
raw/                    imágenes originales, por si hay que volver a procesarlas
tools/                  scripts para preparar imágenes, video y música
```

## Cambiar textos

Abre `js/content.js`. Cada versión (`default` y `"2"`) tiene sus textos: entrada, sobre, carta, final y la sorpresa. El símbolo ♡ se pinta solo en rojo.

- Para quitar la sorpresa final: `finale: { enabled: false, ... }`
- Los Snoopys que bailan y lo que cae del cielo están en `images.chorus` e `images.rain`.
- Para crear otra versión: copia el bloque `"2"`, ponle otro nombre (por ejemplo `"3"`) y ábrela con `?v=3`.

## Cambiar ilustraciones

Opción rápida: reemplaza el archivo en `assets/img/` por otro **con el mismo nombre**.

Opción recomendada, que quita el fondo blanco y optimiza el archivo (los tamaños de cada imagen están en `tools/build_images.sh`):

```bash
pip install pillow numpy
python3 tools/prepare_images.py raw/mi-imagen.jpg assets/img/mi-imagen.webp 600
```

Después cambia la ruta en `js/content.js` → `images`.

## Cambiar el video

```bash
bash tools/prepare_video.sh mi-video.mp4 16   # 16 = segundos a conservar (opcional)
```

Le quita el audio, lo comprime y genera `poster.jpg` y `blur.jpg`. Necesita `ffmpeg`.

## Música

- Suena **solo** si la persona toca "abrir" con la casilla "con música" marcada, o si toca el botón ♪. Nunca arranca sola.
- Ahora suena **Last Christmas** (`assets/audio/last-christmas.mp3`). Tiene derechos de autor: si GitHub la retira, cambia en `js/content.js` → `music.src` a `"assets/audio/noche-de-paz.mp3"` (cajita musical de dominio público).
- Para usar otra canción, pon el archivo en `assets/audio/` y cambia `music.src`.
- Para que la casilla aparezca desmarcada, pon `startOnOpen: false` en `js/content.js`.
- En la sorpresa final la música sube y suena una campanita (`assets/audio/magia.mp3`), salvo que la persona haya apagado el sonido.
- Para volver a generar la cajita musical: `python3 tools/make_music.py` (y la campanita: `python3 tools/make_chime.py`).

## Ver en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Publicar (GitHub Pages)

El sitio se publica desde la rama `gh-pages`. Después de cambiar algo:

```bash
git add -A
git commit -m "cambios"
git push origin main main:gh-pages
```

En 1–2 minutos se actualiza en https://tommyrg04.github.io/little-christmas-note/

**Importante:** si editas `index.html`, corre `python3 tools/build_pages.py` para regenerar la página de la familia. Y cada vez que cambies textos o estilos, sube el número `?b=...` de las tres líneas de `css/styles.css`, `js/content.js` y `js/main.js` en `index.html` (por ejemplo de `20261225b` a `20261225c`). Si no, los teléfonos que ya abrieron la página pueden seguir viendo la versión vieja durante unos minutos.

(Si prefieres publicar desde `main`: Settings → Pages → Branch: `main` / `(root)` → Save, y desde ahí basta con `git push`.)

## Rendimiento y compatibilidad

- La primera pantalla solo necesita ~250 KB más el video (≈550 KB, que se va cargando mientras se ve).
- Las ilustraciones tienen el tamaño justo para pantallas retina y aparecen con un fundido al cargar.
- La canción pesa 1 MB (AAC) con respaldo MP3 para navegadores que no lo soporten.
- Las ilustraciones del resto se descargan en segundo plano; la música, solo si se activa.
- Tipografías recortadas a los caracteres del español.
- Funciona en iPhone (iOS 14+), Android (Chrome, Samsung Internet), navegadores de WhatsApp e Instagram y computadora. Respeta "reducir movimiento".

## Créditos

Ilustraciones y video de Snoopy y Woodstock: Peanuts © Peanuts Worldwide LLC. Este es un regalo personal, sin fines comerciales.
