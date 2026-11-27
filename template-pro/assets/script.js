/* =========================================================
   TEMPLATE SITE PRO — GabitsDesign
   Não precisa editar este arquivo para trocar de cliente:
   os dados ficam em assets/config.js e no HTML de cada página.
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const SITE = window.SITE || {};
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const body = document.body;

  /* ---------- hora de Brasília ---------- */
  const agora = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h: +p.hour + +p.minute / 60 };
  };
  const saudacao = () => { const { h } = agora(); return h < 12 ? "Bom dia!" : h < 18 ? "Boa tarde!" : "Boa noite!"; };
  const wa = msg => `https://wa.me/${SITE.whatsapp || ""}?text=${encodeURIComponent(msg)}`;

  /* ---------- links de WhatsApp ---------- */
  $$("[data-wa]").forEach(a => {
    const monta = () => { a.href = wa(`${saudacao()} ${a.dataset.wa.replace(/^Olá!\s*/, "")}`); };
    monta(); a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("pointerenter", monta); a.addEventListener("focus", monta);
  });
  $$("[data-wa-compartilha]").forEach(a => {
    a.href = `https://wa.me/?text=${encodeURIComponent(document.title + " " + location.href)}`;
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- horário de atendimento vivo ---------- */
  const status = () => {
    const H = SITE.horarios; if (!H) return;
    const { dia, h } = agora(), hoje = H[dia];
    const fmt = x => { const m = Math.round((x % 1) * 60); return `${Math.floor(x)}h${m ? String(m).padStart(2, "0") : ""}`; };
    let txt, aberto = false;
    if (hoje && h >= hoje[0] && h < hoje[1]) { aberto = true; txt = `Aberto agora, até as ${fmt(hoje[1])}`; }
    else if (hoje && h < hoje[0]) txt = `Respondemos hoje a partir das ${fmt(hoje[0])}`;
    else {
      const nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
      for (let i = 1; i <= 7; i++) { const d = (dia + i) % 7; if (H[d]) { txt = `Respondemos ${i === 1 ? "amanhã" : nomes[d]} a partir das ${fmt(H[d][0])}`; break; } }
    }
    $$("[data-status]").forEach(s => { if (!txt) return; s.hidden = false; s.textContent = txt; s.classList.toggle("fechado", !aberto); });
  };
  status(); setInterval(status, 60000);
  $$("[data-ano]").forEach(e => { e.textContent = new Date().getFullYear(); });

  /* ---------- menu: link ativo, submenu e cortina no celular ---------- */
  const pag = body.dataset.pagina;
  $$(".nav-lista a[data-pag]").forEach(a => { if (a.dataset.pag === pag) { a.classList.add("ativo"); a.setAttribute("aria-current", "page"); } });
  $$(".nav-lista > li").forEach((li, i) => li.style.setProperty("--i", i));
  const nav = $("#nav"), menuBtn = $(".menu-btn"), menuTxt = $(".menu-txt");
  const menu = abre => {
    nav.classList.toggle("aberto", abre); menuBtn.setAttribute("aria-expanded", abre);
    body.classList.toggle("menu-aberto", abre); menuTxt.textContent = abre ? "Fechar" : "Menu";
    document.documentElement.style.overflow = abre ? "hidden" : "";
    atualizaTopo();
  };
  menuBtn.addEventListener("click", () => menu(!nav.classList.contains("aberto")));
  $$(".sub-btn").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    const li = b.closest(".tem-sub"), abre = !li.classList.contains("aberto");
    li.classList.toggle("aberto", abre); b.setAttribute("aria-expanded", abre);
  }));
  document.addEventListener("click", e => { $$(".tem-sub.aberto").forEach(li => { if (!li.contains(e.target) && !nav.classList.contains("aberto")) { li.classList.remove("aberto"); $(".sub-btn", li).setAttribute("aria-expanded", "false"); } }); });
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("aberto")) { menu(false); menuBtn.focus(); }
    $$(".tem-sub.aberto").forEach(li => { li.classList.remove("aberto"); $(".sub-btn", li).setAttribute("aria-expanded", "false"); });
  });
  $$("a", nav).forEach(a => a.addEventListener("click", () => menu(false)));

  /* ---------- topo: transparente sobre o hero, some no rodapé; barra de progresso ---------- */
  const topo = $(".topo"), hero = $(".hero, .caso-capa"), rodape = $(".rodape"), barra = $(".progresso"), flut = $(".wa-flutuante");
  let rodapeVisivel = false;
  function atualizaTopo() {
    const y = scrollY, menuAberto = nav.classList.contains("aberto");
    const sobreHero = hero && body.hasAttribute("data-hero-escuro") && y < hero.offsetHeight * .95 - topo.offsetHeight;
    topo.classList.toggle("transparente", !!sobreHero && !menuAberto);
    topo.classList.toggle("some", rodapeVisivel && !menuAberto);
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (flut) flut.classList.toggle("escondido", menuAberto || (hero ? y < hero.offsetHeight * .6 : y < 200));
  }
  if (rodape) new IntersectionObserver(([e]) => { rodapeVisivel = e.intersectionRatio > .75 || (e.isIntersecting && e.boundingClientRect.top < innerHeight * .25); atualizaTopo(); }, { threshold: [0, .25, .5, .75, 1] }).observe(rodape);
  let rafTopo = 0;
  addEventListener("scroll", () => { if (!rafTopo) rafTopo = requestAnimationFrame(() => { rafTopo = 0; atualizaTopo(); }); }, { passive: true });
  addEventListener("resize", atualizaTopo);
  atualizaTopo();

  /* ---------- títulos que sobem por palavra ---------- */
  const io = (cb, opt) => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cb(e.target); obs.unobserve(e.target); } }), opt);
  let obs;
  obs = io(el => el.classList.add("in"), { rootMargin: "0px 0px -12% 0px" });
  $$("[data-split]").forEach(h => {
    const txt = h.textContent.trim();
    h.setAttribute("aria-label", txt);
    h.innerHTML = txt.split(/\s+/).map((w, i) => `<span class="pal" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ");
    calmo ? h.classList.add("in") : obs.observe(h);
  });
  $$(".galeria li").forEach((li, i) => { li.style.setProperty("--i", i % 3); calmo ? li.classList.add("in") : obs.observe(li); });
  $$(".escopo").forEach(ul => $$("li", ul).forEach((li, i) => li.style.setProperty("--i", i)));

  /* ---------- frase que acende palavra a palavra ---------- */
  const acende = $("[data-acende]");
  let palavras = [];
  if (acende && !calmo) {
    acende.innerHTML = acende.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
    palavras = $$(".w", acende);
  }

  /* ---------- processo: foto fixa troca a cada etapa (efeito principal) ---------- */
  const etapas = $$(".proc-etapas .etapa"), fotos = $$(".proc-fotos img");
  const etapasH = $("[data-etapas-h]");

  /* ---------- panorâmica de fotos (só tela grande com mouse) ---------- */
  const pans = mouse && !calmo && innerWidth > 1000 ? $$("[data-pan]") : [];

  const rolagem = () => {
    const vh = innerHeight;
    if (palavras.length) {
      const r = acende.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
      palavras.forEach((w, i) => w.style.setProperty("--w", Math.min(1, Math.max(0, p * palavras.length - i))));
    }
    if (etapas.length) {
      const meio = vh * .5;
      let ativa = 0;
      etapas.forEach((e, i) => {
        const r = e.getBoundingClientRect();
        if (r.top < meio) ativa = i;
        const p = Math.min(1, Math.max(0, (meio - r.top) / r.height));
        $(".etapa-barra i", e).style.setProperty("--p", p);
      });
      etapas.forEach((e, i) => { e.classList.toggle("ativa", i === ativa); e.classList.toggle("feita", i < ativa); });
      fotos.forEach((f, i) => f.classList.toggle("ativa", i === Math.min(ativa, fotos.length - 1)));
    }
    if (etapasH) {
      const r = etapasH.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .75 - r.top) / (r.height + vh * .1)));
      $(".etapas-linha", etapasH).style.setProperty("--p", calmo ? 1 : p);
      const itens = $$("[data-etapa-h]", etapasH);
      itens.forEach((it, i) => it.classList.toggle("feita", calmo || p >= (i + .5) / itens.length));
    }
    pans.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `scale(1.12) translateY(${(p * -6).toFixed(2)}%)`;
    });
  };
  if (palavras.length || etapas.length || etapasH || pans.length) {
    let raf = 0;
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; rolagem(); }); }, { passive: true });
    addEventListener("resize", rolagem);
    rolagem();
  }

  /* ---------- abertura: fotos que trocam sozinhas, com pausa ---------- */
  const slides = $("[data-slides]");
  if (slides) {
    const imgs = $$("img", slides), cont = $(".slides-cont b"), total = $(".slides-cont span");
    const bPausa = $("[data-slide=pausa]");
    let atual = 0, timer = null, pausado = false;
    total.textContent = imgs.length;
    // fotos abaixo da primeira tela baixam logo depois que a página abre
    addEventListener("load", () => imgs.forEach(i => { i.loading = "eager"; }));
    const vai = n => {
      const prox = (n + imgs.length) % imgs.length;
      if (prox === atual) return;
      imgs.forEach(i => i.classList.remove("saindo"));
      imgs[atual].classList.add("saindo"); imgs[atual].classList.remove("ativa");
      void imgs[prox].offsetWidth;
      imgs[prox].classList.add("ativa");
      atual = prox; cont.textContent = atual + 1;
    };
    const inicia = () => { clearInterval(timer); if (!pausado && imgs.length > 1) timer = setInterval(() => vai(atual + 1), 5000); };
    bPausa.addEventListener("click", () => {
      pausado = !pausado;
      $("use", bPausa).setAttribute("href", pausado ? "#i-play" : "#i-pausa");
      bPausa.setAttribute("aria-label", pausado ? "Retomar troca de fotos" : "Pausar troca de fotos");
      inicia();
    });
    $("[data-slide=ant]").addEventListener("click", () => { vai(atual - 1); inicia(); });
    $("[data-slide=prox]").addEventListener("click", () => { vai(atual + 1); inicia(); });
    if (imgs.length < 2) $(".slides-ctrl").hidden = true;
    inicia();
  }

  /* ---------- botões que seguem o cursor ---------- */
  if (mouse && !calmo) $$("[data-magnet]").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      b.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  /* ---------- serviço que abre ---------- */
  $$(".srv").forEach(s => {
    const b = $(".srv-cab", s), corpo = $(".srv-corpo", s);
    corpo.inert = true;
    b.addEventListener("click", () => {
      const abre = !s.classList.contains("aberto");
      s.classList.toggle("aberto", abre); b.setAttribute("aria-expanded", abre); corpo.inert = !abre;
    });
  });

  /* ---------- portfólio: filtros com reorganização ---------- */
  const lista = $("[data-proj-lista]");
  if (lista) {
    const projs = $$(".proj", lista), botoes = $$(".filtros button");
    const aplica = f => projs.forEach(p => { p.hidden = f !== "todos" && p.dataset.cat !== f; });
    botoes.forEach(b => b.addEventListener("click", () => {
      if (b.getAttribute("aria-pressed") === "true") return;
      botoes.forEach(x => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.filtro;
      if (calmo || !document.startViewTransition) return aplica(f);
      projs.forEach((p, i) => { p.style.viewTransitionName = "proj-" + i; });
      document.startViewTransition(() => aplica(f)).finished.finally(() => projs.forEach(p => { p.style.viewTransitionName = ""; }));
    }));
  }

  /* ---------- galeria em tela cheia ---------- */
  const lb = $(".lightbox");
  if (lb) {
    const itens = $$(".galeria .amplia"), lbImg = $("img", lb);
    let i = 0, origem = null;
    const mostra = n => { i = (n + itens.length) % itens.length; const img = $("img", itens[i]); lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; };
    itens.forEach((b, n) => b.addEventListener("click", () => { origem = b; mostra(n); lb.showModal(); }));
    $(".lb-fechar", lb).addEventListener("click", () => lb.close());
    $(".lb-ant", lb).addEventListener("click", () => mostra(i - 1));
    $(".lb-prox", lb).addEventListener("click", () => mostra(i + 1));
    lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", () => origem && origem.focus());
    lb.addEventListener("keydown", e => { if (e.key === "ArrowRight") mostra(i + 1); if (e.key === "ArrowLeft") mostra(i - 1); });
    let x0 = null;
    lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) mostra(i + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- formulário em etapas → WhatsApp ---------- */
  const form = $("#form");
  if (form) {
    const passos = $$("[data-passo]", form), botoesPasso = $$("[data-ir]", form), barraF = $(".form-barra i", form);
    const bVoltar = $("[data-voltar]", form), bAvancar = $("[data-avancar]", form), bEnviar = $("[data-enviar]", form);
    let atual = 0;
    const erro = (nome, mostra) => { const e = $(`[data-erro="${nome}"]`, form); if (!e) return; e.classList.toggle("mostra", mostra); const c = e.closest(".campo"); if (c) c.classList.toggle("invalido", mostra); };
    const valida = n => {
      const d = new FormData(form); let ok = true, primeiro = null;
      const falha = (nome, cond) => { erro(nome, cond); if (cond) { ok = false; primeiro = primeiro || form.querySelector(`[name="${nome}"]`); } };
      if (n === 0) falha("assunto", !d.get("assunto"));
      if (n === 1) falha("descricao", (d.get("descricao") || "").trim().length < 5);
      if (n === 2) {
        falha("nome", !(d.get("nome") || "").trim());
        falha("telefone", (d.get("telefone") || "").replace(/\D/g, "").length < 10);
        const em = (d.get("email") || "").trim();
        falha("email", !!em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em));
      }
      if (primeiro) primeiro.focus();
      return ok;
    };
    const mostra = (n, volta = false) => {
      passos.forEach((p, i) => { p.hidden = i !== n; p.classList.remove("entra", "volta"); });
      if (!calmo) { void passos[n].offsetWidth; passos[n].classList.add(volta ? "volta" : "entra"); }
      botoesPasso.forEach((b, i) => { b.toggleAttribute("aria-current", i === n); if (i === n) b.setAttribute("aria-current", "step"); b.parentElement.classList.toggle("feito", i < n); });
      barraF.style.setProperty("--p", (n + 1) / passos.length);
      bVoltar.hidden = n === 0; bAvancar.hidden = n === passos.length - 1; bEnviar.hidden = n !== passos.length - 1;
      atual = n;
    };
    bAvancar.addEventListener("click", () => { if (valida(atual)) mostra(atual + 1); });
    bVoltar.addEventListener("click", () => mostra(atual - 1, true));
    botoesPasso.forEach(b => b.addEventListener("click", () => {
      const alvo = +b.dataset.ir;
      if (alvo <= atual) return mostra(alvo, alvo < atual);
      for (let i = atual; i < alvo; i++) if (!valida(i)) return mostra(i);  // pular etapa volta ao que falta
      mostra(alvo);
    }));
    form.addEventListener("input", e => { if (e.target.name) erro(e.target.name, false); });
    const tel = $("#f-tel");
    tel.addEventListener("input", () => {
      const d = tel.value.replace(/\D/g, "").slice(0, 11);
      tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
    });
    form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && atual < passos.length - 1) { e.preventDefault(); bAvancar.click(); } });
    form.addEventListener("submit", e => {
      e.preventDefault();
      for (let i = 0; i < passos.length; i++) if (!valida(i)) return mostra(i);
      const d = new FormData(form), nome = d.get("nome").trim();
      const linhas = [
        `${saudacao()} Meu nome é ${nome}.`, "",
        `*Assunto:* ${d.get("assunto")}`,
        `*O que preciso:* ${d.get("descricao").trim()}`,
        d.get("prazo") ? `*Prazo:* ${d.get("prazo")}` : null,
        (d.get("cidade") || "").trim() ? `*Cidade/bairro:* ${d.get("cidade").trim()}` : null,
        `*WhatsApp:* ${d.get("telefone")}`,
        (d.get("email") || "").trim() ? `*E-mail:* ${d.get("email").trim()}` : null,
        "", `(enviado pelo site${SITE.nome ? " " + SITE.nome : ""})`
      ].filter(x => x !== null);
      const url = wa(linhas.join("\n"));
      window.open(url, "_blank", "noopener");
      $("[data-primeiro-nome]", form).textContent = nome.split(/\s+/)[0];
      const link = $("[data-wa-form]", form); link.href = url; link.target = "_blank"; link.rel = "noopener";
      passos.forEach(p => { p.hidden = true; });
      $(".passos", form).hidden = true; $(".form-barra", form).hidden = true; $(".form-nav", form).hidden = true;
      $(".form-ok", form).hidden = false;
    });
    mostra(0);
    passos[0].classList.remove("entra");
  }
})();
