# Template Site Pro — prévias de clientes

Base genérica e **multipáginas** para montar **prévias** de sites do plano **Site Pro** ([PLANOS.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/PLANOS.md)). HTML, CSS e JS puros, sem build. Efeitos do catálogo [ANIMACOES-PLANO-PRO.md](https://github.com/EVELYN-MENEGATTE/GabitsDesign-Site/blob/main/ANIMACOES-PLANO-PRO.md).

## Páginas

```
index.html                         início
sobre/                             história, valores, equipe
servicos/                          lista de serviços (cada um abre o escopo) + dúvidas
servicos/servico-um/               página-modelo de um serviço (duplicar para cada serviço)
projetos/                          portfólio com filtros por categoria
projetos/projeto-um/               página-modelo de estudo de caso (duplicar para cada projeto)
conteudos/                         lista de artigos
conteudos/artigo-exemplo/          página-modelo de artigo
contato/                           formulário em 3 etapas que monta a mensagem do WhatsApp
404.html                           página de erro personalizada
assets/config.js                   nome, WhatsApp e horários (usados em todas as páginas)
assets/style.css  assets/script.js estilo e comportamento de todas as páginas
```

## Como criar uma prévia

1. Copiar a pasta: `cp -r template-pro clientes/nome-do-cliente`
2. **Dados gerais:** `assets/config.js` (nome, WhatsApp, horários do "Aberto agora").
3. **Nome da empresa em todas as páginas** (topo e rodapé se repetem em cada página), de dentro da pasta do cliente:
   `grep -rl "Nome da Empresa" --include=*.html . | xargs sed -i 's/Nome da Empresa/Empresa X/g'`
   Fazer o mesmo para os nomes dos serviços ("Serviço um"…), que aparecem no menu, no rodapé e no formulário.
4. **Textos:** procurar `TROCAR` em cada página. Cada página tem o próprio `<title>` e descrição.
5. **Fotos:** substituir os arquivos em `img/` **mantendo os nomes**.
6. **Cores, fontes e cantos:** só o bloco `:root` no topo do `assets/style.css` (e o `<link>` do Google Fonts no `<head>` de cada página: mesmo comando `sed`).
7. **Serviços e projetos a mais:** duplicar `servicos/servico-um` ou `projetos/projeto-um`, renomear a pasta e apontar os links para ela.
8. Ver no computador: `python3 -m http.server` dentro da pasta e abrir `http://localhost:8000`.

O `assets/script.js` **não precisa ser editado**.

## Fotos

| Arquivo | Tamanho | Onde |
|---|---|---|
| `hero-1…3.jpg` | 1920×1200 | Abertura (trocam sozinhas; 1 a 5 fotos) |
| `servico-1…4.jpg` | 1400×1000 | Cartões e páginas de serviço |
| `processo-1…4.jpg` | 1200×1400 | Uma por etapa do "Como trabalhamos" |
| `projeto-1…6.jpg` | 1400×1000 | Capas dos projetos |
| `galeria-1…6.jpg` | 1400×1000 ou 1000×1300 | Galeria do estudo de caso |
| `sobre.jpg` | 1200×1400 | Sobre |
| `equipe-1…3.jpg` | 800×1000 | Equipe |
| `artigo-1…3.jpg` | 1600×900 | Conteúdos |
| `og.jpg` | 1200×630 | Compartilhamento |

## Efeitos que já vêm prontos

- **Efeito principal:** "Como trabalhamos": a foto fica parada e troca a cada etapa, enquanto a barra de cada etapa enche.
- Abertura com fotos que trocam sozinhas (com pausa, setas e contador) e zoom lento.
- Títulos que sobem palavra por palavra; frase do manifesto que acende conforme a rolagem.
- Barra de progresso de leitura; topo transparente sobre a foto e que sai de cena no rodapé; link ativo sublinhado.
- Menu com submenu de serviços; no celular, menu em cortina com os links entrando em sequência.
- Botões com preenchimento e que seguem o cursor (só com mouse); logo que se redesenha no hover.
- Serviços que abrem com o escopo; FAQ com abertura animada; etapas do serviço com linha que enche.
- Portfólio com filtros que reorganizam os cartões; galeria do projeto que se revela e abre em tela cheia.
- Formulário em 3 etapas: indicador vivo, barra de progresso, validação antes de avançar, máscara de telefone, mensagem organizada no WhatsApp e tela de agradecimento com o primeiro nome.
- Horário "Aberto agora" calculado pela hora de Brasília; WhatsApp flutuante que aparece depois da abertura.
- Página 404 com os números entrando em sequência.
- Movimento reduzido respeitado; hover desligado em telas de toque.

## O que NÃO entra no Pro (avaliado separadamente)

Área de login, painel administrativo, pagamentos, integrações com ERP ou CRM, automações externas, banco de dados, agendamento com calendário real, vídeo e 3D pesado. Não prometer na prévia.

## Antes de mostrar ao cliente

- Nenhum `TROCAR`, "Nome da Empresa", "Serviço um", "00000" ou foto cinza sobrando: `grep -rn "TROCAR\|Nome da Empresa\|0000" --include=*.html .`
- Nada inventado: números, prêmios e depoimentos só se o cliente forneceu. O que faltar fica `[CONFIRMAR COM CLIENTE]`.
- Páginas que o cliente não vai usar (ex.: Conteúdos) saem do menu e do rodapé de **todas** as páginas.
- Trocar a cor de destaque e as fontes, para a prévia não ficar com a cara do template.
- As páginas vêm com `noindex` e links com `index.html` no fim (funcionam abrindo o arquivo direto). Ao publicar de verdade: tirar o `noindex`, preencher `canonical`, os dados estruturados do início e criar o `sitemap.xml`.
