/*
 * ─────────────────────────────────────────────────────────────
 *  CONTENIDO DE LA EXPERIENCIA
 *  Aquí cambias textos, imágenes y música. No hace falta tocar
 *  nada más. El símbolo ♡ se pinta solo en rojo.
 *
 *  Versiones (mismo enlace, distinto mensaje):
 *    https://TU-SITIO/          → versión "default"
 *    https://TU-SITIO/?v=2      → versión "2" (más directa, menos cursi)
 * ─────────────────────────────────────────────────────────────
 */
window.NOTE = {
  author: "Tommisan",

  /* Para cambiar una ilustración: reemplaza el archivo en assets/img/
     con el mismo nombre, o cambia aquí la ruta. PNG/WebP con fondo
     transparente queda mejor (ver tools/prepare_images.py). */
  /* Video de fondo (vertical, sin audio). Para cambiarlo:
     bash tools/prepare_video.sh tu-video.mp4 [segundos]  */
  video: {
    src: "assets/video/snoopy.mp4",
    poster: "assets/video/poster.jpg",
    blur: "assets/video/blur.jpg"
  },

  images: {
    envelopeGarland: "assets/img/felt-garland.webp",  // guirnalda sobre el sobre
    sign: "assets/img/merry-christmas-sign.webp",     // letrero sobre el sobre
    seal: "assets/img/felt-star.webp",                // sello del sobre
    stamp: "assets/img/snoopy-snowman.webp",          // sello postal del sobre
    letterGarland: "assets/img/garland-bells.webp",   // guirnalda arriba de la carta
    letterSide: "assets/img/snoopy-tree.webp",        // Snoopy dentro de la carta
    sticker: "assets/img/gingerbread.webp",           // pegatina de la carta
    signature: "assets/img/snoopy-sign.webp",         // junto a la firma
    final: "assets/img/snoopy-woodstock-cookie.webp", // Snoopy + Woodstock al final
    coupon: "assets/img/snoopy-coffee.webp"           // el vale sorpresa
  },

  /* Música opcional: pon tu archivo en assets/audio/musica.mp3.
     Si el archivo no existe, el botón de música no aparece.
     Nunca suena sola: arranca solo cuando la persona toca "abrir"
     con la casilla "con música" marcada, o con el botón ♪.
     startOnOpen: false → la casilla aparece desmarcada. */
  music: {
    src: "assets/audio/musica.mp3",
    volume: 0.45,
    startOnOpen: true
  },

  variants: {
    /* ── Versión principal (la que se abre por defecto) ── */
    default: {
      intro: {
        kicker: "navidad 2026",
        title: "tengo un pequeño regalo para ti ♡",
        subtitle: "Un poquito de Navidad, cariño y buenos deseos.",
        button: "abrir mi regalito ♡",
        withMusic: "con música"
      },
      envelope: {
        to: "para: ti ♡",
        from: "de: Tommisan",
        postmark: "navidad · 2026",
        hint: "toca la estrellita para abrir"
      },
      letter: {
        date: "Navidad 2026",
        greeting: "¡Feliz Navidad!",
        paragraphs: [
          "Si te estoy enviando esto, es porque eres una personita que forma parte de mi vida y quería aprovechar esta fecha para recordarte lo mucho que aprecio tu amistad.",
          "Gracias por los momentos compartidos, por las conversaciones, las risas, las ocurrencias y hasta por esos pequeños momentos que quizás parecen insignificantes, pero que terminan convirtiéndose en recuerdos bonitos.",
          "No sé qué nos traerá el próximo año, pero de corazón espero que te encuentre con mucha salud, tranquilidad, nuevas oportunidades, sueños cumplidos y muchísimas razones para sonreír.",
          "Espero que nunca te falten personas que te quieran bonito, motivos para seguir adelante y momentos que te hagan sentir que la vida también está llena de cosas maravillosas.",
          "Gracias por estar, por ser parte de mi vida y por hacerla un poquito más especial.",
          "Disfruta muchísimo esta Navidad. Te deseo todo lo bonito que mereces."
        ],
        closing: "Con muchísimo cariño,",
        signature: "Tommisan ♡"
      },
      final: {
        kicker: "Y recuerda…",
        message: "Me alegra que existas y que nuestros caminos se hayan cruzado. ♡",
        wish: "¡Que tengas una Navidad preciosa!",
        reread: "volver a leer"
      },
      /* El detalle sorpresa del final. Pon enabled: false para quitarlo. */
      coupon: {
        enabled: true,
        teaser: "una última cosita…",
        tap: "toca para descubrirla",
        title: "vale por",
        body: "un café y una buena conversación",
        note: "canjeable cuando quieras en 2027"
      }
    },

    /* ── Versión 2: más directa, para los panas (?v=2) ── */
    "2": {
      intro: {
        kicker: "navidad 2026",
        title: "tengo algo para ti",
        subtitle: "Un poquito de Navidad y buenos deseos.",
        button: "abrir el regalo",
        withMusic: "con música"
      },
      envelope: {
        to: "para: ti",
        from: "de: Tommisan",
        postmark: "navidad · 2026",
        hint: "toca la estrella para abrir"
      },
      letter: {
        date: "Navidad 2026",
        greeting: "¡Feliz Navidad!",
        paragraphs: [
          "Si te llegó esto, es porque eres de la gente que cuenta. No soy mucho de andar diciendo estas cosas, pero la Navidad es la excusa perfecta: gracias por tu amistad.",
          "Gracias por las risas, las conversaciones, las ocurrencias y por esos momentos que en el día a día parecen poca cosa, pero que con el tiempo terminan siendo de los mejores recuerdos.",
          "No sé qué traerá el próximo año, pero espero que te llegue con salud, tranquilidad, buenas oportunidades y metas cumplidas.",
          "Que no te falte gente buena alrededor, motivos para seguir adelante y momentos que te recuerden que la vida también tiene sus cosas buenas.",
          "Gracias por estar. Se valora más de lo que lo digo.",
          "Disfruta mucho estas fiestas, que te lo mereces."
        ],
        closing: "Un abrazo,",
        signature: "Tommisan"
      },
      final: {
        kicker: "Y recuerda…",
        message: "Qué bueno que nuestros caminos se cruzaron. Cuenta conmigo para lo que sea.",
        wish: "¡Feliz Navidad, y que el 2027 venga con todo!",
        reread: "volver a leer"
      },
      coupon: {
        enabled: true,
        teaser: "una última cosa…",
        tap: "toca para verla",
        title: "vale por",
        body: "una salida a comer",
        note: "la próxima invito yo · válido en 2027"
      }
    }
  }
};
