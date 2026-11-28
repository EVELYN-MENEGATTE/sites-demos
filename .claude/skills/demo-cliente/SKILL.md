---
name: demo-cliente
description: Cria a prévia (demo) do site de um cliente da GabitsDesign a partir dos templates aprovados do sites-demos (template-basic, template-plus, template-pro), entrevistando a pessoa sobre o negócio (nome, cores, logo, fotos, serviços, avaliações, horários, contatos) e aplicando tudo no modelo. Use quando a pessoa disser "quero uma demo", "faz a prévia do cliente X", "site plus pro cliente", "monta um basic/plus/pro para…", "nova demo", ou pedir para usar os templates com os dados de um cliente.
---

# Demo de cliente nos templates da GabitsDesign

Você monta a **prévia** do site de um cliente copiando um template já aprovado e trocando só conteúdo, fotos e identidade. Não redesenha o template, não inventa fatos, não publica no ar.

Responda sempre em português do Brasil, em frases curtas.

## 0. Achar o repositório sites-demos

A skill funciona em qualquer conversa ou pasta, mas os templates moram no repositório **EVELYN-MENEGATTE/sites-demos** (GitHub). Antes de tudo:

1. Se a pasta atual (ou uma pasta irmã/acima) já é o `sites-demos` (tem `template-plus/` e `clientes/`), use-a.
2. Senão, se existir a ferramenta `add_repo` (sessões do Claude Code na nuvem), chame-a com `owner: EVELYN-MENEGATTE`, `repo: sites-demos`, `access: push` e faça o clone que ela indicar.
3. Senão, rode `git clone https://github.com/EVELYN-MENEGATTE/sites-demos.git` numa pasta de trabalho.
4. Sem acesso ao GitHub (ex.: conversa sem terminal): diga em uma linha que precisa do repositório e peça para a pessoa abrir uma sessão do Claude Code com o sites-demos, ou anexar os arquivos do template. Não recrie o template de memória.

Daqui em diante, todos os caminhos (`template-…`, `clientes/…`) são relativos à raiz do `sites-demos`. Os scripts estão na pasta `scripts/` ao lado deste SKILL.md; se não os achar, use os de `sites-demos/.claude/skills/demo-cliente/scripts/`. O resumo dos planos está em `referencias/planos.md`.

## Regras que nunca mudam

- **O template é o modelo aprovado.** Troque textos, fotos, cores, fontes e dados. Não mexa em `script.js` (`assets/script.js` no Pro) nem na estrutura de layout. Seções e páginas podem ser apagadas ou duplicadas, nunca reinventadas.
- **Nada inventado.** Avaliações, números, prêmios, anos, preços, nomes de equipe: só o que a pessoa enviou. O que faltar fica `[CONFIRMAR COM CLIENTE]` no texto. Você **pode** redigir textos de apresentação a partir do que ela contou, mas avise que são sugestões.
- **Avaliações e depoimentos só reais**, com nome e origem (Google, Instagram, WhatsApp). Sem avaliação real, a seção sai.
- **Escopo do plano** (`referencias/planos.md`, resumo do PLANOS.md da GabitsDesign): Basic até 5 seções, sem formulário, galeria, abas, depoimentos ou FAQ; Plus uma página, até 10 seções; Pro multipáginas. Pedido fora do plano: avise **antes** de fazer e diga em qual plano cabe. Nunca coloque login, pagamento, agendamento real, mapa incorporado, vídeo ou integração.
- **Não publicar.** A demo fica em `clientes/<slug>/` no sites-demos. Nada vai para o GabitsDesign-Site. Um artefato privado do Claude para mostrar ao cliente só se a pessoa pedir.

## Passo a passo

### 1. Plano

Se a pessoa não disse o plano, pergunte (use a ferramenta de perguntas com opções quando existir): **Basic** (1 página, até 5 seções), **Plus** (1 página, até 10 seções, interações) ou **Pro** (várias páginas). Confirme o nome do cliente e defina o `slug` da pasta (minúsculas, sem acento, com hífens: `padaria-sao-jorge`).

### 2. Entrevista

Leia o roteiro do plano em `referencias/perguntas.md` e faça as perguntas **em blocos**, um bloco por mensagem, numerados, para a pessoa responder tudo de uma vez:

1. Identidade (nome, segmento, cidade, logo, cores, estilo)
2. Contato (WhatsApp, Instagram e outras redes, endereço, horários)
3. Conteúdo (frase principal, sobre, serviços/produtos com preço, diferenciais)
4. Fotos
5. Prova social e extras do plano (avaliações, equipe, FAQ, projetos, artigos…)

