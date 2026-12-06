(() => {
  "use strict";

  const S = window.SITE;
  const G = S.groups || null;          // solo la raíz: todas las especialidades juntas
  const V = G ? G.flatMap(g => g.videos) : S.videos;   // mismos objetos que usan las secciones
  const C = S.contact;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Textos comunes a todas las páginas. Los textos de cada página están en src/pages.mjs */
  const UI = {
    es: {
      nav_cta: "Escríbenos", btn_work: "Ver trabajos", btn_contact: "Contactar",
      work_h2: "Algunos trabajos", fmt_short: "Short", fmt_long: "Video largo",
      cta_h2: "¿Tienes un proyecto?", cta_p: "Escríbenos por el medio que te quede más cómodo.",
      h_long_n: "Videos largos", h_short_n: "Shorts", n_videos: "videos", spec_aria: "Especialidades", write: "Escribir", open_profile: "Abrir perfil", copy: "Copiar usuario", copied: "Usuario de Discord copiado",
      foot_l: "© 2026",
      wa_msg: "Hola, vi tu portfolio y me interesa trabajar con ustedes.",
      close: "Cerrar", prev: "Anterior", next: "Siguiente"
    },
    en: {
      nav_cta: "Message us", btn_work: "See our work", btn_contact: "Get in touch",
      work_h2: "Some of our work", fmt_short: "Short", fmt_long: "Long video",
      cta_h2: "Got a project?", cta_p: "Message us on whichever is easiest for you.",
      h_long_n: "Long videos", h_short_n: "Shorts", n_videos: "videos", spec_aria: "Specialties", write: "Write", open_profile: "Open profile", copy: "Copy username", copied: "Discord username copied",
      foot_l: "© 2026",
      wa_msg: "Hi, I saw your portfolio and I'm interested in working with you.",
      close: "Close", prev: "Previous", next: "Next"
    }
  };

  let lang = localStorage.getItem("lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  const txt = k => (S.copy[lang] && S.copy[lang][k] !== undefined ? S.copy[lang][k] : UI[lang][k]);
  const loc = x => (x && typeof x === "object" ? x[lang] : x);   // tag: texto o {es,en}

  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  if (G) document.body.classList.add("home");
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  let list = [], cur = -1, lastFocus = null;

  /* ------------------------------------------------------------- trabajo */
  const ratioOf = v => v.ratio || (v.format === "long" ? "16/9" : "9/16");
  const natural = v => { const [w, h] = ratioOf(v).split("/").map(Number); return w / h; };

  /* Dos columnas, una más ancha que la otra, con mucho aire entre videos. En la grilla los
     largos se ven en 16:9 y los shorts recortados (4:5 en la columna angosta, 5:4 en la ancha).
     Al tocar uno se abre el video completo en su formato real. */
  const WIDE = 0.58, GAP_COL = 36;

  function card(v, ar) {
    const label = txt(v.format === "long" ? "fmt_long" : "fmt_short") + " · " + ratioOf(v).replace("/", ":");
    return `<button class="card" data-idx="${V.indexOf(v)}" aria-label="${esc(v.title)}">
      <span class="thumb" style="aspect-ratio:${ar}"><img src="${v.poster}" alt="" decoding="async"${G ? " loading=\"lazy\"" : ""} style="object-position:50% ${natural(v) < 1 ? 25 : 50}%"><span class="play">${PLAY}</span></span>
      <span class="info"><span class="meta"><span class="ttl">${esc(v.title)}</span><span class="tag">${loc(v.tag)}</span></span><span class="fmt">${label}</span></span>
    </button>`;
  }

  let visible = V, lastW = 0;
  function renderNiche() {
    const L = V.filter(v => v.format === "long"), Sh = V.filter(v => v.format !== "long"), mix = [];
    while (L.length || Sh.length) { if (L.length) mix.push(L.shift()); if (Sh.length) mix.push(Sh.shift()); }
    visible = mix;
    const g = $("#grid"), W = g.clientWidth;
    lastW = W;
    g.className = "grid";
    if (W < 760) {                       // celular / tablet chica: una columna
      g.innerHTML = `<div class="col">` + mix.map(v => card(v, v.format === "long" ? "16/9" : "4/5")).join("") + `</div>`;
      return;
    }
    g.className = "grid";
    if (!mix.some(v => v.format === "long")) {   // solo shorts: filas parejas y centradas
      const n = mix.length, c = n <= 3 ? n : n <= 6 ? 3 : 4;
      g.className = "grid flat";
      g.innerHTML = mix.map(v => card(v, "4/5").replace("class=\"card\"", `class="card" style="width:calc((100% - ${GAP_COL * (c - 1)}px) / ${c})"`)).join("");
      return;
    }
    const wA = (W - GAP_COL) * WIDE, wB = (W - GAP_COL) * (1 - WIDE);
    const arOf = (v, wide) => v.format === "long" ? 16 / 9 : wide ? 5 / 4 : 4 / 5;
    const cols = [{ h: 0, html: "", wide: true, w: wA }, { h: 0, html: "", wide: false, w: wB }];
    for (const v of mix) {            // cada video va a la columna que va más baja
      const c = cols[0].h <= cols[1].h ? cols[0] : cols[1];
      const ar = arOf(v, c.wide);
      c.html += card(v, ar === 16 / 9 ? "16/9" : ar === 5 / 4 ? "5/4" : "4/5");
      c.h += c.w / ar + 110;
    }
    g.innerHTML = `<div class="col wide" style="flex:${WIDE}">${cols[0].html}</div><div class="col" style="flex:${1 - WIDE}">${cols[1].html}</div>`;
  }
  /* Raíz: una sección por especialidad, con los largos en una grilla y los shorts en otra.
     Mismo tamaño en todas, así queda ordenado aunque haya muchos videos. */
  // cantidad de columnas que deja la última fila lo más llena posible (evita un video suelto)
  const colsFor = (n, max) => { let best = Math.min(n, max), bestScore = -1; for (let c = Math.min(n, max); c >= 2; c--) { const r = n % c || c, s = r / c; if (s > bestScore + 0.001) { best = c; bestScore = s; } } return n <= max ? n : best; };
  const homeKey = () => { const W = innerWidth; return [W > 1100 ? 3 : W > 760 ? 2 : 1, W > 1100 ? 5 : W > 760 ? 4 : 2].join(); };
  let hk = "";
  function renderHome() {
    hk = homeKey();
    const [mL, mS] = hk.split(",").map(Number);
    const nav = G.map(g => `<a href="#${g.slug}">${loc(g.name)}</a>`).join("");
    const sec = G.map(g => {
      const L = g.videos.filter(v => v.format === "long"), Sh = g.videos.filter(v => v.format !== "long");
      const grid = (arr, cls, sub, max) => arr.length ? `
        ${L.length && Sh.length ? `<h3 class="sub-h">${txt(sub)}</h3>` : ""}
        <div class="hg ${cls}" style="--c:${colsFor(arr.length, max)}">${arr.map(v => card(v, v.format === "long" ? "16/9" : "9/16")).join("")}</div>` : "";
      return `<section class="niche" id="${g.slug}">
        <div class="niche-h"><h2>${loc(g.name)}</h2><span>${g.videos.length} ${txt("n_videos")}</span></div>
        ${grid(L, "hg-long", "h_long_n", mL)}${grid(Sh, "hg-short", "h_short_n", mS)}
      </section>`;
    }).join("");
    $("#grid").className = "home-grid";
    $("#grid").innerHTML = `<nav class="chips" aria-label="${txt("spec_aria")}">${nav}</nav>` + sec;
    const fl = $("#foot-links");
    fl.hidden = false;
    fl.innerHTML = G.map(g => `<a href="/${g.slug}">${loc(g.name)}</a>`).join("");
  }
  const renderWork = () => (G ? renderHome() : renderNiche());

  let rz;
  new ResizeObserver(() => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => { if (G) { if (homeKey() !== hk) renderHome(); } else if (Math.abs($("#grid").clientWidth - lastW) > 1) renderNiche(); });
  }).observe($("#grid"));

  document.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (!c) return;
    const v = V[+c.dataset.idx];
    // en la raíz se navega dentro de la misma especialidad, en el orden en que se ve (largos y después shorts)
    const l = G ? (vs => [...vs.filter(x => x.format === "long"), ...vs.filter(x => x.format !== "long")])(V.filter(x => x.niche === v.niche)) : visible;
    openModal(l, l.indexOf(v));
  });

  /* ----------------------------------------------------------- reproductor */
  const modal = $("#modal"), media = $("#m-media");

  function openModal(l, i) {
    if (i < 0) return;
    list = l; cur = i; lastFocus = document.activeElement;
    mount();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    $("#m-x").focus({ preventScroll: true });
  }
  function mount() {
    const v = list[cur];
    const r = v.ratio === "16/9" ? "r169" : v.ratio === "3/4" ? "r34" : "r916";
    media.className = "m-media " + r;
    media.innerHTML = v.yt
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(v.title)}"></iframe>`
      : `<video src="${v.src}" poster="${v.poster}" controls autoplay playsinline></video>`;
    $("#m-t").textContent = v.title;
    $("#m-c").textContent = `${loc(v.tag)} · ${cur + 1} / ${list.length}`;
  }
  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    media.innerHTML = "";                       // corta la reproducción al instante
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  const step = d => { cur = (cur + d + list.length) % list.length; mount(); };
  $("#m-x").addEventListener("click", closeModal);
  $("#m-bd").addEventListener("click", closeModal);
  $("#m-prev").addEventListener("click", () => step(-1));
  $("#m-next").addEventListener("click", () => step(1));
  addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });

  /* ---------------------------------------------------------------- idioma */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.textContent = txt(el.dataset.i18n); });
    $("#eyebrow").textContent = txt("eyebrow") || "";
    $("#h1").textContent = txt("h1");
    $("#sub").textContent = txt("sub");
    $("#lang").textContent = lang === "es" ? "EN" : "ES";
    $("#m-x").setAttribute("aria-label", txt("close"));
    $("#m-prev").setAttribute("aria-label", txt("prev"));
    $("#m-next").setAttribute("aria-label", txt("next"));
    $("#wa").href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt("wa_msg"))}`;
    $("#wa-label").textContent = C.whatsappLabel;
    $("#dc").href = C.discordUrl;
    $("#dc-label").textContent = C.discordUser;
    $("#ml").href = `mailto:${C.email}`;
    $("#ml-label").textContent = C.email;
    renderWork();
  }
  $("#lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  /* ----------------------------------------------------------- copiar usuario */
  const toast = $("#toast");
  let toastT;
  $("#copy-dc").addEventListener("click", async e => {
    e.preventDefault(); e.stopPropagation();
    try { await navigator.clipboard.writeText(C.discordUser); }
    catch { const ta = document.createElement("textarea"); ta.value = C.discordUser; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast.textContent = txt("copied"); toast.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 2000);
  });

  /* ------------------------------------------------ efectos livianos (sin scroll handler) */
  new IntersectionObserver(([e]) => $("#nav").classList.toggle("scrolled", !e.isIntersecting)).observe($("#sentinel"));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  const watchReveal = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));

  applyLang();
  watchReveal();
})();
