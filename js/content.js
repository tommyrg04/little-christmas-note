/*
 * ─────────────────────────────────────────────────────────────
 *  CONTENIDO DE LA EXPERIENCIA
 *  Aquí cambias textos, imágenes y música. No hace falta tocar
 *  nada más. El símbolo ♡ se pinta solo en rojo.
 *
 *  Versiones (mismo enlace, distinto mensaje):
 *    https://TU-SITIO/          → versión "default"
 *    https://TU-SITIO/?v=2      → versión "2" (más directa, menos cursi)
 *    https://TU-SITIO/?v=familia → versión para la familia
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

    // Los que salen a bailar en la sorpresa final (de izquierda a derecha)
    chorus: [
      "assets/img/snoopy-tree.webp",
      "assets/img/snoopy-snowman.webp",
      "assets/img/snoopy-woodstock-cookie.webp",
      "assets/img/snoopy-sign.webp",
      "assets/img/snoopy-coffee.webp"
    ],
    // Lo que cae del cielo en la sorpresa final
    rain: [
      "assets/img/gingerbread.webp",
      "assets/img/felt-star.webp"
    ]
  },

  /* Música: Last Christmas (Wham!). Respaldo sin derechos: noche-de-paz.mp3.
     Si el archivo no existe, el botón de música no aparece.
     Nunca suena sola: arranca solo cuando la persona toca "abrir"
     con la casilla "con música" marcada, o con el botón ♪.
     startOnOpen: false → la casilla aparece desmarcada. */
  music: {
    src: "assets/audio/last-christmas.mp3",   // otra opción: "assets/audio/noche-de-paz.mp3"
    srcAac: "assets/audio/last-christmas.m4a", // versión liviana (si cambias src, cambia o borra esta línea)
    volume: 0.5,
    startOnOpen: true,
    chime: "assets/audio/magia.mp3"   // campanita al abrir la sorpresa final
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
          "Quería aprovechar esta fecha para desearte una muy feliz Navidad y decirte que aprecio mucho tu amistad.",
          "Espero que la pases bien con tu familia y tu gente, que comas bastante y que descanses, que te lo mereces.",
          "Gracias por las conversaciones, las risas y las ocurrencias de este año. Son de esas cosas que parecen pequeñas, pero que al final terminan siendo buenos recuerdos.",
          "Que el 2027 te traiga salud, tranquilidad, nuevas oportunidades y muchas razones para sonreír.",
          "Y ojalá que en lo que queda de este año y durante todo el próximo sigamos conservando esta amistad.",
          "¡Disfruta muchísimo estas fiestas!"
        ],
        closing: "Con cariño,",
        signature: "Tommisan ♡"
      },
      final: {
        kicker: "Y recuerda…",
        message: "Qué bueno que nuestros caminos se cruzaron. Aquí estoy para lo que necesites.",
        wish: "¡Que pases una Navidad increíble!",
        reread: "volver a leer"
      },
      /* La sorpresa final: al tocarla aparece una fiesta navideña en pantalla
         completa (nieve, los Snoopys bailando, música más alta).
         Pon enabled: false para quitarla. */
      finale: {
        enabled: true,
        teaser: "una última cosita…",
        tap: "toca para descubrirla",
        title: "¡Feliz Navidad!",
        subtitle: "y un 2027 lleno de cosas buenas",
        close: "volver"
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
          "Quería aprovechar la fecha para desearte una feliz Navidad. No soy mucho de andar diciendo estas cosas, pero la Navidad es la excusa perfecta: gracias por tu amistad.",
          "Espero que la pases bien con tu familia y tu gente, que comas bastante y que descanses, que te lo has ganado.",
          "Gracias por las risas, las conversaciones y las ocurrencias de este año. Al final, de eso se hacen los buenos recuerdos.",
          "Que el 2027 te llegue con salud, tranquilidad, buenas oportunidades y metas cumplidas.",
          "Y que sigamos así, lo que queda de este año y todo el próximo.",
          "¡Disfruta mucho estas fiestas!"
        ],
        closing: "Un abrazo,",
        signature: "Tommisan"
      },
      final: {
        kicker: "Y recuerda…",
        message: "Qué bueno que nuestros caminos se cruzaron. Cuenta conmigo para lo que sea.",
        wish: "¡Que tengas unas fiestas tremendas!",
        reread: "volver a leer"
      },
      finale: {
        enabled: true,
        teaser: "una última cosa…",
        tap: "toca para verla",
        title: "¡Feliz Navidad!",
        subtitle: "y que el 2027 venga con todo",
        close: "volver"
      }
    },

    /* ── Versión familia: para mamá, papá, hermanas y demás (?v=familia) ── */
    familia: {
      intro: {
        kicker: "navidad 2026",
        title: "tengo un regalito para ti ♡",
        subtitle: "Un poquito de Navidad, con todo mi cariño.",
        button: "abrir mi regalito ♡",
        withMusic: "con música"
      },
      envelope: {
        to: "para: mi familia ♡",
        from: "de: Tommisan",
        postmark: "navidad · 2026",
        hint: "toca la estrellita para abrir"
      },
      letter: {
        date: "Navidad 2026",
        greeting: "¡Feliz Navidad!",
        paragraphs: [
          "Quería aprovechar esta fecha para decirte algo que no digo tan seguido como debería: gracias por ser mi familia.",
          "Gracias por el apoyo, por la paciencia y por estar en los momentos buenos y también en los no tan buenos. Por las comidas juntos, las risas en la mesa y hasta por los regaños, que al final también eran por mi bien.",
          "Sé que no siempre lo demuestro, pero mucho de lo que soy y de lo que voy logrando se lo debo a ustedes.",
          "Espero que esta Navidad la disfrutemos juntos, que comamos rico, que nos riamos mucho y que la casa se llene de buenos momentos.",
          "Que el 2027 nos traiga salud, unión, tranquilidad y muchas razones para seguir celebrando juntos.",
          "Los quiero mucho."
        ],
        closing: "Con todo mi cariño,",
        signature: "Tommisan ♡"
      },
      final: {
        kicker: "Y recuerda…",
        message: "Aquí estoy siempre, como ustedes siempre han estado para mí. ♡",
        wish: "¡Feliz Navidad, familia!",
        reread: "volver a leer"
      },
      finale: {
        enabled: true,
        teaser: "una última cosita…",
        tap: "toca para descubrirla",
        title: "¡Feliz Navidad!",
        subtitle: "los quiero mucho ♡",
        close: "volver"
      }
    }
  }
};
