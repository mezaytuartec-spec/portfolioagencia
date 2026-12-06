(() => {
  "use strict";

  const S = window.SITE;
  const V = S.videos;
  const C = S.contact;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Textos comunes a todas las páginas. Los textos de cada página están en src/pages.mjs */
  const UI = {
    es: {
      nav_cta: "Escríbenos", btn_work: "Ver trabajos", btn_contact: "Contactar",
      work_h2: "Algunos trabajos", fmt_short: "Short", fmt_long: "Video largo", h_long: "Videos largos", tab_long: "Largos", tab_short: "Shorts",
      cta_h2: "¿Tienes un proyecto?", cta_p: "Escríbenos por el medio que te quede más cómodo.",
      write: "Escribir", open_profile: "Abrir perfil", copy: "Copiar usuario", copied: "Usuario de Discord copiado",
      foot_l: "© 2026",
      wa_msg: "Hola, vi tu portfolio y me interesa trabajar con ustedes.",
      close: "Cerrar", prev: "Anterior", next: "Siguiente", watch_label: "Ver video"
    },
    en: {
      nav_cta: "Message us", btn_work: "See our work", btn_contact: "Get in touch",
      work_h2: "Some of our work", fmt_short: "Short", fmt_long: "Long video", h_long: "Long videos", tab_long: "Long videos", tab_short: "Shorts",
      cta_h2: "Got a project?", cta_p: "Message us on whichever is easiest for you.",
      write: "Write", open_profile: "Open profile", copy: "Copy username", copied: "Discord username copied",
      foot_l: "© 2026",
      wa_msg: "Hi, I saw your portfolio and I'm interested in working with you.",
      close: "Close", prev: "Previous", next: "Next", watch_label: "Watch video"
    }
  };

  let lang = localStorage.getItem("lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  const txt = k => (S.copy[lang] && S.copy[lang][k] !== undefined ? S.copy[lang][k] : UI[lang][k]);
  const loc = x => (x && typeof x === "object" ? x[lang] : x);   // tag: texto o {es,en}

  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  const hasWork = V.length > 0;
  let list = [], cur = -1, lastFocus = null;

  /* ------------------------------------------------------------- trabajo */
  // largos y shorts mezclados en una sola grilla: uno de cada, alternando
  function mixed() {
    const L = V.filter(v => v.format === "long"), Sh = V.filter(v => v.format !== "long"), out = [];
    while (L.length || Sh.length) { if (L.length) out.push(L.shift()); if (Sh.length) out.push(Sh.shift()); }
    return out;
  }
  const ratioOf = v => v.ratio || (v.format === "long" ? "16/9" : "9/16");
  const natural = v => { const [w, h] = ratioOf(v).split("/").map(Number); return w / h; };
  const GAP = 14;

  /* En la grilla los videos se recortan un poco (largos ~7:5, shorts cuadrados) para que todo encaje
     sin huecos. Al tocar uno se abre el video completo, en su formato real. */
  const weight = v => Math.min(1.4, Math.max(1, natural(v)));

  function card(v, w, h) {
    return `<button class="card" data-idx="${V.indexOf(v)}" style="${h ? "height:" + h + "px;" : ""}flex:${w} 1 0" aria-label="${v.title}">
      <img src="${v.poster}" alt="" decoding="async" style="object-position:50% ${natural(v) < 1 ? 25 : 50}%">
      <span class="fmt">${txt(v.format === "long" ? "fmt_long" : "fmt_short")} · ${ratioOf(v).replace("/", ":")}</span>
      <span class="play">${PLAY}</span>
      <span class="info"><span class="ttl">${v.title}</span><span class="tag">${loc(v.tag)}</span></span>
    </button>`;
  }

  /* Reparte los videos en filas que llenan todo el ancho: busca la combinación en la que
     la altura de cada fila se parezca más a la deseada (ningún hueco, ninguna fila suelta). */
  function plan(items, W) {
    const n = items.length, w = items.map(weight), Ht = W * 0.38;
    const best = [0], from = [];
    for (let i = 1; i <= n; i++) {
      best[i] = Infinity;
      for (let k = 1; k <= 4 && k <= i; k++) {
        if (k === 1 && n > 1) continue;
        const j = i - k;
        if (best[j] === Infinity) continue;
        const sum = w.slice(j, i).reduce((a, b) => a + b, 0);
        const h = (W - GAP * (k - 1)) / sum;
        const cost = best[j] + (h - Ht) * (h - Ht);
        if (cost < best[i]) { best[i] = cost; from[i] = j; }
      }
    }
    const rows = [];
    for (let i = n; i > 0; i = from[i]) {
      const j = from[i], sum = w.slice(j, i).reduce((a, b) => a + b, 0);
      rows.unshift({ items: items.slice(j, i), w: w.slice(j, i), h: Math.round((W - GAP * (i - j - 1)) / sum) });
    }
    return rows;
  }

  let visible = V, lastW = 0;
  function renderWork() {
    const L = V.filter(v => v.format === "long"), Sh = V.filter(v => v.format !== "long"), mix = [];
    while (L.length || Sh.length) { if (L.length) mix.push(L.shift()); if (Sh.length) mix.push(Sh.shift()); }
    const g = $("#grid"), W = g.clientWidth;
    lastW = W;
    let rows;
    if (W < 640) {     // celular: uno por fila, a todo el ancho
      rows = mix.map(v => ({ items: [v], w: [1], h: Math.round(W / (v.format === "long" ? 1.3 : 0.85)) }));
    } else rows = plan(mix, W);
    visible = rows.flatMap(r => r.items);
    g.innerHTML = rows.map(r => `<div class="row" style="height:${r.h}px">` + r.items.map((v, i) => card(v, r.w[i])).join("") + `</div>`).join("");
  }
  let rz;
  new ResizeObserver(() => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => { if (hasWork && Math.abs($("#grid").clientWidth - lastW) > 1) renderWork(); });
  }).observe($("#grid"));

  document.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c) openModal(visible, visible.indexOf(V[+c.dataset.idx]));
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
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${v.title}"></iframe>`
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
    if (hasWork) { renderWork(); }
  }
  $("#lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  /* página sin trabajos (raíz): solo contacto */
  if (!hasWork) {
    $("#work").hidden = true;
    $("#hero").classList.add("no-work");
    document.body.classList.add("contact-only");
    $(".cta-row .btn").hidden = true;
  }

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