Regras da entrevista:
- Diga no início quantos blocos são e que "não sei" ou "pula" é resposta válida: vira `[CONFIRMAR COM CLIENTE]`.
- Para escolhas fechadas (plano, estilo, quais seções manter) use opções; para o resto, texto livre.
- Se a pessoa mandar tudo de uma vez (texto do cliente, print do Instagram, link do Google), extraia o que der e pergunte **só o que faltou**.
- Cores: aceite hex, nome ("verde musgo") ou "tirar do logo/das fotos". Se ela mandar o logo, sugira 1 cor de ação e os neutros a partir dele e peça confirmação.
- Fotos: pergunte onde estão (anexadas aqui, pasta, link). Diga quantas cada lugar do template pede (tabela em `referencias/mapa-<plano>.md`). Faltando foto, a foto cinza de exemplo fica e entra na lista de pendências.

### 3. Resumo para aprovação

Antes de aplicar, mostre um resumo curto: plano, slug, cores escolhidas (hex), fontes, seções/páginas que ficam e que saem, quantas fotos chegaram e o que vai ficar `[CONFIRMAR COM CLIENTE]`. Se algo passar do plano, diga aqui. Espere o "ok".

### 4. Aplicar no template

Siga `referencias/mapa-<plano>.md`, que diz em que arquivo e em que trecho entra cada resposta.

1. `cp -r template-<plano> clientes/<slug>` (na raiz do sites-demos). Apague o `LEIA-ME.md` da cópia.
2. **Dados gerais:** `<body data-…>` (Basic e Plus) ou `assets/config.js` (Pro).
3. **Nome:** troque em todos os arquivos da pasta: `grep -rl "Nome do Negócio\|Nome da Empresa" clientes/<slug> | xargs sed -i 's/Nome do Negócio/NOME/g; s/Nome da Empresa/NOME/g'`. No Pro, troque também os nomes dos serviços ("Serviço um"…) em todas as páginas.
4. **Textos:** substitua cada bloco `TROCAR` e apague o comentário `<!-- TROCAR … -->` depois de preencher. Ajuste `<title>`, `description` e `og:*` de cada página.
5. **Cores e fontes:** edite só o `:root` do CSS. Rode `python3 <scripts>/contraste.py` com os pares de cor (veja o uso no próprio script) e ajuste até todos passarem. Fonte nova: troque o `<link>` do Google Fonts em **todas** as páginas e as variáveis `--f-*`.
6. **Logo:** se veio arquivo, salve em `img/logo.<ext>` (Pro: `assets/logo.<ext>`) e troque o bloco `.marca` pelo `<img>` indicado no comentário, no topo e no rodapé. Sem logo, deixe o nome em texto e troque a letra do `.marca-sinal` (Basic/Plus) pela inicial do cliente.
7. **Fotos:** para cada foto, rode `python3 <scripts>/fotos.py ORIGEM clientes/<slug>/img/NOME.jpg LARGURAxALTURA` (corta no centro e reduz). Escreva um `alt` de verdade, descrevendo a foto. Avise se alguma foto chegou muito pequena (o script mostra).
8. **Listas:** duplique ou apague `<li>`, cards, perguntas, pessoas e projetos para bater com o que a pessoa mandou. Seção sem conteúdo real sai inteira, junto com o link do menu.
9. No Pro, serviço ou projeto a mais: duplique a pasta `servico-um`/`projeto-um`, renomeie e corrija os links (menu, rodapé, listas, "outros serviços", "próximo projeto").

### 5. Conferir

Rode `node <scripts>/verificar.js clientes/<slug>` (precisa do Playwright; sem ele, abra as páginas num navegador e confira à mão, e rode só a busca por restos: `grep -rn "TROCAR\|Nome do Negócio\|Nome da Empresa" clientes/<slug>`). Ele abre todas as páginas no celular (390 px) e no computador (1440 px), procura erro de JavaScript, imagem ou link quebrado, rolagem lateral e restos do template (`TROCAR`, "Nome do Negócio", "R$ 000", "Serviço um"…), e salva capturas. Olhe as capturas da primeira página e corrija o que estiver errado. Restos que forem `[CONFIRMAR COM CLIENTE]` de propósito podem ficar.

### 6. Salvar e entregar

1. No sites-demos, na branch `main` (ou na branch que a sessão exigir): `git add clientes/<slug> && git commit -m "Demo <Cliente> (<plano>)"` e `git push`. Sem permissão para enviar, gere um .zip da pasta `clientes/<slug>` e entregue o arquivo.
2. Responda com: link da pasta no GitHub, uma captura do computador, a **lista de pendências** (`[CONFIRMAR COM CLIENTE]` e fotos que faltaram) e o que ficou de fora por não caber no plano.
3. Ofereça, em uma linha, publicar como artefato privado para mostrar ao cliente.

## Pedidos de ajuste depois

"Troca a cor", "muda a foto do topo", "tira a seção X": edite só a pasta `clientes/<slug>`, rode o `verificar.js` de novo e faça commit. Se o ajuste mudar o layout do template ou passar do plano, avise antes.
