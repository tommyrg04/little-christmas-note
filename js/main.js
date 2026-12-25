(() => {
  "use strict";

  const NOTE = window.NOTE;
  const params = new URLSearchParams(location.search);
  const variantKey = params.get("v") || document.documentElement.dataset.variant;
  const content = NOTE.variants[variantKey] || NOTE.variants.default;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? Math.min(ms, 120) : ms));

  /* ───────────── Contenido ───────────── */

  // Escribe texto de forma segura y pinta cada ♡ en su propio <span>
  function setRich(el, text) {
    el.textContent = "";
    if (el instanceof SVGElement) { el.textContent = text; return; }
    text.split("♡").forEach((part, i) => {
      if (i > 0) {
        const h = document.createElement("span");
        h.className = "heart";
        h.textContent = "♡";
        el.append(h);
      }
      if (part) el.append(document.createTextNode(part));
    });
  }

  function get(path) {
    return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), content);
  }

  $$("[data-text]").forEach((el) => {
    const value = get(el.dataset.text);
    if (typeof value === "string") setRich(el, value);
  });

  // El fondo borroso se carga ya; el resto de ilustraciones, cuando el navegador
  // está libre (la primera pantalla solo necesita el video), o al tocar "abrir".
  const images = Object.assign({}, NOTE.images, { videoBlur: NOTE.video.blur });
  let imagesLoaded = false;
  function loadImages() {
    if (imagesLoaded) return;
    imagesLoaded = true;
    $$("[data-img]").forEach((img) => {
      const src = images[img.dataset.img];
      if (src && !img.getAttribute("src")) showWhenLoaded(img, src);
    });
  }
  // Cada ilustración aparece con un fundido suave cuando termina de cargar
  function showWhenLoaded(img, src) {
    img.decoding = "async";
    const done = () => img.classList.add("is-loaded");
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
    img.src = src;
    if (img.complete) done();
  }
  $$('[data-img="videoBlur"]').forEach((img) => showWhenLoaded(img, images.videoBlur));
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
  if (document.readyState === "complete") idle(loadImages);
  else window.addEventListener("load", () => idle(loadImages), { once: true });
  $$("[data-author]").forEach((el) => (el.textContent = NOTE.author));

  // Párrafos de la carta + ilustraciones intercaladas
  const paragraphsBox = $("[data-paragraphs]");
  content.letter.paragraphs.forEach((text, i) => {
    if (i === 1 && NOTE.images.letterSide) {
      const fig = document.createElement("figure");
      fig.className = "letter__figure reveal";
      fig.style.margin = "";
      fig.innerHTML = '<img alt="" loading="lazy" width="560" height="568">';
      fig.firstChild.src = NOTE.images.letterSide;
      paragraphsBox.append(fig);
    }
    if (i === 3 && NOTE.images.sticker) {
      const st = document.createElement("figure");
      st.className = "letter__sticker reveal";
      st.innerHTML = '<span class="tape" aria-hidden="true"></span><img alt="" loading="lazy" width="300" height="360">';
      st.lastChild.src = NOTE.images.sticker;
      paragraphsBox.append(st);
    }
    const p = document.createElement("p");
    p.className = "reveal";
    setRich(p, text);
    paragraphsBox.append(p);
  });

  if (!content.finale || !content.finale.enabled) $("[data-finale-wrap]").hidden = true;

  // Título de la fiesta letra por letra
  (function splitPartyTitle() {
    const el = $(".party__title");
    const text = content.finale ? content.finale.title : "";
    el.textContent = "";
    el.setAttribute("aria-label", text);
    let i = 0;
    text.split(" ").forEach((word, w) => {
      if (w > 0) el.append(document.createTextNode(" "));
      const wordEl = document.createElement("span");
      wordEl.className = "word";
      [...word].forEach((ch) => {
        const span = document.createElement("span");
        span.className = "ch";
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--i", i++);
        span.textContent = ch;
        wordEl.append(span);
      });
      el.append(wordEl);
    });
  })();

  /* ───────────── Video de fondo ───────────── */

  const video = $("[data-video]");
  video.poster = NOTE.video.poster;
  video.muted = true;
  video.setAttribute("muted", "");
  video.autoplay = true;
  video.src = NOTE.video.src;
  const tryPlay = () => video.play().catch(() => {});
  tryPlay();
  document.addEventListener("touchstart", tryPlay, { once: true, passive: true });

  /* ───────────── Música (nunca suena sola) ───────────── */

  const musicBtn = $(".music");
  const soundChoice = $(".sound-choice");
  const soundCheckbox = $("[data-sound-choice]");
  let audio = null;
  let musicOn = false;
  let userMuted = false; // la persona decidió no tener música: se respeta
  let pausedByVisibility = false;

  function getAudio() {
    if (!audio) {
      // AAC (más liviano) si el navegador lo soporta; si no, MP3
      const aac = NOTE.music.srcAac && document.createElement("audio").canPlayType('audio/mp4; codecs="mp4a.40.29"');
      audio = new Audio(aac ? NOTE.music.srcAac : NOTE.music.src);
      audio.loop = true;
      audio.preload = "auto";
    }
    return audio;
  }

  function fadeTo(target, ms, done) {
    const a = getAudio();
    const start = a.volume;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min((now - t0) / ms, 1);
      try { a.volume = start + (target - start) * k; } catch (_) { /* iOS: volumen de solo lectura */ }
      if (k < 1) requestAnimationFrame(step);
      else if (done) done();
    };
    requestAnimationFrame(step);
  }

  function setMusic(on, targetVolume) {
    musicOn = on;
    musicBtn.setAttribute("aria-pressed", String(on));
    musicBtn.setAttribute("aria-label", on ? "Pausar música" : "Activar música");
    const a = getAudio();
    if (on) {
      try { a.volume = 0; } catch (_) {}
      a.play().then(() => fadeTo(targetVolume || NOTE.music.volume, 1600)).catch(() => {
        musicOn = false;
        musicBtn.setAttribute("aria-pressed", "false");
      });
    } else {
      fadeTo(0, 500, () => a.pause());
    }
  }

  if (NOTE.music && NOTE.music.src) {
    fetch(NOTE.music.src, { method: "HEAD" })
      .then((res) => {
        if (!res.ok) return;
        musicBtn.hidden = false;
        soundChoice.hidden = false;
        soundCheckbox.checked = NOTE.music.startOnOpen !== false;
      })
      .catch(() => {});
  }

  musicBtn.addEventListener("click", () => {
    userMuted = musicOn;
    setMusic(!musicOn);
  });

  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden && musicOn) { audio.pause(); pausedByVisibility = true; }
    else if (!document.hidden && pausedByVisibility) { audio.play().catch(() => {}); pausedByVisibility = false; }
  });

  /* ───────────── Escenas ───────────── */

  const app = $(".app");
  function setStage(stage) {
    app.dataset.stage = stage;
    document.body.dataset.stage = stage;
  }
  setStage("intro");

  async function swapScene(from, to) {
    from.classList.add("is-leaving");
    await wait(650);
    from.hidden = true;
    from.classList.remove("is-active", "is-leaving");
    to.hidden = false;
    window.scrollTo(0, 0);
    void to.offsetWidth; // fuerza el reflow para que la transición se vea
    to.classList.add("is-active");
  }

  const intro = $("#intro");
  const envelopeScene = $("#envelope");
  const letterScene = $("#letter");
  const envelope = $(".envelope");

  $('[data-action="open-gift"]').addEventListener("click", async (e) => {
    e.currentTarget.disabled = true;
    loadImages();
    if (!musicBtn.hidden && soundCheckbox.checked) setMusic(true);
    else if (!musicBtn.hidden) userMuted = true;
    setStage("envelope");
    startSnow();
    await swapScene(intro, envelopeScene);
    $(".envelope__seal").focus({ preventScroll: true });
  });

  $('[data-action="open-envelope"]').addEventListener("click", async () => {
    if (envelope.dataset.state !== "closed") return;
    envelope.dataset.state = "opening";
    await wait(300);
    envelope.dataset.state = "open";
    await wait(850);
    envelope.dataset.state = "out";
    await wait(1250);
    setStage("letter");
    await swapScene(envelopeScene, letterScene);
    setTimeout(() => video.pause(), 1500);
    startSparkles();
    observeReveals();
  });

  /* ───────────── Aparecer al leer ───────────── */

  let observer = null;
  let finalBurstDone = false;

  function observeReveals() {
    if (observer) observer.disconnect();
    if (reduceMotion || !("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
        if (entry.target.classList.contains("final__message") && !finalBurstDone) {
          finalBurstDone = true;
          setTimeout(() => burstFrom($(".final__art"), 22, 180), 700);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => observer.observe(el));
  }

  $('[data-action="reread"]').addEventListener("click", () => {
    $$(".letter .reveal").forEach((el) => el.classList.remove("is-in"));
    $(".letter").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(observeReveals, 400);
  });

  /* ───────────── Detalles del final ───────────── */

  const art = $(".final__art");
  art.addEventListener("click", () => {
    art.classList.remove("is-hopping");
    void art.offsetWidth;
    art.classList.add("is-hopping");
    burstFrom(art, 9, 110);
  });
  art.addEventListener("animationend", () => art.classList.remove("is-hopping"));

  // Luces navideñas sobre el cable
  function hangLights(svg, wire, count) {
    const colors = ["#E9A1A1", "#D9B979", "#A8B8A0", "#C95757", "#FFF9F0"];
    const len = wire.getTotalLength();
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < count; i++) {
      const pt = wire.getPointAtLength(((i + 0.5) / count) * len);
      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "bulb");
      g.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      g.style.animationDelay = `${(-Math.random() * 2.8).toFixed(2)}s`;
      const c = colors[i % colors.length];
      g.innerHTML =
        `<circle cx="0" cy="9" r="9" fill="${c}" opacity=".22"/>` +
        `<rect x="-2" y="0" width="4" height="4" rx="1" fill="rgba(255,249,240,.55)"/>` +
        `<ellipse cx="0" cy="9" rx="3.4" ry="5" fill="${c}"/>` +
        `<ellipse cx="-1" cy="7.5" rx="1" ry="1.6" fill="#fff" opacity=".55"/>`;
      svg.append(g);
    }
  }
  hangLights($(".lights"), $(".lights__wire"), 11);
  hangLights($(".party__lights"), $(".party__wire"), 13);

  /* ───────────── La sorpresa: fiesta navideña ───────────── */

  const party = $(".party");
  const partyStage = $(".party__stage");
  const partyRain = $(".party__rain");
  let partyTimer = null;
  let partyBuilt = false;
  let chimeAudio = null;

  function buildParty() {
    if (partyBuilt) return;
    partyBuilt = true;
    const chorus = NOTE.images.chorus || [];
    const mid = Math.floor(chorus.length / 2);
    chorus.forEach((src, i) => {
      const d = document.createElement("div");
      d.className = "chorus" + (i === mid ? " chorus--center" : "");
      d.style.setProperty("--i", Math.abs(i - mid));
      const img = document.createElement("img");
      img.alt = "";
      img.src = src;
      img.style.setProperty("--dd", `${(0.9 + Math.random() * 0.5).toFixed(2)}s`);
      img.style.setProperty("--dl", `${(-Math.random()).toFixed(2)}s`);
      d.append(img);
      partyStage.append(d);
    });
    const rain = NOTE.images.rain || [];
    if (!reduceMotion && rain.length) {
      const count = Math.round(Math.min(22, Math.max(12, window.innerWidth / 26)));
      for (let i = 0; i < count; i++) {
        const drop = document.createElement("div");
        drop.className = "drop";
        drop.style.setProperty("--x", `${Math.random() * 96}%`);
        drop.style.setProperty("--s", `${22 + Math.random() * 22}px`);
        drop.style.setProperty("--d", `${5 + Math.random() * 5}s`);
        drop.style.setProperty("--delay", `${(-Math.random() * 9).toFixed(2)}s`);
        drop.style.setProperty("--drift", `${(Math.random() * 80 - 40).toFixed(0)}px`);
        drop.style.setProperty("--spin", `${(3 + Math.random() * 5).toFixed(1)}s`);
        const img = document.createElement("img");
        img.alt = "";
        img.src = rain[i % rain.length];
        drop.append(img);
        partyRain.append(drop);
      }
    }
  }

  function burstAt(x, y, count, spread) {
    const fake = { getBoundingClientRect: () => ({ left: x, top: y, width: 0, height: 0 }) };
    burstFrom(fake, count, spread);
  }

  async function openParty() {
    buildParty();
    party.hidden = false;
    setStage("party");
    tryPlay();
    setSnowBoost(2.6);
    void party.offsetWidth;
    party.classList.add("is-on");
    $(".party__close").focus({ preventScroll: true });

    // Sonido: campanita + música más alta (si la persona no la apagó)
    if (!userMuted && !musicBtn.hidden) {
      if (NOTE.music.chime) {
        chimeAudio = chimeAudio || new Audio(NOTE.music.chime);
        chimeAudio.currentTime = 0;
        chimeAudio.play().catch(() => {});
      }
      if (!musicOn) setMusic(true, 1);
      else fadeTo(1, 1200);
    }

    if (reduceMotion) return;
    setTimeout(() => burstAt(window.innerWidth / 2, window.innerHeight * 0.3, 26, 200), 700);
    partyTimer = setInterval(() => {
      if (document.hidden) return;
      burstAt(window.innerWidth * (0.12 + Math.random() * 0.76), window.innerHeight * (0.12 + Math.random() * 0.4), 12, 110);
    }, 1300);
  }

  async function closeParty() {
    clearInterval(partyTimer);
    party.classList.remove("is-on");
    setStage("letter");
    setSnowBoost(1);
    if (musicOn) fadeTo(NOTE.music.volume, 900);
    await wait(700);
    party.hidden = true;
    video.pause();
    $('[data-action="finale"]').focus({ preventScroll: true });
  }

  $('[data-action="finale"]').addEventListener("click", openParty);
  $('[data-action="close-finale"]').addEventListener("click", closeParty);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !party.hidden) closeParty();
  });

  /* ───────────── Estrellitas ───────────── */

  const sparkLayer = $(".sparkles");
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill="currentColor"/></svg>';

  function startSparkles() {
    if (reduceMotion) return;
    const spawn = () => {
      if (!document.hidden && sparkLayer.childElementCount < 4) {
        const s = document.createElement("span");
        s.className = "sparkle";
        s.innerHTML = STAR;
        const edge = Math.random() < 0.5;
        const x = edge ? (Math.random() < 0.5 ? Math.random() * 12 : 88 + Math.random() * 10) : Math.random() * 96;
        s.style.left = `${x}%`;
        s.style.top = `${4 + Math.random() * 88}%`;
        s.style.setProperty("--s", `${8 + Math.random() * 10}px`);
        s.style.setProperty("--d", `${2.2 + Math.random() * 1.4}s`);
        s.addEventListener("animationend", () => s.remove());
        sparkLayer.append(s);
      }
      setTimeout(spawn, 1800 + Math.random() * 2600);
    };
    setTimeout(spawn, 1200);
  }

  function burstFrom(el, count, spread) {
    if (reduceMotion) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.4;
    const colors = ["#D9B979", "#E9A1A1", "#FFF9F0", "#A8B8A0", "#C95757"];
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "burst";
      b.innerHTML = STAR;
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const dist = spread * (0.55 + Math.random() * 0.6);
      b.style.setProperty("--x", `${cx}px`);
      b.style.setProperty("--y", `${cy}px`);
      b.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      b.style.setProperty("--ty", `${Math.sin(angle) * dist - 30}px`);
      b.style.setProperty("--s", `${7 + Math.random() * 10}px`);
      b.style.setProperty("--c", colors[i % colors.length]);
      b.addEventListener("animationend", () => b.remove());
      sparkLayer.append(b);
    }
  }

  /* ───────────── Nieve (canvas ligero) ───────────── */

  const canvas = $(".snow");
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let snowRunning = false;
  let w = 0, h = 0, dpr = 1;
  let boost = 1;

  function setSnowBoost(level) {
    boost = level;
    if (reduceMotion) return;
    if (!snowRunning) startSnow();
    else resize();
  }

  function resize() {
    dpr = 1; // los copos no necesitan resolución retina: 4 veces menos trabajo
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(70, Math.max(28, w / 9)) * boost);
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function makeFlake(randomY) {
    const r = 0.8 + Math.random() * 2.2;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -10,
      r,
      vy: 0.25 + r * 0.22,
      phase: Math.random() * Math.PI * 2,
      sway: 0.3 + Math.random() * 0.6,
      a: 0.35 + Math.random() * 0.5
    };
  }

  function tick() {
    if (!snowRunning) return;
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        f.phase += 0.012;
        f.y += f.vy * (boost > 1 ? 1.35 : 1);
        f.x += Math.sin(f.phase) * f.sway * 0.4;
        if (f.y > h + 6) Object.assign(f, makeFlake(false));
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  function startSnow() {
    if (reduceMotion || snowRunning) return;
    snowRunning = true;
    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(tick);
  }
})();
