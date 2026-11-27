# Mapa do template Plus (`template-plus/`)

Arquivos: `index.html`, `style.css` (só o `:root`), `img/`. Não editar `script.js`.

## Onde entra cada resposta

| Resposta | Onde |
|---|---|
| Nome | Todos os "Nome do Negócio" (`<title>`, `og:title`, `.marca` no topo e rodapé, crédito, `data-nome` do `<body>`). Letra do `.marca-sinal` = inicial. |
| O que faz / cidade | `<title>`, `meta description`, `og:description` |
| WhatsApp | `<body data-whatsapp="55DDDNUMERO">`. A saudação (Bom dia/Boa tarde) é automática: o `data-wa` começa direto no pedido. |
| Frase principal | `<h1>` da abertura: **2 `<span>`**, uma linha curta em cada (a 2ª sai na cor de ação) |
| Texto de abertura | `.lead` |
| Selo da abertura | `figcaption.hero-selo` (`<b>` + `<span>`): um fato real (ano, bairro). Sem fato, apagar. |
| Categorias | `.abas`: um `<button role="tab" data-filtro="cat-x">` por categoria (até 4 + "Todos") |
| Serviços | `ul.cards`: um `<li class="card" data-cat="cat-x">` por serviço: foto, `h3`, `p`, `.preco`, `dl` de detalhes (Duração, Inclui, Ideal para), `data-wa` do "Pedir" com o nome do serviço |
| Sobre | `#sobre`: `h2`, `<p>`, `dl.fatos` (só fatos reais; ou apagar) |
| Diferenciais | `#diferenciais` → `ul.dif-lista` (4 `<li>`) |
| Galeria | `ul.carrossel`: um `<li>` por foto (4 a 12); `<li class="alta">` para foto vertical; `alt` e `figcaption` |
| Equipe | `ul.pessoas`: um `<li>` por pessoa (foto, nome, `.cargo`, frase). Uma pessoa só: deixar um `<li>`. |
| Avaliações | `#depoimentos` → um `<blockquote class="dep">` por avaliação (o 1º com `ativo`), `footer` = nome `<span>· Google</span>`. Sem avaliação real: apagar a seção. |
| Dúvidas | `#duvidas` → `.faq`: um `<details>` por pergunta |
| Assuntos do formulário | `#form-wa` → `.opcoes` (rádios) e `select#f-servico` (um `<option>` por serviço) |
| Horários | `table.horarios` (`data-dia`, `data-abre`, `data-fecha` + texto) |
| Endereço / mapa | `<address>` e link "Abrir no mapa" |
| Redes / CNPJ | `.social` e `.cred` no rodapé |
| Menu | `nav#nav`: tirar o link de toda seção apagada |
| Cores | `style.css` → `:root`: `--fundo`, `--alt`, `--cartao`, `--tinta`, `--tinta-2`, `--escuro`, `--escuro-tinta`, `--acao`, `--acao-claro` (fundo leve da cor de ação), `--acao-tinta`, `--acao-no-escuro`; `theme-color` |
| Formas | `--raio`, `--raio-btn`, `--raio-hero` (foto do topo em arco; reta = `var(--raio)`) |
| Fontes | `<link>` do Google Fonts + `--f-titulo`, `--f-texto` |

Seções (9 de até 10): abertura, serviços, sobre, diferenciais, galeria, equipe, depoimentos, dúvidas, contato.

## Fotos

| Arquivo | Tamanho | O que pôr |
|---|---|---|
| `img/hero.jpg` | 1200×1500 | Foto principal, **vertical** |
| `img/sobre.jpg` | 1400×1000 | Espaço ou dono |
| `img/servico-1…N.jpg` | 800×800 | Uma por serviço (quadrada) |
| `img/galeria-1…N.jpg` | 1400×1000 ou 1000×1300 | Galeria (vertical = `li.alta`) |
| `img/equipe-1…N.jpg` | 800×1000 | Uma por pessoa |
| `img/og.jpg` | 1200×630 | Compartilhamento |
