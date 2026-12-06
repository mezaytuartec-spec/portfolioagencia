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
      work_h2: "Algunos trabajos", h_long: "Videos largos", tab_long: "Largos", tab_short: "Shorts",
      points_h: "Qué hacemos",
      cta_h2: "¿Tienes un proyecto?", cta_p: "Escríbenos por el medio que te quede más cómodo.",
      write: "Escribir", open_profile: "Abrir perfil", copy: "Copiar usuario", copied: "Usuario de Discord copiado", watch: "Ver en YouTube ↗",
      foot_l: "© 2026", foot_r: "Los videos pertenecen a sus respectivos creadores.",
      wa_msg: "Hola, vi tu portfolio y me interesa trabajar con ustedes.",
      close: "Cerrar", prev: "Anterior", next: "Siguiente", watch_label: "Ver video"
    },
    en: {
      nav_cta: "Message us", btn_work: "See our work", btn_contact: "Get in touch",
      work_h2: "Some of our work", h_long: "Long videos", tab_long: "Long videos", tab_short: "Shorts",
      points_h: "What we do",
      cta_h2: "Got a project?", cta_p: "Message us on whichever is easiest for you.",
      write: "Write", open_profile: "Open profile", copy: "Copy username", copied: "Discord username copied", watch: "Watch on YouTube ↗",
      foot_l: "© 2026", foot_r: "Videos belong to their respective creators.",
      wa_msg: "Hi, I saw your portfolio and I'm interested in working with you.",
      close: "Close", prev: "Previous", next: "Next", watch_label: "Watch video"
    }
  };

  let lang = localStorage.getItem("lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  const txt = k => (S.copy[lang] && S.copy[lang][k] !== undefined ? S.copy[lang][k] : UI[lang][k]);
  const loc = x => (x && typeof x === "object" ? x[lang] : x);   // tag: texto o {es,en}

  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  const hasWork = V.length > 0;
  let tab = "long";            // pestaña activa (solo si S.tabs)
  let list = [], cur = -1, lastFocus = null;

  /* ------------------------------------------------------------- trabajo */
  const longs = () => V.filter(v => v.format === "long");
  const shorts = () => V.filter(v => v.format === "short");

  function card(v) {
    return `<button class="card ${v.format}" data-idx="${V.indexOf(v)}" aria-label="${v.title}">
      <span class="thumb"><img src="${v.poster}" alt="" loading="lazy" decoding="async"><span class="play">${PLAY}</span></span>
      <span class="info"><span class="tag">${loc(v.tag)}</span><span class="ttl">${v.title}</span></span>
    </button>`;
  }

  let visible = V;
  function renderWork() {
    const L = longs(), Sh = shorts();
    const seg = $("#seg");
    if (S.tabs && L.length && Sh.length) {
      seg.innerHTML =
        `<button role="tab" class="${tab === "long" ? "on" : ""}" data-tab="long">${txt("tab_long")}<small>${L.length}</small></button>` +
        `<button role="tab" class="${tab === "short" ? "on" : ""}" data-tab="short">${txt("tab_short")}<small>${Sh.length}</small></button>`;
    } else { seg.innerHTML = ""; tab = null; }

    const showLong = L.length && (!S.tabs || tab === "long" || tab === null);
    const showShort = Sh.length && (!S.tabs || tab === "short" || tab === null);
    $("#grid-long").innerHTML = showLong ? L.map(card).join("") : "";
    $("#grid-short").innerHTML = showShort ? Sh.map(card).join("") : "";
    $("#g-long").hidden = !showLong;
    $("#g-short").hidden = !showShort;
    // los títulos de grupo solo se muestran si hay largos y shorts apilados (sin pestañas)
    const stacked = !S.tabs && L.length && Sh.length;
    $("#g-long").classList.toggle("nohead", !stacked);
    $("#g-short").classList.toggle("nohead", !stacked);
    visible = [...(showLong ? L : []), ...(showShort ? Sh : [])];
  }

  function renderHero() {
    const sc = $("#showcase");
    const cls = ["l", "c", "r"];
    // el del medio es el 2.º de la lista configurada; los costados el 1.º y el 3.º
    sc.innerHTML = (S.hero || []).slice(0, 3).map((i, n) => {
      const v = V[i];
      return `<button class="sc ${cls[n]}" data-hero="${i}" aria-label="${txt("watch_label")}"><img src="${v.poster}" alt="" width="405" height="720"><span class="play">${PLAY}</span></button>`;
    }).join("");
  }

  function renderPoints() {
    $("#points-list").innerHTML = (S.copy[lang].points || []).map(p => `<div class="point"><h3>${p.t}</h3><p>${p.p}</p></div>`).join("");
  }

  document.addEventListener("click", e => {
    const tb = e.target.closest("[data-tab]");
    if (tb) { tab = tb.dataset.tab; return renderWork(); }
    const h = e.target.closest("[data-hero]");
    if (h) return openModal(V, +h.dataset.hero);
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
    const yt = $("#m-yt");
    yt.hidden = !v.yt;
    if (v.yt) { yt.href = `https://www.youtube.com/watch?v=${v.yt}`; yt.textContent = txt("watch"); }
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
    if (hasWork) { renderWork(); renderHero(); renderPoints(); }
  }
  $("#lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  /* página sin trabajos (raíz): solo contacto */
  if (!hasWork) {
    $("#work").hidden = true; $("#points").hidden = true;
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
