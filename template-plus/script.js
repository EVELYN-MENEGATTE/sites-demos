/* =========================================================
   TEMPLATE SITE PLUS — GabitsDesign
   Não precisa editar este arquivo para trocar de cliente.
   Os dados vêm do index.html:
   - <body data-whatsapp="55..." data-nome="...">
   - data-wa="mensagem" em qualquer link/botão de WhatsApp
   - horários em <tr data-dia data-abre data-fecha>
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NUM = document.body.dataset.whatsapp || "";
  const NOME = document.body.dataset.nome || "";
  const FUSO = "America/Sao_Paulo";

  /* ---------- hora local (São Paulo) ---------- */
  const agora = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: FUSO, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    return { dia, h: +p.hour + +p.minute / 60 };
  };
  const saudacao = () => { const { h } = agora(); return h < 12 ? "Bom dia!" : h < 18 ? "Boa tarde!" : "Boa noite!"; };
  const linkWa = msg => `https://wa.me/${NUM}?text=${encodeURIComponent(`${saudacao()} ${msg}`.trim())}`;

  /* ---------- links de WhatsApp + confirmação "Abrindo…" ---------- */
  $$("[data-wa]").forEach(a => {
    a.href = linkWa(a.dataset.wa);
    a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("pointerenter", () => { a.href = linkWa(a.dataset.wa); });
    a.addEventListener("click", () => { a.href = linkWa(a.dataset.wa); confirma(a, "Abrindo…"); });
  });
  function confirma(el, txt) {
    if (el.classList.contains("ok")) return;
    const alvo = el.querySelector("span"), ico = el.querySelector("use");
    const antes = alvo && alvo.textContent;
    el.classList.add("ok");
    if (alvo) alvo.textContent = txt;
    if (ico) ico.setAttribute("href", "#i-check");
    setTimeout(() => {
      el.classList.remove("ok");
      if (alvo) alvo.textContent = antes;
      if (ico) ico.setAttribute("href", "#i-wa");
    }, 1800);
  }

  /* ---------- horários: dia de hoje + status "Aberto agora" ---------- */
  const linhas = $$(".horarios tr[data-dia]");
  const fmt = h => { const m = Math.round((h % 1) * 60); return `${Math.floor(h)}h${m ? String(m).padStart(2, "0") : ""}`; };
  const atualizaStatus = () => {
    if (!linhas.length) return;
    const { dia, h } = agora();
    const hor = d => { const tr = linhas.find(t => +t.dataset.dia === d); return tr && tr.dataset.abre ? [+tr.dataset.abre, +tr.dataset.fecha] : null; };
    linhas.forEach(t => t.classList.toggle("hoje", +t.dataset.dia === dia));
    const hoje = hor(dia);
    let txt, aberto = false;
    if (hoje && h >= hoje[0] && h < hoje[1]) {
      aberto = true;
      txt = hoje[1] - h <= 1 ? `Fechamos às ${fmt(hoje[1])}. Ainda dá tempo de chamar.` : `Aberto agora, até ${fmt(hoje[1])}`;
    } else if (hoje && h < hoje[0]) {
      txt = `Fechado agora. Abrimos hoje às ${fmt(hoje[0])}`;
    } else {
      const nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
      for (let i = 1; i <= 7; i++) {
        const d = (dia + i) % 7, x = hor(d);
        if (x) { txt = `Fechado agora. Abrimos ${i === 1 ? "amanhã" : nomes[d]} às ${fmt(x[0])}`; break; }
      }
    }
    $$("[data-status]").forEach(s => {
      if (!txt) return;
      s.hidden = false; s.classList.toggle("fechado", !aberto); $("span", s).textContent = txt;
    });
  };
  atualizaStatus(); setInterval(atualizaStatus, 60000);
  $$("[data-ano]").forEach(e => { e.textContent = new Date().getFullYear(); });

  /* ---------- menu (celular) ---------- */
  const nav = $("#nav"), menuBtn = $(".menu-btn");
  const fechaMenu = () => { nav.classList.remove("aberto"); menuBtn.setAttribute("aria-expanded", "false"); };
  menuBtn.addEventListener("click", () => {
    const abre = !nav.classList.contains("aberto");
    nav.classList.toggle("aberto", abre); menuBtn.setAttribute("aria-expanded", abre);
  });
  $$("a", nav).forEach(a => a.addEventListener("click", fechaMenu));
  addEventListener("keydown", e => { if (e.key === "Escape") fechaMenu(); });

  /* ---------- topo: borda ao rolar, some ao descer (celular) ---------- */
  const topo = $(".topo");
  let ultimoY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    topo.classList.toggle("rolou", y > 10);
    if (!nav.classList.contains("aberto")) topo.classList.toggle("esconde", y > 300 && y > ultimoY);
    ultimoY = y;
  }, { passive: true });

  /* ---------- sublinhado do menu acompanha a seção ---------- */
  const marca = $(".nav-marca");
  const linksNav = $$("a[href^='#']", nav);
  const moveMarca = a => {
    linksNav.forEach(l => l.classList.toggle("atual", l === a));
    if (!a) { marca.style.opacity = 0; return; }
    marca.style.opacity = 1; marca.style.width = a.offsetWidth + "px"; marca.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const secoes = linksNav.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const visiveis = new Map();
  const ioNav = new IntersectionObserver(es => {
    es.forEach(e => visiveis.set(e.target, e.isIntersecting));
    const s = secoes.find(x => visiveis.get(x));
    moveMarca(s ? linksNav.find(a => a.getAttribute("href") === "#" + s.id) : null);
  }, { rootMargin: "-45% 0px -50% 0px" });
  secoes.forEach(s => ioNav.observe(s));

  /* ---------- revelação ao rolar ---------- */
  $$(".cards .card, .pessoas li, .dif-lista li").forEach(el => {
    el.classList.add("rv");
    const irmaos = [...el.parentElement.children];
    el.style.setProperty("--d", (irmaos.indexOf(el) % 4) * 0.07 + "s");
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  $$(".rv, .rv-foto, .horarios").forEach(el => calmo ? el.classList.add("in") : io.observe(el));

  /* ---------- abas com pílula + filtro com reorganização ---------- */
  const abas = $(".abas");
  if (abas) {
    const pill = $(".pill", abas), botoes = $$("[role=tab]", abas), cards = $$(".cards .card");
    const movePill = b => { pill.style.width = b.offsetWidth + "px"; pill.style.transform = `translateX(${b.offsetLeft}px)`; };
    const aplica = f => cards.forEach(c => { c.hidden = f !== "todos" && c.dataset.cat !== f; });
    const filtra = b => {
      if (b.getAttribute("aria-selected") === "true") return;
      botoes.forEach(x => { x.setAttribute("aria-selected", x === b); x.tabIndex = x === b ? 0 : -1; });
      movePill(b);
      const f = b.dataset.filtro;
      cards.forEach(c => c.classList.add("in"));
      if (calmo) return aplica(f);
      if (document.startViewTransition) {
        cards.forEach((c, i) => { c.style.viewTransitionName = "card-" + i; });
        document.startViewTransition(() => aplica(f)).finished.finally(() => cards.forEach(c => { c.style.viewTransitionName = ""; }));
      } else {
        cards.filter(c => !c.hidden).forEach(c => c.classList.add("sai"));
        setTimeout(() => {
          cards.forEach(c => c.classList.remove("sai"));
          aplica(f);
          cards.filter(c => !c.hidden).forEach((c, i) => {
            c.classList.remove("entra"); void c.offsetWidth;
            c.style.animationDelay = i * 0.05 + "s"; c.classList.add("entra");
          });
        }, 170);
      }
    };
    botoes.forEach((b, i) => {
      b.tabIndex = b.getAttribute("aria-selected") === "true" ? 0 : -1;
      b.addEventListener("click", () => filtra(b));
      b.addEventListener("keydown", e => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        const n = botoes[(i + d + botoes.length) % botoes.length]; n.focus(); filtra(n);
      });
    });
    const sel = () => botoes.find(b => b.getAttribute("aria-selected") === "true");
    requestAnimationFrame(() => movePill(sel()));
    addEventListener("resize", () => movePill(sel()));
    document.fonts && document.fonts.ready.then(() => movePill(sel()));
  }

  /* ---------- card expansível "Detalhes" ---------- */
  $$(".card").forEach(c => {
    const btn = $(".mais-btn", c), mais = $(".mais", c);
    if (!btn || !mais) return;
    mais.inert = true;
    btn.addEventListener("click", () => {
      const abre = !c.classList.contains("aberto");
      c.classList.toggle("aberto", abre); btn.setAttribute("aria-expanded", abre); mais.inert = !abre;
    });
  });

  /* ---------- galeria: carrossel ---------- */
  const car = $(".carrossel");
  if (car) {
    const itens = $$("li", car), ant = $("[data-car=ant]"), prox = $("[data-car=prox]");
    const cont = $(".car-cont b"), total = $(".car-cont span");
    total.textContent = itens.length;
    const passo = () => itens[0].offsetWidth + 16;
    const atual = () => {
      const base = itens[0].offsetLeft, x = car.scrollLeft;
      let idx = 0, menor = Infinity;
      itens.forEach((li, n) => { const d = Math.abs(li.offsetLeft - base - x); if (d < menor) { menor = d; idx = n; } });
      return idx;
    };
    const atualiza = () => {
      const fim = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4;
      cont.textContent = fim ? itens.length : atual() + 1;
      ant.disabled = car.scrollLeft < 4; prox.disabled = fim;
    };
    ant.addEventListener("click", () => car.scrollBy({ left: -passo(), behavior: calmo ? "auto" : "smooth" }));
    prox.addEventListener("click", () => car.scrollBy({ left: passo(), behavior: calmo ? "auto" : "smooth" }));
    car.addEventListener("scroll", () => requestAnimationFrame(atualiza), { passive: true });
    car.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); prox.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ant.click(); }
    });
    atualiza();

    /* ampliação (lightbox) */
    const lb = $(".lightbox"), lbImg = $("img", lb), lbLeg = $(".lb-leg", lb);
    let i = 0;
    const mostra = n => {
      i = (n + itens.length) % itens.length;
      const img = $("img", itens[i]), leg = $("figcaption", itens[i]);
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lbLeg.textContent = leg ? leg.textContent : "";
      lbImg.classList.remove("troca"); void lbImg.offsetWidth; lbImg.classList.add("troca");
    };
    itens.forEach((li, n) => $(".amplia", li).addEventListener("click", () => { mostra(n); lb.showModal(); }));
    $(".lb-fechar", lb).addEventListener("click", () => lb.close());
    $(".lb-ant", lb).addEventListener("click", () => mostra(i - 1));
    $(".lb-prox", lb).addEventListener("click", () => mostra(i + 1));
    lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") mostra(i + 1);
      if (e.key === "ArrowLeft") mostra(i - 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) mostra(i + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- depoimentos ---------- */
  const deps = $$(".dep"), pontos = $(".dep-pontos");
  if (deps.length > 1 && pontos) {
    let atualDep = 0, timer;
    const vai = n => {
      atualDep = (n + deps.length) % deps.length;
      deps.forEach((d, k) => d.classList.toggle("ativo", k === atualDep));
      $$("button", pontos).forEach((b, k) => b.setAttribute("aria-current", k === atualDep));
    };
    deps.forEach((_, k) => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", `Depoimento ${k + 1}`);
      b.addEventListener("click", () => { vai(k); clearInterval(timer); });
      pontos.append(b);
    });
    vai(0);
    if (!calmo) {
      const sec = $(".depoimentos");
      new IntersectionObserver(([e]) => {
        clearInterval(timer);
        if (e.isIntersecting) timer = setInterval(() => vai(atualDep + 1), 7000);
      }).observe(sec);
    }
  } else if (pontos) pontos.remove();

  /* ---------- formulário → WhatsApp ---------- */
  const form = $("#form-wa");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form), nome = (d.get("nome") || "").trim();
      const campoNome = $("#f-nome").closest(".campo");
      campoNome.classList.remove("invalido");
      if (!nome) { void campoNome.offsetWidth; campoNome.classList.add("invalido"); $("#f-nome").focus(); return; }
      const linhasMsg = [
        `${saudacao()} Meu nome é ${nome}.`,
        `*Assunto:* ${d.get("assunto")}`,
        d.get("servico") ? `*Serviço:* ${d.get("servico")}` : null,
        d.get("periodo") ? `*Melhor período:* ${d.get("periodo")}` : null,
        (d.get("mensagem") || "").trim() ? `*Mensagem:* ${d.get("mensagem").trim()}` : null,
        "",
        `(enviado pelo site${NOME ? " " + NOME : ""})`
      ].filter(x => x !== null);
      window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(linhasMsg.join("\n"))}`, "_blank", "noopener");
      confirma($("button[type=submit]", form), "Abrindo o WhatsApp…");
    });
    $("#f-nome").addEventListener("input", e => e.target.closest(".campo").classList.remove("invalido"));
  }

  /* ---------- WhatsApp flutuante: sai de cena no contato ---------- */
  const flut = $(".wa-flutuante"), contato = $("#contato");
  if (flut && contato) {
    new IntersectionObserver(([e]) => flut.classList.toggle("recolhe", e.isIntersecting), { rootMargin: "0px 0px -30% 0px" }).observe(contato);
  }
})();
