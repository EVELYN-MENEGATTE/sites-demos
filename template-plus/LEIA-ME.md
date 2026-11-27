# Template Site Plus — prévias de clientes

Base genérica para montar **prévias** de sites do plano **Site Plus** ([PLANOS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/PLANOS.md)) em poucos minutos: copiar a pasta, trocar textos, fotos, cores e o WhatsApp. HTML, CSS e JS puros, sem build.

## Como criar uma prévia

1. Copiar a pasta: `cp -r template-plus clientes/nome-do-cliente`
2. **Textos:** no `index.html`, procurar por `TROCAR` (cada bloco editável tem esse comentário).
3. **WhatsApp e nome:** na tag `<body>`: `data-whatsapp="5541999998888"` e `data-nome="Nome do Negócio"`.
4. **Fotos:** substituir os arquivos em `img/` **mantendo os mesmos nomes** (ou trocar o `src`). Cada foto de exemplo mostra o nome e o tamanho ideal.
5. **Cores, fontes e formas:** só o bloco `:root` no topo do `style.css` (e o `<link>` do Google Fonts no `<head>`).
6. **Horários:** linhas `<tr data-dia data-abre data-fecha>` na seção Contato. O status "Aberto agora" e o destaque "hoje" saem daí.
7. Conferir no celular e no computador.

O `script.js` **não precisa ser editado**.

## Fotos

| Arquivo | Tamanho | Onde |
|---|---|---|
| `hero.jpg` | 1200×1500 (vertical) | Abertura |
| `sobre.jpg` | 1400×1000 | Sobre |
| `servico-1…6.jpg` | 800×800 (quadrada) | Cards de serviço |
| `galeria-1…6.jpg` | 1400×1000 ou 1000×1300 (`<li class="alta">`) | Galeria |
| `equipe-1…3.jpg` | 800×1000 | Equipe |
| `og.jpg` | 1200×630 | Compartilhamento (WhatsApp, redes) |

## As 9 seções (o Plus permite até 10)

1. Abertura (status ao vivo, título em 2 linhas, foto em arco)
2. Serviços: abas com filtro + cards expansíveis "Detalhes" + botão "Pedir"
3. Sobre (foto revelada ao rolar + fatos)
4. Diferenciais (seção escura)
5. Galeria: carrossel + ampliação em tela cheia
6. Equipe
7. Depoimentos (**só reais**; sem eles, apagar a seção)
8. Dúvidas frequentes
9. Contato: formulário que monta a mensagem no WhatsApp + horários + endereço

Seções podem ser apagadas, duplicadas ou reordenadas: cada uma é um `<section>` independente. Se apagar uma, apagar também o link no menu (`<nav>`).

## O que já vem pronto (catálogo [ANIMACOES-PLUS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/ANIMACOES-PLUS.md))

Entrada do hero linha a linha com foto revelada · listas que entram em sequência · foto revelada por recorte · destaque do dia de hoje · abas com pílula que desliza · cards que se reorganizam ao filtrar (View Transitions) · card expansível · botão que afunda ao toque · ícone do WhatsApp que gira · confirmação "Abrindo…" · sublinhado do menu que acompanha a seção · topo que some ao descer no celular · botão flutuante que sai de cena no Contato · hover só com mouse · status "Aberto agora" com pulso que para · saudação pelo horário nas mensagens · movimento reduzido respeitado.

## Antes de mostrar ao cliente

- Nenhum `TROCAR`, "Nome do Negócio", "R$ 000" ou foto cinza sobrando (`grep -n "TROCAR\|Nome do Negócio\|R\$ 000" index.html`).
- Nada inventado: números, prêmios e depoimentos só se o cliente forneceu. O que faltar fica como `[CONFIRMAR COM CLIENTE]`.
- Nada fora do Plus: sem páginas internas, agendamento com calendário real, login, pagamento, mapa incorporado ou vídeo (avaliados separadamente).
- Trocar a cor de ação e as fontes, para a prévia não ficar com a cara do template.
- A prévia vem com `noindex`. Ao virar site publicado, tirar essa linha e preencher `canonical` e `og:url`.
