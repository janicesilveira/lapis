/* Lápis — PDF das leituras.
   As folhas A4 são montadas como páginas de verdade, dentro de um iframe invisível de 900 px (assim o
   resultado é o mesmo no celular e no computador). Cada bloco (parágrafo, cartão, linha de lista) é
   colocado inteiro: se não cabe, vai para a folha seguinte, e os títulos vão junto com o que anunciam.
   Só depois cada folha vira imagem e entra no PDF. */
(function (root) {
  const LARG = 900, ALT = 1273, ESCALA = 2;
  /* seções que não vão para o papel; o resto do relatório entra sozinho, inclusive em leituras novas */
  const FONTES = ':scope > header, :scope > .summary, section:not(.endbar):not(#metodo)';
  const TIRAR = '.postab, .gl-dica, .viewtog, .acc-next, .ouvir-sec, .noprint, .stars, .navr, .ch-pick, #ch-man, #ch-man-open, script';
  /* o que pode continuar na folha seguinte; todo o resto é indivisível */
  const DIVIDE = 'section, .in, .three, .four, .com, .salas, .sets, .ritos, .meses, .cols, .rank, .amb, ul:not(.campos):not(.plist), ol, .qtab-wrap, table, tbody, div:not([class])';

  let libs = null;
  const script = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Falha ao carregar ' + src)); document.head.appendChild(s); });
  const bibliotecas = () => libs || (libs = Promise.all([script('js/vendor/html2canvas.min.js'), script('js/vendor/jspdf.umd.min.js')]).catch(e => { libs = null; throw e; }));
  const limite = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);

  async function abrirQuadro() {
    const fr = document.createElement('iframe');
    fr.setAttribute('aria-hidden', 'true'); fr.tabIndex = -1;
    fr.style.cssText = `position:absolute;left:-10000px;top:0;width:${LARG}px;height:${ALT}px;border:0`;
    document.body.appendChild(fr);
    const d = fr.contentDocument;
    const app = [...document.querySelectorAll('link[rel=stylesheet]')];
    const v = (app.map(l => l.href).join(' ').match(/app\.css(\?[^ ]*)/) || ['', ''])[1];
    const hrefs = [...app.map(l => l.href), new URL('css/pdf.css' + v, document.baseURI).href];
    d.open(); d.write(`<!DOCTYPE html><html lang="pt-BR" data-theme="light"><head><meta charset="utf-8"></head><body></body></html>`); d.close();
    const espera = hrefs.map(h => new Promise(res => { const l = d.createElement('link'); l.rel = 'stylesheet'; l.onload = l.onerror = res; l.href = h; d.head.appendChild(l); }));
    await limite(Promise.all(espera), 10000);
    return fr;
  }

  /* ---------- paginação ---------- */
  function paginar(d, blocos, info) {
    const folhas = [];
    let corpo;
    const abrirFolha = capa => {
      const f = d.createElement('div'); f.className = 'pdf folha' + (capa ? ' capa' : '');
      corpo = d.createElement('div'); corpo.className = 'folha-c'; f.appendChild(corpo);
      d.body.appendChild(f); folhas.push(f);
    };
    const passou = () => corpo.scrollHeight > corpo.clientHeight + 1;
    const semTopo = () => { // nada de espaço vazio acima do primeiro bloco da folha
      if (folhas.length < 2) return;
      for (let e = corpo.firstElementChild; e; e = e.firstElementChild) { if (!/^(DIV|SECTION|UL|OL|H2|H3|P|TABLE|BLOCKQUOTE)$/.test(e.tagName)) break; e.style.setProperty('margin-top', '0', 'important'); if (!e.matches(DIVIDE)) break; }
    };
    const pilha = []; // recipientes abertos na folha atual, de fora para dentro

    const casca = src => { const c = src.cloneNode(false); if (src.tagName === 'SECTION') c.removeAttribute('style'); return c; };
    const pai = n => n ? pilha[n - 1].atual : corpo;
    const abrir = src => { const c = casca(src); pai(pilha.length).appendChild(c); pilha.push({ src, atual: c, continua: false }); };
    const TIT = /^H[2-4]$/;

    /* Passa para a folha seguinte e leva os títulos que ficariam sozinhos no pé da folha. */
    function virar(proximo) {
      const levar = pilha.map(() => []);
      const levarCorpo = [];
      let seguinte = proximo;
      for (let n = pilha.length; n >= 0; n--) {
        const cx = pai(n), fila = n ? levar[n - 1] : levarCorpo;
        for (;;) {
          const u = cx.lastElementChild; if (!u) break;
          const ant = u.previousElementSibling;
          const intro = u.tagName === 'P' && ant && TIT.test(ant.tagName) && u.offsetHeight < 100 && seguinte && seguinte.tagName !== 'P';
          // um item de lista sozinho no pé da folha também acompanha os seguintes
          const sozinho = !ant && n && cx.matches('ul, ol, .rank') && pilha[n - 1].src.children.length > 2;
          if (!TIT.test(u.tagName) && !intro && !sozinho && !u.classList.contains('ch-city')) break;
          fila.unshift(u); u.remove(); seguinte = u;
        }
        if (cx.children.length || !n) break;
        seguinte = cx; cx.remove();
      }
      abrirFolha(false);
      for (const u of levarCorpo) corpo.appendChild(u);
      pilha.forEach((p, i) => {
        const velho = p.atual, novo = casca(p.src);
        if (velho.tagName === 'OL') novo.start = (velho.start || 1) + velho.children.length;
        p.atual = novo; pai(i).appendChild(novo);
        if (velho.children.length) novo.style.setProperty('margin-top', '0', 'important');
        for (const u of levar[i]) novo.appendChild(u);
      });
      semTopo();
    }

    const podeDividir = el => el.matches(DIVIDE) && el.children.length > 0 && !(el.firstElementChild.classList.contains('ebar') && el.children.length < 10);
    const colunas = el => { const c = d.defaultView.getComputedStyle(el); return c.display === 'grid' ? c.gridTemplateColumns.split(' ').length : 1; };
    const vazia = () => { for (let e = corpo; ; e = e.lastElementChild) { if (!e.children.length) return true; if (e.children.length > 1 || !pilha.some(p => p.atual === e.firstElementChild)) return false; } };

    function por(nos) {
      const destino = () => pai(pilha.length);
      const pondo = () => { for (const x of nos) destino().appendChild(x); semTopo(); };
      const tirar = () => { for (const x of nos) x.remove(); };
      pondo(); if (!passou()) return;
      tirar();
      if (nos.length === 1 && podeDividir(nos[0])) return dividir(nos[0]);
      if (!vazia()) { virar(nos[0]); pondo(); if (!passou()) return; tirar(); }
      // mais alto que uma folha inteira: abre o bloco e distribui o que há dentro
      if (nos.length > 1) { for (const x of nos) por([x]); return; }
      const dentro = [...nos[0].children].some(c => /^(DIV|P|UL|OL|LI|SECTION|TABLE)$/.test(c.tagName));
      if (dentro) return dividir(nos[0]);
      pondo();
    }
    function dividir(src) {
      abrir(src);
      const filhos = [...src.children], n = colunas(pilha[pilha.length - 1].atual);
      for (let i = 0; i < filhos.length; i += n) {
        const grupo = filhos.slice(i, i + n);
        por(grupo);
      }
      const p = pilha.pop(); if (!p.atual.children.length) p.atual.remove();
    }

    // capa: cabeçalho e resumo ocupam a primeira folha; a leitura começa na segunda
    const capa = blocos.filter(b => b.matches('header, .summary')), leitura = blocos.filter(b => !capa.includes(b));
    abrirFolha(true);
    for (const b of capa) corpo.appendChild(b);
    abrirFolha(false);
    for (const b of leitura) por([b]);
    const marca = document.querySelector('.foot .lmark') || document.querySelector('.lmark');
    folhas.forEach((f, i) => {
      if (i) { const t = d.createElement('div'); t.className = 'folha-t'; for (const x of [info.titulo, info.pessoa]) { const s = d.createElement('span'); s.textContent = x; t.appendChild(s); } f.appendChild(t); }
      const r = d.createElement('div'); r.className = 'folha-r';
      const m = d.createElement('div'); m.className = 'marca'; if (marca) m.appendChild(d.importNode(marca, true));
      const s = d.createElement('span'); s.textContent = 'Lápis · astrologia da alma'; m.appendChild(s);
      const n = d.createElement('span'); n.textContent = `${i + 1} de ${folhas.length}`;
      r.append(m, n); f.appendChild(r);
    });
    return folhas;
  }

  /* ---------- desenhos ---------- */
  /* O navegador não usa as fontes do site dentro de uma imagem SVG, e os símbolos saíam em tamanhos
     diferentes. Aqui as linhas viram imagem e os textos são escritos por cima, com a fonte certa. */
  const PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'opacity'];
  async function svgParaCanvas(svg) {
    const d = svg.ownerDocument, w = d.defaultView, cx = svg.getBoundingClientRect();
    if (!cx.width || !cx.height) return;
    const K = 3, cv = d.createElement('canvas');
    cv.width = Math.round(cx.width * K); cv.height = Math.round(cx.height * K);
    const cp = svg.cloneNode(true), a = svg.querySelectorAll('*'), b = cp.querySelectorAll('*');
    a.forEach((e, i) => { if (e.closest('defs,text')) return; const cs = w.getComputedStyle(e); for (const p of PROPS) b[i].style.setProperty(p, cs.getPropertyValue(p)); });
    for (const t of cp.querySelectorAll('text')) t.remove();
    cp.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); cp.setAttribute('width', cv.width); cp.setAttribute('height', cv.height); cp.removeAttribute('class'); cp.removeAttribute('style');
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(cp)); });
    const g = cv.getContext('2d'); g.drawImage(img, 0, 0, cv.width, cv.height);
    for (const t of svg.querySelectorAll('text')) {
      const m = t.getScreenCTM(), esc = m.a * K, cs = w.getComputedStyle(t);
      let x = ((+t.getAttribute('x') || 0) * m.a + m.e - cx.left) * K, y = ((+t.getAttribute('y') || 0) * m.d + m.f - cx.top) * K;
      const partes = [...t.childNodes].filter(n => n.textContent).map(n => {
        const s = n.nodeType === 1 ? w.getComputedStyle(n) : cs, tam = parseFloat(s.fontSize) * esc;
        const txt = n.textContent, fonte = `${s.fontStyle} ${s.fontWeight} ${tam}px ${s.fontFamily}`;
        g.font = fonte; if ('letterSpacing' in g) g.letterSpacing = s.letterSpacing === 'normal' ? '0px' : parseFloat(s.letterSpacing) * esc + 'px';
        return { txt, fonte, cor: s.fill, esp: g.letterSpacing, op: +s.opacity, dy: (n.nodeType === 1 ? +n.getAttribute('dy') || 0 : 0) * esc, l: g.measureText(txt).width };
      });
      const meio = /central|middle/.test(cs.dominantBaseline);
      // um símbolo só: centraliza pelo desenho do símbolo; a marca "r" de retrógrado fica ao lado
      const simbolo = meio && cs.textAnchor === 'middle' && [...partes[0].txt.replace(/\uFE0E/g, '')].length === 1;
      const total = simbolo ? partes[0].l : partes.reduce((s, p) => s + p.l, 0);
      if (cs.textAnchor === 'middle') x -= total / 2; else if (cs.textAnchor === 'end') x -= total;
      else if (x + total > cv.width - 6 * K) x -= total + 26 * esc; // nome de cidade na borda do mapa: escreve do outro lado do ponto
      partes.forEach((p, i) => {
        g.font = p.fonte; g.fillStyle = p.cor; g.globalAlpha = p.op * +cs.opacity; if ('letterSpacing' in g) g.letterSpacing = p.esp;
        g.textAlign = 'left'; g.textBaseline = 'alphabetic';
        const mt = g.measureText(p.txt);
        let yy = y + p.dy;
        if (meio) yy += ((simbolo && !i ? mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent : parseFloat(p.fonte.match(/([\d.]+)px/)[1]) * .7)) / 2;
        if (svg.id === 'mapa') { g.strokeStyle = '#0b1236'; g.lineWidth = 5 * esc; g.lineJoin = 'round'; g.strokeText(p.txt, x, yy); } // nome legível sobre os pontos
        g.fillText(p.txt, x, yy); x += p.l;
      });
    }
    cv.style.cssText = `width:${cx.width}px;height:${cx.height}px;display:${w.getComputedStyle(svg).display === 'inline' ? 'inline-block' : 'block'};vertical-align:${w.getComputedStyle(svg).verticalAlign}`;
    const est = w.getComputedStyle(svg);
    cv.style.margin = est.margin; cv.style.backgroundColor = est.backgroundColor; cv.style.borderRadius = est.borderRadius;
    svg.replaceWith(cv);
  }

  function fechar(q) {
    const irmaos = [...q.parentElement.children], fim = irmaos.indexOf(q);
    let ini = fim; while (ini > 0 && irmaos[ini].tagName !== 'H3') ini--;
    const f = q.ownerDocument.createElement('div'); f.className = 'fecho';
    irmaos[ini].before(f); f.append(...irmaos.slice(ini));
  }

  /* ---------- PDF ---------- */
  async function montar(rel, arquivo, aviso) {
    await bibliotecas();
    const fr = await abrirQuadro(), d = fr.contentDocument;
    try {
      const blocos = [...rel.querySelectorAll(FONTES)].map(s => {
        const c = d.importNode(s, true);
        for (const t of c.querySelectorAll(TIRAR)) t.remove();
        for (const x of c.querySelectorAll('details')) x.open = true; // no papel, nada fica recolhido
        for (const t of c.querySelectorAll('.wb-wheel')) t.classList.remove('hidden');
        for (const k of ['lendo', 'acc-h']) for (const t of c.querySelectorAll('.' + k)) t.classList.remove(k);
        // o que fica fechado na tela ("Ver ...") vai aberto para o papel
        for (const m of c.querySelectorAll('details.mais')) { const h = d.createElement('h3'); const sm = m.querySelector('summary'); h.textContent = (sm.dataset.t || sm.textContent).replace(/^Ver (a |as |o |os )?/, '').replace(/^./, x => x.toUpperCase()); m.querySelector('summary').remove(); m.replaceWith(h, ...m.childNodes); }
        // o fecho da leitura (perguntas e frase final) fica sempre junto, na mesma folha
        for (const q of c.querySelectorAll('.soul blockquote')) fechar(q);
        return c;
      });
      // as fontes precisam estar prontas antes de medir
      const prova = d.createElement('div'); prova.className = 'pdf'; prova.append(...blocos); d.body.appendChild(prova);
      prova.getBoundingClientRect();
      const amostra = '♈☉☽☿♀♂♃♄♅♆♇⚷☊✦●◐';
      await limite(Promise.all([...['500 20px', '600 20px', 'italic 500 20px'].map(f => d.fonts.load(f + ' "EB Garamond"', 'Aã')), ...[400, 500, 600, 700].map(p => d.fonts.load(p + ' 16px Manrope', 'Aã')), d.fonts.load('600 16px Cinzel', 'A'), d.fonts.load('16px "Noto Sans Symbols"', amostra), d.fonts.load('16px "Noto Sans Symbols 2"', amostra)]), 10000);
      await limite(d.fonts.ready, 5000);
      prova.remove();

      const nome = arquivo.replace(/\.pdf$/i, ''), corte = nome.indexOf(' - ');
      const info = { titulo: corte < 0 ? nome : nome.slice(0, corte), pessoa: corte < 0 ? '' : nome.slice(corte + 3) };
      const folhas = paginar(d, blocos, info);
      for (const s of d.querySelectorAll('.folha svg')) await svgParaCanvas(s);

      const pdf = new root.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true });
      pdf.setProperties({ title: nome, author: 'Lápis · astrologia da alma', creator: 'Lápis' });
      if (pdf.setLanguage) pdf.setLanguage('pt-BR');
      for (let i = 0; i < folhas.length; i++) {
        if (aviso) aviso(i + 1, folhas.length);
        for (const f of folhas) f.style.display = f === folhas[i] ? '' : 'none';
        const cv = await root.html2canvas(folhas[i], { scale: ESCALA, backgroundColor: '#ffffff', width: LARG, height: ALT, windowWidth: LARG, windowHeight: ALT, scrollX: 0, scrollY: 0, logging: false });
        if (i) pdf.addPage();
        pdf.addImage(cv.toDataURL('image/jpeg', .92), 'JPEG', 0, 0, 210, 297);
        cv.width = cv.height = 0; // devolve a memória (o Safari do iPhone tem pouco espaço para imagens)
      }
      return pdf.output('blob');
    } finally { fr.remove(); }
  }

  async function baixar(rel, arquivo, aviso) {
    const nome = arquivo.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim();
    const blob = await montar(rel, nome, aviso);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  root.LapisPdf = { baixar, montar };
})(window);
