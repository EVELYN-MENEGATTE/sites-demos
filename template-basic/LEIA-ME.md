# Template Site Basic — prévias de clientes

Base genérica para montar **prévias** de sites do plano **Site Basic** ([PLANOS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/PLANOS.md)) em poucos minutos: copiar a pasta, trocar textos, fotos, cores e o WhatsApp. HTML, CSS e JS puros, sem build.

## Como criar uma prévia

1. Copiar a pasta: `cp -r template-basic clientes/nome-do-cliente`
2. **Textos:** no `index.html`, procurar por `TROCAR`.
3. **WhatsApp:** na tag `<body>`: `data-whatsapp="5541999998888"`. As mensagens prontas de cada botão ficam no `data-wa`.
4. **Fotos:** substituir os arquivos em `img/` **mantendo os mesmos nomes**.
5. **Cores, fontes e cantos:** só o bloco `:root` no topo do `style.css` (e o `<link>` do Google Fonts no `<head>`).
6. **Horários:** linhas `<tr data-dia data-abre data-fecha>` na seção Contato. O "Aberto agora" e o destaque do dia saem daí.

O `script.js` **não precisa ser editado**.

## Fotos

| Arquivo | Tamanho | Onde |
|---|---|---|
| `hero.jpg` | 1800×1000 (horizontal) | Abertura |
| `sobre.jpg` | 1000×1250 (vertical) | Sobre |
| `og.jpg` | 1200×630 | Compartilhamento (WhatsApp, redes) |

## As 5 seções (o limite do Basic)

1. Abertura (título, texto, botões e foto larga)
2. Serviços (lista com preço + botão de orçamento no WhatsApp)
3. Sobre
4. Diferenciais
5. Contato (botão de WhatsApp, horários, endereço com link para o mapa, redes)

Topo com logo e menu, rodapé e botão flutuante de WhatsApp não contam como seção.

## Animações (discretas, como pede o Basic)

Só o que o [ANIMACOES-PLUS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/ANIMACOES-PLUS.md) marca como "Cabe no Basic": abertura que aparece suave, elementos que aparecem ao rolar (sem sequência), botão que afunda ao toque, ícone do WhatsApp que gira no hover, seta que anda, logo que gira de leve, hover só com mouse, status "Aberto agora" só em texto. Movimento reduzido respeitado.

## O que NÃO entra no Basic

Formulário, galeria ou carrossel, abas, cards expansíveis, depoimentos, perguntas frequentes, mais de 5 seções, páginas internas, agendamento. Se o cliente pedir algo disso, avisar antes: é **Site Plus** (ver `template-plus/`) ou Pro.

## Antes de mostrar ao cliente

- Nenhum `TROCAR`, "Nome do Negócio", "R$ 000" ou foto cinza sobrando (`grep -n "TROCAR\|Nome do Negócio\|R\$ 000" index.html`).
- Nada inventado: números, prêmios e depoimentos só se o cliente forneceu. O que faltar fica `[CONFIRMAR COM CLIENTE]`.
- Trocar a cor de ação e as fontes, para a prévia não ficar com a cara do template.
- A prévia vem com `noindex`. Ao virar site publicado, tirar essa linha.
