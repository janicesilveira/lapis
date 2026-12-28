// Monta a seção de artigos a partir dos textos em artigos/textos/*.md: uma página por artigo,
// a lista completa (artigos/index.html), o bloco da página inicial e js/artigos.js, que a busca lê.
// Uso, sempre que um texto entrar ou mudar: node ferramentas/gerar-artigos.js
// Com --rascunhos, entram também os textos marcados com "rascunho: sim" (só para ver a prévia; não publicar).
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..'), PASTA = path.join(RAIZ, 'artigos'), TEXTOS = path.join(PASTA, 'textos');
const SITE = 'https://janicesilveira.github.io/lapis/', NA_CAPA = 3;
const LEITURAS = { alma: 'Quem eu sou: meu Mapa da Alma', sol: 'Onde passar meu aniversário', ciclos: 'Ciclos da vida', ano: 'Ano pessoal', semana: 'Influências da semana', vocacao: 'Vocação da Alma', kids: 'Astro Kids', par: 'Encontro de almas' };
const MESES = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ');

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const semMarcas = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^(#+|>|-)\s+/gm, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const porExtenso = d => { const [a, m, dia] = d.split('-').map(Number); return `${dia === 1 ? '1º' : dia} de ${MESES[m - 1]} de ${a}`; };
const glifo = g => esc(g || '✦') + '&#xFE0E;';

/* Negrito, itálico e links dentro de uma linha. */
const linha = s => esc(s)
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');

/* Blocos separados por linha em branco: "## " subtítulo, "- " tópicos, "> " frase em destaque, o resto é parágrafo.
   O que vem depois de "## Na vida prática" fica numa caixa, até o próximo subtítulo. */
function corpo(texto) {
  let html = '', caixa = false;
  for (const b of texto.trim().split(/\n\s*\n/)) {
    const ls = b.split('\n').map(l => l.trim()).filter(Boolean); if (!ls.length) continue;
    if (/^##\s/.test(ls[0])) {
      const t = ls[0].replace(/^##\s+/, '');
      if (caixa) { html += '</div>\n'; caixa = false; }
      if (/^na vida prática$/i.test(t)) { html += '<div class="art-pratica">\n'; caixa = true; }
      html += `<h2>${linha(t)}</h2>\n`; ls.shift(); if (!ls.length) continue;
    }
    if (ls.every(l => /^-\s/.test(l))) html += `<ul class="pontos">${ls.map(l => `<li>${linha(l.slice(2))}</li>`).join('')}</ul>\n`;
    else if (ls.every(l => /^>/.test(l))) html += `<blockquote>${linha(ls.map(l => l.replace(/^>\s*/, '')).join(' '))}</blockquote>\n`;
    else html += `<p>${linha(ls.join(' '))}</p>\n`;
  }
  return html + (caixa ? '</div>\n' : '');
}

function ler(arquivo) {
  const m = fs.readFileSync(path.join(TEXTOS, arquivo), 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/);
  if (!m) throw new Error(`${arquivo}: falta o cabeçalho entre linhas ---`);
  const a = { slug: arquivo.replace(/\.md$/, ''), texto: m[2] };
  for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) a[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  for (const c of ['titulo', 'resumo', 'data']) if (!a[c]) throw new Error(`${arquivo}: falta "${c}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.data)) throw new Error(`${arquivo}: a data precisa ser como 2026-12-26`);
  if (!/^[a-z0-9-]+$/.test(a.slug) || a.slug === 'textos') throw new Error(`${arquivo}: use só letras minúsculas sem acento, números e hífens no nome`);
  if (a.leitura && !LEITURAS[a.leitura]) throw new Error(`${arquivo}: leitura "${a.leitura}" não existe`);
  a.minutos = Math.max(1, Math.round(semMarcas(a.texto).split(' ').length / 200));
  return a;
}

const inicio = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const pega = re => { const m = inicio.match(re); if (!m) throw new Error('index.html mudou: não achei ' + re); return m[0]; };
const v = pega(/app\.css\?v=\d+/).split('=')[1];

/* Topo, rodapé, ícone e fontes são os da própria página inicial. */
function pagina({ titulo, resumo, url, tipo, base, main, scripts }) {
  const logo = pega(/<a class="logo"[\s\S]*?<\/a>/).replace('href="#" id="home-link"', `href="${base}"`);
  const rodape = pega(/<footer[\s\S]*<\/footer>/).replace(/href="#(\w)/g, `href="${base}#$1`);
  const fontes = pega(/<link rel="preconnect"[\s\S]*?rel="stylesheet">/);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<!-- Página montada por ferramentas/gerar-artigos.js: mude o texto em artigos/textos/, não aqui. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)} · Lápis</title>
<meta name="description" content="${esc(resumo)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(resumo)}">
<meta property="og:type" content="${tipo}">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}img/convite.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c1640">
${pega(/<link rel="icon"[^\n]+/)}
${fontes}
<link rel="stylesheet" href="${base}css/app.css?v=${v}">
</head>
<body>
<header class="top">
 ${logo}
 <nav class="topnav"><a href="${base}#mais">As leituras</a><a href="${base}artigos/">Artigos</a><a href="${base}#perguntas">Perguntas</a></nav>
 <a class="pill gold" href="${base}">Fazer meu mapa</a>
</header>
${main}
${rodape}
${['medida', 'numeros', ...scripts].map(s => `<script src="${base}js/${s}.js?v=${v}"></script>`).join('\n')}
</body>
</html>
`;
}

const cartao = (a, base) => `<li><a class="art-c" href="${base}${a.slug}/"><span class="mini-g" aria-hidden="true">${glifo(a.glifo)}</span><span class="tool-t">${a.tema ? `<span class="art-tema">${esc(a.tema)}</span>` : ''}<b>${esc(a.titulo)}</b><span class="tool-d">${esc(a.resumo)}</span><small>${porExtenso(a.data)} · ${a.minutos} min de leitura</small></span></a></li>`;

function artigo(a) {
  return pagina({
    titulo: a.titulo, resumo: a.resumo, url: `artigos/${a.slug}/`, tipo: 'article', base: '../../', scripts: ['artigo'],
    main: `<main id="artigo" data-slug="${a.slug}">
<article>
<header class="art-h sky"><canvas class="stars" aria-hidden="true"></canvas><div class="narrow">
 <a class="art-volta" href="../">‹ Todos os artigos</a>
 ${a.tema ? `<p class="kicker"><span class="g" aria-hidden="true">${glifo(a.glifo)}</span> ${esc(a.tema)}</p>` : ''}
 <h1>${esc(a.titulo)}</h1>
 <p class="lead">${esc(a.resumo)}</p>
 <p class="meta">${a.autora ? `Por ${esc(a.autora)} · ` : ''}<time datetime="${a.data}">${porExtenso(a.data)}</time> · ${a.minutos} min de leitura</p>
</div></header>
<div class="band"><div class="narrow art-t">
${corpo(a.texto)}</div></div>
</article>
${a.leitura ? `<section class="band soft art-fim"><div class="narrow"><h2>E no seu mapa?</h2><p>Veja como este tema aparece no céu do dia em que você nasceu.</p><a class="cta" href="../../?leitura=${a.leitura}">${esc(LEITURAS[a.leitura])}</a></div></section>\n` : ''}<div class="dock"><button class="cta" type="button" id="art-mandar">Mandar para alguém</button></div>
</main>` });
}

const artigos = fs.readdirSync(TEXTOS).filter(f => f.endsWith('.md')).map(ler)
  .filter(a => a.rascunho !== 'sim' || process.argv.includes('--rascunhos'))
  .sort((a, b) => b.data.localeCompare(a.data) || a.slug.localeCompare(b.slug));

/* As páginas são refeitas do zero: artigo retirado da pasta de textos sai também do site. */
for (const d of fs.readdirSync(PASTA, { withFileTypes: true })) if (d.name !== 'textos') fs.rmSync(path.join(PASTA, d.name), { recursive: true });
for (const a of artigos) { fs.mkdirSync(path.join(PASTA, a.slug)); fs.writeFileSync(path.join(PASTA, a.slug, 'index.html'), artigo(a)); }

const CHAMADA = 'Textos sobre astrologia e como o céu se reflete na vida de todo dia.';
fs.writeFileSync(path.join(PASTA, 'index.html'), pagina({
  titulo: 'Artigos', resumo: CHAMADA, url: 'artigos/', tipo: 'website', base: '../', scripts: ['artigo'],
  main: `<main id="artigos-lista">
<header class="art-h sky"><canvas class="stars" aria-hidden="true"></canvas><div class="narrow"><h1>Artigos</h1><p class="lead">${CHAMADA}</p></div></header>
<section class="band"><div class="narrow">${artigos.length ? `<ul class="art-l">${artigos.map(a => cartao(a, '')).join('\n')}</ul>` : '<p>Os primeiros textos chegam em breve.</p>'}</div></section>
</main>` }));

fs.writeFileSync(path.join(RAIZ, 'js', 'artigos.js'), `/* Lápis — artigos para a busca. Arquivo montado por ferramentas/gerar-artigos.js: não editar à mão. */
window.LAPIS_ARTIGOS = ${JSON.stringify(artigos.map(a => ({ titulo: a.titulo, resumo: a.resumo, texto: semMarcas(a.texto), url: `artigos/${a.slug}/`, palavras: `${a.tema || ''} ${a.palavras || ''}`.trim() })), null, 1)};
`);

/* Página inicial: sem nenhum artigo publicado, a seção e o link do topo não aparecem. */
const bloco = (html, nome, dentro) => {
  const re = new RegExp(`(<!-- ${nome} -->)[\\s\\S]*?(<!-- /${nome} -->)`);
  if (!re.test(html)) throw new Error(`index.html: falta a marca ${nome}`);
  return html.replace(re, (_, a, b) => a + dentro + b);
};
let novo = bloco(inicio, 'artigos-menu', artigos.length ? '<a href="#artigos">Artigos</a>' : '');
novo = bloco(novo, 'artigos', !artigos.length ? '' : `
 <section class="band soft" id="artigos">
  <div class="in lista-l">
   <h2>Artigos</h2>
   <p class="lead2">${CHAMADA}</p>
   <ul class="art-l">${artigos.slice(0, NA_CAPA).map(a => cartao(a, 'artigos/')).join('\n')}</ul>
   ${artigos.length > NA_CAPA ? '<a class="art-todos" href="artigos/">Ver todos os artigos ›</a>' : ''}
  </div>
 </section>
 `);
fs.writeFileSync(path.join(RAIZ, 'index.html'), novo);
console.log(`${artigos.length} artigo(s):`, artigos.map(a => a.slug).join(', ') || 'nenhum');
