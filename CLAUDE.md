# sites-demos — instruções para o Claude

- Responda em português do Brasil.
- Este repositório guarda só templates e prévias de clientes. **Não publicar** nada daqui (sem GitHub Pages, Cloudflare ou deploy) e não copiar prévias para o repositório GabitsDesign-Site, que vai para o ar.
- Para criar uma demo de cliente (entrevista + aplicar no template), use a skill `demo-cliente` (`.claude/skills/demo-cliente/`).
- Prévia nova de site Basic: copiar `template-basic/` para `clientes/<cliente>/` e seguir o mesmo esquema (até 5 seções, animações discretas, sem formulário nem galeria).
- Prévia nova de site Plus: copiar `template-plus/` para `clientes/<cliente>/` e trocar só textos (`TROCAR`), fotos em `img/`, o `:root` do `style.css` e os dados da tag `<body>`. Não editar o `script.js`.
- Prévia nova de site Pro: copiar `template-pro/` para `clientes/<cliente>/`, trocar os dados em `assets/config.js`, os textos `TROCAR` de cada página, as fotos em `img/` e o `:root` do `assets/style.css`. Não editar o `assets/script.js`. Seguir o `template-pro/LEIA-ME.md`.
- O escopo precisa caber no plano: seguir o PLANOS.md e o ANIMACOES-PLUS.md (coluna "Cabe no Basic?" para o Basic) e o ANIMACOES-PLANO-PRO.md (Pro) do repositório GabitsDesign-Site. Pedido fora do plano: avisar antes e dizer em qual plano se encaixa.
- Nunca inventar números, prêmios ou depoimentos; o que faltar fica `[CONFIRMAR COM CLIENTE]`.
