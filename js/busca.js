/* Lápis — busca do site: leituras, signos, planetas, casas, glossário, perguntas e a leitura que estiver aberta.
   Tudo acontece no aparelho; o que a pessoa digita não é enviado nem guardado.

   Artigos: js/artigos.js, montado por ferramentas/gerar-artigos.js e carregado antes deste, preenche
     window.LAPIS_ARTIGOS = [{ titulo, resumo, texto, url, palavras }]
   e o grupo "Artigos" aparece sozinho nos resultados. Só titulo e url são obrigatórios. */
(function (root) {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const limpa = s => String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim();
  /* Sem acentos e sem pontuação, com o mesmo comprimento do original, para poder marcar o trecho encontrado. */
  const norm = s => s.replace(/[\u00c0-\u024f]/g, c => c.normalize('NFD')[0]).toLowerCase().replace(/[^a-z0-9]/g, ' ');

  const GRUPOS = { aberta: 'Nesta leitura', leitura: 'Leituras', artigo: 'Artigos', tema: 'Signos, planetas e casas', glossario: 'Glossário', pergunta: 'Perguntas e método' };
  const POR_GRUPO = 5;
  const SUGESTOES = ['Amor', 'Trabalho', 'Ascendente', 'Saturno', 'Casa 7', 'Hora de nascimento'];
  const VAZIAS = new Set('a o e as os um uma de do da dos das em no na nos nas ao que qual quais quem como para por com meu minha meus minhas seu sua seus suas eu me se sao ser estar esta sobre quero saber significa'.split(' '));

  /* Palavras do dia a dia que levam a cada leitura, signo ou casa, mesmo quando não estão no texto. */
  const P_LEITURA = {
    sol: 'revolução solar viagem viajar cidade lugar aniversário retorno',
    alma: 'mapa astral natal personalidade signo ascendente temperamento dons sombra missão autoconhecimento',
    ciclos: 'idade fases crise saturno quíron urano retorno 29 40 50 anos envelhecer',
    ano: 'previsão futuro trânsitos eclipse mês 2026 2027 profecção',
    semana: 'hoje semanal horóscopo trânsitos lua fase dia agora clima energia momento',
    vocacao: 'trabalho emprego profissão carreira dinheiro talento propósito meio do céu',
    kids: 'filho filha criança bebê mãe pai educação infantil',
    par: 'amor namoro casamento casal relacionamento sinastria compatibilidade combinação amizade sócio paixão'
  };
  const P_CASA = [, 'ascendente corpo aparência', 'dinheiro valor recursos', 'irmãos estudo comunicação', 'família mãe pai lar raízes infância', 'filhos criatividade romance prazer', 'saúde rotina trabalho', 'amor casamento parceria relacionamento', 'morte sexualidade herança transformação crise', 'viagem estrangeiro fé filosofia faculdade', 'carreira trabalho profissão vocação meio do céu', 'amigos grupos futuro', 'inconsciente espiritualidade solidão sonhos'];
  const COM_ARTIGO = { sol: 'o Sol', lua: 'a Lua', nodoNorte: 'o Nodo Norte' };

  /* ---------- o que pode ser encontrado ---------- */
  function item(tipo, g, titulo, texto, palavras, extra) {
    titulo = limpa(titulo); texto = limpa(texto);
    return Object.assign({ tipo, g, titulo, texto, nt: ` ${norm(titulo)} `, nx: ` ${norm(texto)} `, np: ` ${norm(limpa(palavras))} ` }, extra);
  }
  const par = (...ps) => ps.filter(Boolean).map(p => `<p>${p}</p>`).join('');
  const semTags = h => limpa(h.replace(/<[^>]+>/g, ' '));

  /* As leituras, as perguntas e o método saem da própria página inicial: o que for acrescentado lá já entra na busca. */
  function daPagina() {
    const out = [];
    for (const t of document.querySelectorAll('#saiba .tool')) {
      const b = t.querySelector('[data-kind]'), dl = t.querySelector('dl'); if (!b || !dl) continue;
      out.push(item('leitura', t.querySelector('.tool-g').textContent, t.querySelector('h3').textContent, [...dl.querySelectorAll('dd')].map(d => d.textContent).join(' '),
        `leitura ${t.querySelector('.tool-n').textContent} ${P_LEITURA[b.dataset.kind] || ''}`,
        { html: dl.outerHTML + `<button class="cta" type="button" data-kind="${esc(b.dataset.kind)}">Começar esta leitura</button>` }));
    }
    for (const d of document.querySelectorAll('#perguntas details')) {
      const p = d.querySelector('p'); out.push(item('pergunta', '?', d.querySelector('summary').textContent, p.textContent, 'pergunta dúvida', { html: p.outerHTML }));
    }
    for (const d of document.querySelectorAll('#metodo .meth3 > div')) {
      const ul = d.querySelector('ul'); out.push(item('pergunta', '✦', 'Como calculamos: ' + d.querySelector('h3').textContent, ul.textContent, 'método cálculo técnica', { html: ul.outerHTML }));
    }
    const livros = $('#metodo .books'); if (livros) out.push(item('pergunta', '✦', 'Leituras para ir além', livros.textContent, 'livro livros autor autores bibliografia', { html: `<ul>${livros.innerHTML}</ul>` }));
    const s = $('#simbolo h2');
    if (s) { const ps = [...s.parentElement.querySelectorAll('p')]; out.push(item('pergunta', '✦', s.textContent, ps.map(p => p.textContent).join(' '), 'nome símbolo logo pedra', { html: ps.map(p => p.outerHTML).join('') })); }
    return out;
  }

  function temas() {
    const T = root.LapisTextosAlma, T2 = root.LapisTextosAlma2, C = root.LapisChart; if (!T || !C) return [];
    const out = [], tema = (g, t, html, pal) => out.push(item('tema', g, t, semTags(html), pal, { html }));
    T.signo.forEach((s, i) => tema(C.vs(C.SG[i]), s.nome, par(
      `${s.nome} oferece ${s.oferece} e pede ${s.pede}.`, `<b>Com o Sol em ${s.nome}.</b> ${s.sol}`, `<b>Com a Lua em ${s.nome}.</b> ${s.lua}`, `<b>Com o Ascendente em ${s.nome}.</b> ${s.asc}`), 'signo zodíaco'));
    for (const k of Object.keys(T.planetaPapel)) {
      if (!C.NM[k]) continue;
      const nome = COM_ARTIGO[k] || C.NM[k], rege = T2 ? T.signo.filter((_, i) => T2.regente[i] === k).map(s => s.nome) : [];
      tema(C.vs(C.GL[k]), C.NM[k], par(`No mapa, ${nome} fala sobre ${T.planetaPapel[k]}.`, rege.length && `Na astrologia tradicional, é quem cuida de ${rege.join(' e de ')}.`, 'O signo mostra o jeito como isso se expressa em você, e a casa mostra em que área da vida acontece. O Mapa da Alma conta os dois.'), 'planeta astro');
    }
    T.casa.forEach((c, i) => { if (c) tema(String(i), `Casa ${i}: ${c.nome.charAt(0).toLowerCase() + c.nome.slice(1)}`, par(`O campo desta casa: ${c.campo}.`, c.texto), `sala casa casas ${P_CASA[i] || ''}`); });
    for (const e of Object.values(T.elemento)) tema('✦', `Elemento ${e.nome.toLowerCase()}`, par(`${e.nome}: ${e.funcao}.`, e.tempTexto, e.falta), 'elementos temperamento ' + e.temp);
    return out;
  }

  function glossario() {
    const G = root.LapisGlossario; if (!G || !G.busca) return [];
    return G.busca().map(v => { const ps = [].concat(v.texto); return item('glossario', v.glifo || '✦', v.titulo, ps.join(' '), 'glossário palavra', { html: ps.map(p => `<p>${esc(p)}</p>`).join('') }); });
  }
  function artigos() {
    return (root.LAPIS_ARTIGOS || []).filter(a => a && a.titulo && a.url).map(a => item('artigo', '✎', a.titulo, `${a.resumo || ''} ${a.texto || ''}`, 'artigo ' + (a.palavras || ''), { url: a.url }));
  }
  /* A leitura que a pessoa está lendo: um resultado por parte, apontando para o parágrafo que mais combina. */
  function aberta() {
    const rel = $('#v-rel'); if (!rel || rel.classList.contains('hidden')) return [];
    return [...rel.querySelectorAll('details.acc')].map(d => {
      const blocos = [...d.querySelectorAll('section p, section li, section dd, section td, section h3')].filter(b => !b.querySelector('p, li') && !b.closest('.acc-next, .gl-dica, .viewtog'))
        .map(b => { const t = limpa(b.textContent.replace(/([a-zà-ú0-9])([A-ZÀ-Ú])/g, '$1 $2')); return { b, t, n: ` ${norm(t)} ` }; });
      return item('aberta', '❧', d.querySelector('.acc-t').textContent, blocos.map(x => x.t).join(' '), '', { d, blocos });
    });
  }

  /* ---------- procurar ---------- */
  const NUM = 'zero um dois tres quatro cinco seis sete oito nove dez onze doze'.split(' '), ORD = 'zero primeira segunda terceira quarta quinta sexta setima oitava nona decima'.split(' ');
  /* "casa sete" e "sétima casa" valem como "casa 7". */
  const numero = (x, _, todas) => { if (!todas.some(y => /^(casa|sala)s?$/.test(y))) return x; const i = Math.max(NUM.indexOf(x), ORD.indexOf(x)); return i > 0 ? String(i) : x; };
  function termos(q) {
    const t = norm(limpa(q)).split(' ').map(numero).filter(x => x.length > 1 || /\d/.test(x)), uteis = t.filter(x => !VAZIAS.has(x));
    /* Sem o "s" final, "casas" encontra "casa". */
    return (uteis.length ? uteis : t).map(x => x.length > 3 ? x.replace(/s$/, '') : x);
  }
  /* Começo de palavra; número só vale inteiro, para "casa 1" não trazer a casa 12. */
  const acha = (n, t) => n.includes(/^\d+$/.test(t) ? ` ${t} ` : ` ${t}`);
  function nota(it, ts) {
    let s = 0, faltam = 0;
    for (const t of ts) {
      const v = (acha(it.nt, t) ? (it.nt.includes(` ${t} `) ? 14 : 10) : 0) || (acha(it.np, t) ? 7 : 0) || (acha(it.nx, t) ? 2 : 0);
      if (v) s += v; else faltam++;
    }
    return { s: s + (it.nt.startsWith(' ' + ts.join(' ')) ? 8 : 0), faltam };
  }
  /* Uma letra trocada, a mais, a menos ou invertida ("escorpiao" / "escorpião" já são iguais sem acento). */
  function quase(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }
  function corrige(ts, base) {
    const voc = new Set(base.flatMap(it => (it.nt + it.np).split(' ').filter(w => w.length > 3)));
    return ts.map(t => t.length < 4 || base.some(it => acha(it.nt + it.np + it.nx, t)) ? t : [...voc].find(w => quase(t, w) || quase(t, w.replace(/s$/, ''))) || t);
  }
  let fixos = null;
  function procurar(q) {
    fixos = fixos || [...daPagina(), ...temas(), ...glossario(), ...artigos()];
    const base = [...aberta(), ...fixos], ts = corrige(termos(q), base);
    if (!ts.length) return { ts, res: [] };
    const res = base.map(it => ({ it, ...nota(it, ts) })).filter(r => r.s);
    /* Primeiro o que tem todas as palavras; se nada tiver, o que chega mais perto. */
    const menos = Math.min(...res.map(r => r.faltam));
    return { ts, res: res.filter(r => r.faltam === menos).sort((a, b) => b.s - a.s) };
  }

  /* ---------- mostrar ---------- */
  function marca(texto, ts) {
    const n = ` ${norm(texto)} `, c = [];
    for (const t of ts) for (let i = n.indexOf(' ' + t); i >= 0; i = n.indexOf(' ' + t, i + 1)) c.push([i, i + t.length]);
    c.sort((a, b) => a[0] - b[0]);
    let s = '', fim = 0;
    for (const [a, b] of c) { if (a < fim) continue; s += esc(texto.slice(fim, a)) + `<mark>${esc(texto.slice(a, b))}</mark>`; fim = b; }
    return s + esc(texto.slice(fim));
  }
  const melhorBloco = (it, ts) => it.blocos.reduce((m, x) => { const v = ts.filter(t => acha(x.n, t)).length; return v > m.v ? { v, x } : m; }, { v: 0, x: null }).x;
  function trecho(it, ts) {
    const bl = it.blocos && melhorBloco(it, ts), txt = bl ? bl.t : it.texto, n = ` ${norm(txt)} `;
    const ach = ts.map(t => n.indexOf(' ' + t)).filter(i => i >= 0), p = ach.length ? Math.min(...ach) : 0;
    let a = p > 60 ? txt.indexOf(' ', p - 45) + 1 : 0; if (a > p) a = p;
    let b = a + 130; if (b < txt.length) { const e = txt.lastIndexOf(' ', b); b = e > a ? e : b; }
    return (a ? '… ' : '') + marca(txt.slice(a, b), ts) + (b < txt.length ? ' …' : '');
  }

  let dlg, campo, corpo, aviso, voltar, atual = [], ts = [], mais = new Set(), rolagem = 0;
  const chips = () => `<div class="bu-chips">${SUGESTOES.map(s => `<button type="button" data-sug="${s}">${s}</button>`).join('')}</div>`;

  function lista() {
    voltar.hidden = true; dlg.classList.remove('bu-det');
    const q = limpa(campo.value), r = q ? procurar(q) : { ts: [], res: [] };
    ts = r.ts; atual = r.res.map(x => x.it);
    if (q.length < 2 && !/\d/.test(q)) { atual = []; aviso.textContent = ''; corpo.innerHTML = `<p class="bu-dica">Escreva uma palavra ou toque numa sugestão.</p>${chips()}`; return; }
    aviso.textContent = atual.length ? `${atual.length} ${atual.length === 1 ? 'resultado' : 'resultados'}` : '';
    if (!atual.length) { corpo.innerHTML = `<p class="bu-dica"><b>Não encontrei nada com “${esc(q)}”.</b> Tente uma palavra só, ou uma destas:</p>${chips()}`; aviso.textContent = 'Nenhum resultado'; return; }
    /* Na ordem do que mais combina, com a leitura aberta sempre na frente. */
    const tipos = [...new Set(atual.map(it => it.tipo))].sort((a, b) => (b === 'aberta') - (a === 'aberta'));
    corpo.innerHTML = tipos.map(tp => {
      const g = atual.filter(it => it.tipo === tp), n = mais.has(tp) ? g.length : POR_GRUPO;
      return `<section class="bu-g"><h3>${GRUPOS[tp]}</h3><ul>${g.slice(0, n).map(it => {
        const i = atual.indexOf(it), dentro = `<span class="bu-i" aria-hidden="true">${esc(it.g)}</span><span class="bu-t"><b>${marca(it.titulo, ts)}</b><small>${trecho(it, ts)}</small></span>`;
        return `<li>${it.url ? `<a class="bu-r" href="${esc(it.url)}" data-i="${i}">${dentro}</a>` : `<button type="button" class="bu-r" data-i="${i}">${dentro}</button>`}</li>`;
      }).join('')}</ul>${g.length > n ? `<button type="button" class="linkb" data-mais="${tp}">Mostrar mais ${g.length - n}</button>` : ''}</section>`;
    }).join('');
  }

  function abrirItem(it) {
    /* Só o tipo do resultado vai para a estatística, nunca o que foi digitado. */
    if (root.LapisMedida) root.LapisMedida.track('busca_aberta', { tipo: it.tipo });
    if (it.url) return;
    if (it.tipo === 'aberta') {
      const bl = melhorBloco(it, ts), alvo = bl ? bl.b : it.d;
      dlg.close(); it.d.open = true;
      const dentro = alvo.closest('details'); if (dentro) dentro.open = true; // o mês, no Ano pessoal, ou o detalhe, no Mapa da Alma
      const el = alvo.getClientRects().length ? alvo : it.d;
      el.scrollIntoView({ block: el === it.d ? 'start' : 'center' });
      it.d.querySelector('summary').focus({ preventScroll: true });
      el.classList.add('bu-achado'); setTimeout(() => el.classList.remove('bu-achado'), 3500);
      return;
    }
    rolagem = corpo.scrollTop; voltar.hidden = false; aviso.textContent = ''; dlg.classList.add('bu-det');
    corpo.innerHTML = `<article class="bu-v"><span class="bu-i" aria-hidden="true">${esc(it.g)}</span><h3 tabindex="-1">${esc(it.titulo)}</h3>${it.html}</article>`;
    corpo.scrollTop = 0; corpo.querySelector('h3').focus();
  }

  function montar() {
    document.body.insertAdjacentHTML('beforeend', `<dialog id="busca" aria-label="Buscar no site" data-clarity-mask="true">
 <div class="bu-top"><form role="search" class="bu-f"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="busca-campo" type="search" enterkeyhint="search" autocomplete="off" aria-label="O que você procura?" placeholder="O que você procura?"></form><button type="button" class="bu-x">Fechar</button></div>
 <button type="button" class="linkb bu-volta" hidden>‹ Voltar aos resultados</button><p class="bu-n" role="status"></p><div class="bu-c"></div></dialog>`);
    dlg = $('#busca'); campo = $('#busca-campo'); corpo = dlg.querySelector('.bu-c'); aviso = dlg.querySelector('.bu-n'); voltar = dlg.querySelector('.bu-volta');
    campo.oninput = () => { mais.clear(); lista(); corpo.scrollTop = 0; };
    dlg.querySelector('form').onsubmit = e => { e.preventDefault(); if (dlg.classList.contains('bu-det')) lista(); const r = corpo.querySelector('.bu-r'); if (r) r.focus(); else campo.focus(); };
    dlg.querySelector('.bu-x').onclick = () => dlg.close();
    voltar.onclick = () => { lista(); corpo.scrollTop = rolagem; campo.focus({ preventScroll: true }); };
    dlg.addEventListener('click', e => {
      if (e.target === dlg) { dlg.close(); return; }
      const b = e.target.closest('[data-sug], [data-mais], [data-i], [data-kind]'); if (!b) return;
      if (b.dataset.sug) { campo.value = b.dataset.sug; campo.oninput(); }
      else if (b.dataset.mais) { const n = corpo.scrollTop; mais.add(b.dataset.mais); lista(); corpo.scrollTop = n; }
      else if (b.dataset.i) abrirItem(atual[+b.dataset.i]);
      else dlg.close(); // "Começar esta leitura": quem abre o formulário é o app.js
    });
    dlg.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const f = [campo, ...corpo.querySelectorAll('.bu-r')], i = f.indexOf(document.activeElement); if (i < 0 || f.length < 2) return;
      e.preventDefault(); f[Math.max(0, Math.min(f.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
    });
  }
  function abrir() { if (!dlg) montar(); if (!dlg.open) dlg.showModal(); lista(); campo.focus(); campo.select(); }

  const bt = $('#btn-busca');
  if (bt && root.HTMLDialogElement) bt.onclick = abrir; else if (bt) bt.hidden = true;
  root.LapisBusca = { abrir };
})(window);
