#!/usr/bin/env node
/* Confere uma demo: abre todas as páginas no celular e no computador.
   Uso: node verificar.js clientes/<slug> [pasta-das-capturas]
   Mostra erros de JS, recursos quebrados (404), rolagem lateral e restos do template. */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");

const dir = path.resolve(process.argv[2] || ".");
const out = path.resolve(process.argv[3] || path.join(require("os").tmpdir(), "verificar-" + path.basename(dir)));
fs.mkdirSync(out, { recursive: true });
const paginas = [];
(function anda(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) anda(p); else if (f.endsWith(".html")) paginas.push(path.relative(dir, p)); } })(dir);
paginas.sort((a, b) => (a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)));

const RESTOS = ["TROCAR", "Nome do Negócio", "Nome da Empresa", "R$ 000", "Serviço um", "Serviço dois", "Categoria A", "5500000000000", "Rua Exemplo", "dominio-do-cliente", "00.000.000/0001-00", "Nome Sobrenome", "Uma frase", "Legenda curta"];

(async () => {
  const porta = 8800 + Math.floor(Math.random() * 100);
  const srv = spawn("python3", ["-m", "http.server", String(porta)], { cwd: dir, stdio: "ignore" });
  await new Promise(r => setTimeout(r, 900));
  const problemas = [];
  const b = await chromium.launch();
  try {
    for (const [nome, w, h] of [["celular", 390, 844], ["computador", 1440, 900]]) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      p.on("pageerror", e => problemas.push(`[${nome}] erro de JS em ${p.url()}: ${e.message}`));
      p.on("response", r => { if (r.status() >= 400 && !r.url().includes("favicon")) problemas.push(`[${nome}] ${r.status()} ${r.url()}`); });
      for (const pg of paginas) {
        await p.goto(`http://localhost:${porta}/${pg}`, { waitUntil: "networkidle" });
        await p.waitForTimeout(700);
        const H = await p.evaluate(() => document.body.scrollHeight);
        for (let y = 0; y < H; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(50); }
        await p.waitForTimeout(600);
        const lat = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (lat > 0) problemas.push(`[${nome}] rolagem lateral de ${lat}px em ${pg}`);
        await p.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, 0); });
        await p.waitForTimeout(300);
        await p.screenshot({ path: path.join(out, `${nome}-${pg.replace(/[\/]/g, "_").replace(".html", "")}.png`), fullPage: nome === "computador" });
      }
      await p.close();
    }
  } finally { await b.close(); srv.kill(); }

  const restos = [];
  for (const pg of paginas) {
    const linhas = fs.readFileSync(path.join(dir, pg), "utf8").split("\n");
    linhas.forEach((l, i) => RESTOS.forEach(t => { if (l.includes(t)) restos.push(`${pg}:${i + 1}  "${t}"  ${l.trim().slice(0, 90)}`); }));
  }
  const cfg = path.join(dir, "assets", "config.js");
  if (fs.existsSync(cfg) && /5500000000000|Nome da Empresa/.test(fs.readFileSync(cfg, "utf8"))) restos.push("assets/config.js ainda com o nome ou WhatsApp de exemplo");
  const cinzas = fs.existsSync(path.join(dir, "img")) ? fs.readdirSync(path.join(dir, "img")).filter(f => f.endsWith(".jpg") && fs.statSync(path.join(dir, "img", f)).size < 40000) : [];

  console.log(`Páginas: ${paginas.length}  ·  capturas em ${out}`);
  console.log(problemas.length ? `\nPROBLEMAS (${problemas.length}):\n- ` + problemas.join("\n- ") : "\nSem erros de JS, 404 ou rolagem lateral.");
  console.log(restos.length ? `\nRESTOS DO TEMPLATE (${restos.length}):\n- ` + restos.join("\n- ") : "\nSem restos do template.");
  if (cinzas.length) console.log(`\nPossíveis fotos de exemplo (cinzas) ainda na pasta img/: ${cinzas.join(", ")}`);
  process.exit(problemas.length ? 1 : 0);
})();
