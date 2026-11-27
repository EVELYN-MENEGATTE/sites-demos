/* =========================================================
   TEMPLATE SITE BASIC — GabitsDesign
   Não precisa editar este arquivo para trocar de cliente.
   Os dados vêm do index.html:
   - <body data-whatsapp="55...">
   - data-wa="mensagem" em qualquer link de WhatsApp
   - horários em <tr data-dia data-abre data-fecha>
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const NUM = document.body.dataset.whatsapp || "";

  /* ---------- links de WhatsApp ---------- */
  $$("[data-wa]").forEach(a => {
    a.href = `https://wa.me/${NUM}?text=${encodeURIComponent(a.dataset.wa)}`;
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- horários: dia de hoje + "Aberto agora" (só texto) ---------- */
  const linhas = $$(".horarios tr[data-dia]");
  if (linhas.length) {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h = +p.hour + +p.minute / 60;
    const fmt = x => { const m = Math.round((x % 1) * 60); return `${Math.floor(x)}h${m ? String(m).padStart(2, "0") : ""}`; };
    const hor = d => { const tr = linhas.find(t => +t.dataset.dia === d); return tr && tr.dataset.abre ? [+tr.dataset.abre, +tr.dataset.fecha] : null; };
    linhas.forEach(t => t.classList.toggle("hoje", +t.dataset.dia === dia));
    const hoje = hor(dia);
    let txt, aberto = false;
    if (hoje && h >= hoje[0] && h < hoje[1]) { aberto = true; txt = `Aberto agora, até ${fmt(hoje[1])}`; }
    else if (hoje && h < hoje[0]) txt = `Fechado agora. Abrimos hoje às ${fmt(hoje[0])}`;
    else {
      const nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
      for (let i = 1; i <= 7; i++) { const d = (dia + i) % 7, x = hor(d); if (x) { txt = `Fechado agora. Abrimos ${i === 1 ? "amanhã" : nomes[d]} às ${fmt(x[0])}`; break; } }
    }
    $$("[data-status]").forEach(s => { if (txt) { s.hidden = false; s.textContent = txt; s.classList.toggle("fechado", !aberto); } });
  }
  $$("[data-ano]").forEach(e => { e.textContent = new Date().getFullYear(); });

  /* ---------- menu (celular) ---------- */
  const nav = $("#nav"), btn = $(".menu-btn");
  const fecha = () => { nav.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => { const abre = !nav.classList.contains("aberto"); nav.classList.toggle("aberto", abre); btn.setAttribute("aria-expanded", abre); });
  $$("a", nav).forEach(a => a.addEventListener("click", fecha));
  addEventListener("keydown", e => { if (e.key === "Escape") fecha(); });

  /* ---------- borda do topo ao rolar ---------- */
  const topo = $(".topo");
  addEventListener("scroll", () => topo.classList.toggle("rolou", scrollY > 10), { passive: true });

  /* ---------- entrada suave ao rolar ---------- */
  const els = $$(".rv");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
})();
