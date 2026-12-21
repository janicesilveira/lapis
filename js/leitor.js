/* Lápis — leitura em voz alta do relatório (Web Speech API, no próprio aparelho).
   Play, pausa, avançar e voltar trecho, velocidade, e tocar em qualquer parágrafo para ouvir dali. */
(function (root) {
  const synth = root.speechSynthesis;
  const ok = !!(synth && root.SpeechSynthesisUtterance);
  const SEL = 'h1, h2, h3, p, li, blockquote, figcaption, dt, dd';
  const SKIP = '.dock, .leitor, .acc-next, .postab, .viewtog, .endbar, .btns, svg, button, .big3, .wb-wheel, .tl-svg, .ch-pick, #ch-man, .meta';
  let blocks = [], idx = 0, parts = [], pi = 0, playing = false, rate = 1, voice = null, ui = null, rel = null, token = 0;

  function pickVoice() {
    const vs = synth.getVoices().filter(v => /^pt/i.test(v.lang));
    const br = vs.filter(v => /pt[-_]BR/i.test(v.lang));
    const pref = [/Francisca|Thalita|Antonio.*Online|Natural/i, /Google/i, /Luciana|Felipe/i];
    for (const re of pref) { const v = br.find(x => re.test(x.name)); if (v) return v; }
    return br[0] || vs[0] || null;
  }
  if (ok) { voice = pickVoice(); synth.onvoiceschanged = () => { voice = pickVoice(); }; root.addEventListener('pagehide', () => synth.cancel()); }

  /* Texto falado: sem glifos, com as siglas por extenso. */
  function falar(t) {
    return t.replace(/(\d+)°(\d+)'/g, '$1 graus e $2 minutos').replace(/(\d+)°/g, '$1 graus')
      .replace(/\bAC\b/g, 'Ascendente').replace(/\bMC\b/g, 'Meio do Céu').replace(/\bDC\b/g, 'Descendente').replace(/\bFC\b/g, 'Fundo do Céu')
      .replace(/(\d{1,2})\/(\d{4})/g, '$1 de $2').replace(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\/(\d{4})/g, (m, a, y) => ({ jan: 'janeiro', fev: 'fevereiro', mar: 'março', abr: 'abril', mai: 'maio', jun: 'junho', jul: 'julho', ago: 'agosto', set: 'setembro', out: 'outubro', nov: 'novembro', dez: 'dezembro' })[a] + ' de ' + y)
      .replace(/[\u2600-\u27BF\u2B00-\u2BFF\uFE0E\uFE0F●◐☌›⇩✦]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function trechos(t) {
    const out = [];
    for (const s of t.match(/[^.!?;:]+[.!?;:]*\s*/g) || [t]) {
      if (out.length && (out[out.length - 1] + s).length < 180) out[out.length - 1] += s; else out.push(s);
    }
    return out.map(s => s.trim()).filter(s => /[a-zà-ú0-9]/i.test(s));
  }
  function coletar() {
    const all = [...rel.querySelectorAll(SEL)].filter(el => !el.closest(SKIP) && !el.closest('.hidden'));
    return all.filter(el => !all.some(o => o !== el && o.contains(el)) && falar(el.textContent || '').length > 1);
  }

  function marcar() {
    for (const x of rel.querySelectorAll('.lendo')) x.classList.remove('lendo');
    const el = blocks[idx]; if (!el) return;
    const d = el.closest('details'); if (d && !d.open) d.open = true;
    el.classList.add('lendo');
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 170) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const sec = el.closest('details'); const t = sec && sec.querySelector('.acc-t');
    ui.querySelector('.lt-s').textContent = t ? t.textContent : 'Início';
  }
  function falarAtual() {
    const my = ++token;
    if (!blocks[idx]) { parar(); return; }
    if (!parts.length) { parts = trechos(falar(blocks[idx].innerText || blocks[idx].textContent)); pi = 0; marcar(); }
    if (pi >= parts.length) { idx++; parts = []; falarAtual(); return; }
    const u = new SpeechSynthesisUtterance(parts[pi]);
    u.lang = 'pt-BR'; if (voice) u.voice = voice; u.rate = rate;
    const isH = /^H[1-3]$/.test(blocks[idx].tagName);
    u.onend = () => { if (my !== token || !playing) return; pi++; setTimeout(() => { if (my === token && playing) falarAtual(); }, isH ? 350 : 60); };
    u.onerror = e => { if (my !== token) return; if (e.error === 'interrupted' || e.error === 'canceled') return; pi++; falarAtual(); };
    synth.speak(u);
  }
  function tocar() { if (!blocks.length) blocks = coletar(); playing = true; synth.cancel(); falarAtual(); estado(); }
  function pausar() { playing = false; token++; synth.cancel(); estado(); }
  function parar() { pausar(); for (const x of rel.querySelectorAll('.lendo')) x.classList.remove('lendo'); ui.classList.add('hidden'); rel.classList.remove('leitor-on'); }
  function ir(n) { idx = Math.max(0, Math.min(blocks.length - 1, n)); parts = []; if (playing) tocar(); else { marcar(); } }
  function estado() {
    const b = ui.querySelector('.lt-pp');
    b.innerHTML = playing ? '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7Z" fill="currentColor"/></svg>';
    b.setAttribute('aria-label', playing ? 'Pausar' : 'Continuar');
  }
  /* Começa do primeiro bloco visível na tela. */
  function doTopo() {
    blocks = coletar();
    const i = blocks.findIndex(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > 80; });
    return i < 0 ? 0 : i;
  }

  function attach(r) {
    if (!ok) return;
    rel = r;
    const dock = rel.querySelector('.dock');
    if (dock && !dock.querySelector('[data-act=ouvir]')) dock.insertAdjacentHTML('afterbegin', '<button class="ghost ouvir" type="button" data-act="ouvir" aria-label="Ouvir o relatório"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Ouvir</span></button>');
    rel.insertAdjacentHTML('beforeend', `<div class="leitor hidden" role="region" aria-label="Leitura em voz alta">
 <div class="lt-info"><b>Ouvindo</b> <span class="lt-s"></span><small>Toque em qualquer parágrafo para ouvir dali.</small></div>
 <div class="lt-btns">
  <button type="button" class="lt-prev" aria-label="Voltar um trecho"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM19 5 9 12l10 7Z" fill="currentColor"/></svg></button>
  <button type="button" class="lt-pp" aria-label="Pausar"></button>
  <button type="button" class="lt-next" aria-label="Avançar um trecho"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5l10 7-10 7Z" fill="currentColor"/></svg></button>
  <button type="button" class="lt-vel" aria-label="Velocidade">1×</button>
  <button type="button" class="lt-x" aria-label="Fechar a leitura">×</button>
 </div></div>`);
    ui = rel.querySelector('.leitor');
    const abrir = () => { ui.classList.remove('hidden'); rel.classList.add('leitor-on'); idx = doTopo(); parts = []; tocar(); };
    rel.querySelector('[data-act=ouvir]').onclick = () => { if (ui.classList.contains('hidden')) abrir(); else if (playing) pausar(); else tocar(); };
    ui.querySelector('.lt-pp').onclick = () => playing ? pausar() : tocar();
    ui.querySelector('.lt-prev').onclick = () => ir(idx - 1);
    ui.querySelector('.lt-next').onclick = () => ir(idx + 1);
    ui.querySelector('.lt-x').onclick = parar;
    ui.querySelector('.lt-vel').onclick = e => { const v = [1, 1.25, 1.5, 0.85]; rate = v[(v.indexOf(rate) + 1) % v.length]; e.currentTarget.textContent = String(rate).replace('.', ',') + '×'; if (playing) { parts = parts.slice(pi); pi = 0; tocar(); } };
    // tocar num parágrafo: ouvir a partir dali
    blocks = []; idx = 0; parts = []; playing = false;
    if (rel._lt) return; rel._lt = true;
    rel.addEventListener('click', e => {
      if (!rel.classList.contains('leitor-on') || e.target.closest('button, a, summary, input, select, .leitor, .dock, svg')) return;
      const el = e.target.closest(SEL); if (!el) return;
      blocks = coletar(); let i = blocks.indexOf(el);
      if (i < 0) i = blocks.findIndex(b => b.contains(el) || el.contains(b));
      if (i >= 0) { idx = i; parts = []; tocar(); }
    });
  }
  function stop() { if (ok) { token++; playing = false; synth.cancel(); } }

  root.LapisLeitor = { attach, stop, ok };
})(window);
