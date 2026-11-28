# Sites demos — GabitsDesign

Templates e prévias de sites de clientes da GabitsDesign. **Nada daqui vai para o ar** no gabitsdesign.com.br: o site oficial fica no repositório GabitsDesign-Site.

## Estrutura

```
template-basic/  template genérico do plano Site Basic (ver template-basic/LEIA-ME.md)
template-plus/   template genérico do plano Site Plus (ver template-plus/LEIA-ME.md)
template-pro/    template genérico do plano Site Pro, multipáginas (ver template-pro/LEIA-ME.md)
clientes/        uma pasta por cliente, copiada do template
```

## Nova prévia

Copiar o template do plano contratado:

```bash
cp -r template-basic clientes/nome-do-cliente
```

```bash
cp -r template-plus clientes/nome-do-cliente
```

```bash
cp -r template-pro clientes/nome-do-cliente
```

Depois trocar textos (comentários `TROCAR`), fotos em `img/` (mesmos nomes), o bloco `:root` do `style.css` e os dados da tag `<body>`. Para ver no computador, abrir o `index.html` no navegador ou rodar `python3 -m http.server` dentro da pasta.

O que cabe em cada plano está no [PLANOS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/PLANOS.md) do site.

## Criar uma demo com o Claude

Peça "quero uma demo Plus para o cliente X" (ou Basic, ou Pro). A skill `demo-cliente` (`.claude/skills/demo-cliente/`) faz as perguntas em blocos (identidade, contato, conteúdo, fotos, avaliações), mostra um resumo para aprovação, aplica no template, confere no celular e no computador e salva em `clientes/<slug>/`.

Para usar a skill em qualquer conversa ou pasta, instale o arquivo `instalar/demo-cliente.zip` na sua conta do Claude (claude.ai → Configurações → Capacidades → Skills → enviar skill). Ela acha ou baixa este repositório sozinha.
