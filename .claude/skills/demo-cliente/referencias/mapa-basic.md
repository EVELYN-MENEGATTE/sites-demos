# Mapa do template Basic (`template-basic/`)

Arquivos: `index.html`, `style.css` (só o `:root`), `img/`. Não editar `script.js`.

## Onde entra cada resposta

| Resposta | Onde |
|---|---|
| Nome | Todos os "Nome do Negócio" (`<title>`, `og:title`, `.marca` no topo e rodapé, `aria-label`, crédito do rodapé). Letra do `.marca-sinal` = inicial. |
| O que faz / cidade | `<title>` ("Nome — o que faz, bairro e cidade"), `meta description`, `og:description` |
| WhatsApp | `<body data-whatsapp="55DDDNUMERO">` |
| Mensagens prontas | `data-wa="…"` de cada botão (topo, abertura, serviços, contato, flutuante) |
| Frase principal | `<h1>` da abertura (2 a 6 palavras) |
| Texto de abertura | `.lead` da abertura |
| Serviços | `ul.lista` na seção `#servicos`: um `<li class="rv">` por serviço (`h3`, `p`, `span.preco`). Sem preço: apagar o `span.preco`. |
| Sobre | `#sobre`: `h2` (frase da história) e os `<p>` |
| Diferenciais | `#diferenciais` → `ul.dif-lista`, 3 ou 4 `<li>` |
| Horários | `#contato` → `table.horarios`: cada `<tr data-dia data-abre data-fecha>` (0 = domingo; 9.5 = 9h30; fechado = sem `data-abre`) e o texto do `<td>` |
| Endereço | `#contato` → `<address>` e `href` do "Abrir no mapa" (`https://maps.google.com/?q=` + endereço com `+`) |
| Redes | `#contato` → links `.link-ico` (Instagram; duplicar para outras) |
| CNPJ | `.cred` do rodapé (ou apagar o trecho) |
| Cores | `style.css` → `:root`: `--fundo`, `--alt`, `--tinta`, `--tinta-2`, `--escuro`, `--escuro-tinta`, `--acao`, `--acao-tinta`, `--acao-no-escuro`; e `<meta name="theme-color">` = `--fundo` |
| Fontes | `<link>` do Google Fonts + `--f-titulo`, `--f-texto` |

O Basic tem **5 seções** (abertura, serviços, sobre, diferenciais, contato). Pode tirar seção, não pode passar de 5.

## Fotos

| Arquivo | Tamanho | O que pôr |
|---|---|---|
| `img/hero.jpg` | 1800×1000 | Foto principal, horizontal |
| `img/sobre.jpg` | 1000×1250 | Dono, equipe ou espaço, vertical |
| `img/og.jpg` | 1200×630 | Mesma da abertura, recortada (compartilhamento) |
