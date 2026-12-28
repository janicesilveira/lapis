// Confere os PDFs das 8 leituras: todo o texto da tela está nas folhas e nada passa da margem.
// Uso: python3 -m http.server 8765 (na raiz do site) e, em outro terminal:
//   node ferramentas/conferir-pdf.js [pasta de saída] [largura da tela] [semhora]
const { chromium } = require('playwright');
const fs = require('fs');
const [saida = '/tmp/pdfs', largura = '1200', semhora = ''] = process.argv.slice(2);
const LEITURAS = ['sol', 'alma', 'ano', 'semana', 'vocacao', 'kids', 'par', 'ciclos'].filter(k => !semhora || !['sol', 'vocacao'].includes(k)); // estas duas exigem a hora
(async () => {
  fs.mkdirSync(saida, { recursive: true });
  const br = await chromium.launch(); let falhas = 0;
  await Promise.all(LEITURAS.map(async kind => {
    const ctx = await br.newContext({ viewport: { width: +largura, height: 900 }, acceptDownloads: true });
    const pg = await ctx.newPage(); const erros = [];
    pg.on('pageerror', e => erros.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/net::|Failed to load/.test(m.text())) erros.push(m.text()); });
    await pg.goto('http://localhost:8765/');
    await pg.evaluate(k => LapisUI.startForm(k), kind);
    const cidade = async (id, n) => { await pg.fill(id, n); await pg.waitForSelector(id + '-list li'); await pg.press(id, 'Enter'); };
    const data = async (id, iso) => { const [y, m, d] = iso.split('-').map(Number); await pg.fill(id + '-dia', String(d)); await pg.selectOption(id + '-mes', String(m)); await pg.fill(id + '-ano', String(y)); };
    for (let i = 0; i < 12; i++) {
      const q = await pg.$eval('.q:not(.hidden)', e => e.dataset.q);
      if (q === 'nome') await pg.fill('#nome', 'Maria Conceição');
      if (q === 'data') await data('#data', kind === 'kids' ? '2019-05-14' : '1983-03-23');
      if (q === 'hora') { if (semhora) await pg.check('#semhora'); else await pg.fill('#hora', '07:00'); }
      if (q === 'cidade') await cidade('#cidade', 'Porto Alegre');
      if (q === 'outro') { await pg.fill('#nome2', 'João'); await data('#data2', '1974-12-29'); if (semhora) await pg.check('#semhora2'); else await pg.fill('#hora2', '04:20'); await cidade('#cidade2', 'São Paulo'); }
      await pg.evaluate(() => document.querySelector('#next').click());
      if (q === 'revisao') break;
    }
    await pg.waitForSelector('#v-rel:not(.hidden)', { timeout: 30000 }); await pg.waitForTimeout(400);
    // guarda o que há em cada folha no momento em que ela vira imagem
    await pg.evaluate(async () => {
      window.__folhas = [];
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/vendor/html2canvas.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
      const h = window.html2canvas;
      Object.defineProperty(window, 'html2canvas', { configurable: true, set() {}, get: () => (el, o) => {
        const c = el.querySelector('.folha-c'), r = c.getBoundingClientRect(); const fora = [];
        for (const e of c.querySelectorAll('*')) { const b = e.getBoundingClientRect(); if (b.width && !e.closest('.rhero') && (b.bottom > r.bottom + 1.5 || b.right > r.right + 1.5)) fora.push(e.tagName + '.' + e.className); }
        window.__folhas.push({ texto: c.textContent, uso: Math.round((Math.max(...[...c.querySelectorAll('*')].map(e => e.getBoundingClientRect().bottom)) - r.top) / r.height * 100), fora: fora.slice(0, 3) });
        return h(el, o);
      } });
    });
    const [dl] = await Promise.all([pg.waitForEvent('download', { timeout: 60000 }), pg.evaluate(() => document.querySelector('#v-rel [data-act=pdf]').click())]);
    await dl.saveAs(`${saida}/${kind}.pdf`);
    const r = await pg.evaluate(() => {
      const junto = s => s.replace(/\s+/g, '');
      const tudo = junto(window.__folhas.map(f => f.texto).join(''));
      const faltam = [];
      for (const e of document.querySelectorAll('#v-rel > header :is(h1,p), #v-rel .summary p, #v-rel section:not(.endbar):not(#metodo) :is(p,li,h2,h3,td,figcaption,blockquote)')) {
        if (e.closest('.postab,.noprint,.ch-pick,#ch-man,.acc-next') || e.matches('.wheelbox > .meta')) continue;
        const c = e.cloneNode(true); c.querySelectorAll('.noprint,.ouvir-sec,svg').forEach(x => x.remove());
        const t = junto(c.textContent); if (t && !tudo.includes(t)) faltam.push(c.textContent.trim().slice(0, 70));
      }
      return { faltam, folhas: window.__folhas.map(f => f.uso), fora: window.__folhas.flatMap(f => f.fora) };
    });
    const ok = !r.faltam.length && !r.fora.length && !erros.length; if (!ok) falhas++;
    console.log(ok ? 'ok   ' : 'FALHA', kind.padEnd(8), `${r.folhas.length} folhas, ocupação % ${r.folhas.join(' ')}`, ok ? '' : JSON.stringify({ faltam: r.faltam, fora: r.fora, erros }));
    await ctx.close();
  }));
  await br.close(); process.exit(falhas ? 1 : 0);
})();
