# Mapa do template Pro (`template-pro/`)

Multipáginas. Arquivos: as páginas `.html`, `assets/config.js`, `assets/style.css` (só o `:root`), `img/`. Não editar `assets/script.js`. O topo e o rodapé se repetem em **todas** as páginas: troque com `sed` em todos os arquivos.

## Dados gerais (`assets/config.js`)

`nome`, `whatsapp` (55 + DDD + número) e `horarios` (0 = domingo … 6 = sábado, `[abre, fecha]`, `null` = fechado). O "Aberto agora" de todas as páginas sai daqui.

## Em todas as páginas (`sed` em todos os `.html`)

| Resposta | Trecho |
|---|---|
| Nome | "Nome da Empresa" |
| Serviços | "Serviço um", "Serviço dois"… (menu, submenu, rodapé, formulário, "outros serviços") e as pastas `servicos/servico-um`… |
| Contatos do rodapé | "contato@dominio-do-cliente.com.br", "Rua Exemplo, 123 — Bairro, Cidade — UF", links de Instagram/LinkedIn, "CNPJ 00.000.000/0001-00" |
| Frase do rodapé | `.rodape-marca p` |
| Fontes | `<link>` do Google Fonts no `<head>` |
| Domínio | `canonical` (`dominio-do-cliente.com.br`) |

## Página a página

| Página | O que trocar |
|---|---|
| `index.html` | `<title>`/description; JSON-LD (nome, telefone, endereço); fotos `hero-1…3` e `alt`; `h1.hero-tit`; `.lead`; manifesto (`[data-acende]`, 20 a 40 palavras); cartões de serviço (`.srv-grade`); 4 etapas do processo (`.proc-etapas` + `processo-1…4`); 3 projetos em destaque; depoimentos (`.depo-grade`, só reais, ou apagar a seção); 3 artigos |
| `sobre/` | cabeçalho (`h1`, `.lead`); história (`.texto-longo`, `dl.fatos` só fatos reais); valores (`ul.valores`); equipe (`ul.equipe`) |
| `servicos/` | cabeçalho; `ul.srv-lista` (um `<li class="srv">` por serviço: resumo, texto, `ul.escopo`, link da página); FAQ geral |
| `servicos/servico-um/` | modelo de página de serviço: `<title>`; migalhas; `h1`; capa; "Para quem é"; `ul.inclui`; 4 etapas (`ol.etapas-h`); FAQ do serviço; "Outros serviços"; frase da faixa de chamada. **Duplicar a pasta** para cada serviço com página. |
| `projetos/` | categorias (`.filtros`, `data-filtro`); um `<li class="proj" data-cat>` por projeto (capa, nome, categoria, ano, link) |
| `projetos/projeto-um/` | modelo de estudo de caso: capa, `h1`, `.lead`, `dl.ficha`, desafio/solução/resultado, galeria (`ul.galeria`, `li.alta` = vertical), depoimento do cliente (ou apagar), "Próximo projeto". **Duplicar a pasta** por projeto. |
| `conteudos/` e `conteudos/artigo-exemplo/` | artigos. **Sem artigos reais: apagar as duas pastas** e o link "Conteúdos" do menu, do rodapé e da seção da home. |
| `contato/` | `.escolhas` (opções = serviços + "Outro assunto"); opções de prazo; textos de horário, endereço, mapa e e-mail no `aside` |
| `404.html` | só o nome (via `sed`) |

## Cores e formas (`assets/style.css` → `:root`)

`--fundo`, `--alt`, `--cartao`, `--tinta` (texto e botões), `--tinta-2`, `--escuro` (seções escuras e rodapé), `--escuro-tinta`, `--destaque` (único acento: preenchimentos, progresso, etapa ativa), `--destaque-tinta`, `--raio`, `--raio-btn`, `--f-titulo`, `--f-texto`, `--f-ui`. Também `theme-color` nas páginas e as cores do `assets/favicon.svg`.

## Fotos

| Arquivo | Tamanho | O que pôr |
|---|---|---|
| `img/hero-1…3.jpg` | 1920×1200 | Abertura (1 a 5; trocam sozinhas) |
| `img/servico-1…N.jpg` | 1400×1000 | Cartões e capa de cada serviço |
| `img/processo-1…4.jpg` | 1200×1400 | Uma por etapa do processo |
| `img/projeto-1…N.jpg` | 1400×1000 | Capa de cada projeto |
| `img/galeria-1…N.jpg` | 1400×1000 ou 1000×1300 | Galeria do estudo de caso (com mais de um projeto, use `galeria-<projeto>-N.jpg`) |
| `img/sobre.jpg` | 1200×1400 | Sobre |
| `img/equipe-1…N.jpg` | 800×1000 | Equipe |
| `img/artigo-1…N.jpg` | 1600×900 | Conteúdos |
| `img/og.jpg` | 1200×630 | Compartilhamento |
