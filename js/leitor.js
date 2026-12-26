/* DESLIGADO em 26/12/2026: o index.html não carrega este arquivo. Guardado para quando houver uma voz melhor.
   Para religar, voltar a carregá-lo antes de js/pdf.js; o app.js já o procura.
   Lápis — leitura em voz alta do relatório (Web Speech API, no próprio aparelho).
   Play, pausa, avançar e voltar trecho, velocidade, e tocar em qualquer parágrafo para ouvir dali. */
(function (root) {
  const synth = root.speechSynthesis;
  const ok = !!(synth && root.SpeechSynthesisUtterance);
  const SEL = 'h1, h2, h3, p, li, blockquote, figcaption, dt, dd';
  const SKIP = '.mais, .dock, .leitor, .acc-next, .postab, .viewtog, .endbar, .btns, svg, button, .big3, .wb-wheel, .tl-svg, .ch-pick, #ch-man, .meta';
  let blocks = [], idx = 0, parts = [], pi = 0, playing = false, rate = 1, voice = null, ui = null, rel = null, token = 0, ouvida = '', ouviu = false;

  /* Vozes em português, das mais humanas para as mais robóticas. */
  const nota = v => (/natural|neural|online|premium|enhanced|aprimorad|plus/i.test(v.name) ? 50 : 0) + (/Francisca|Thalita|Antonio|Luciana|Fernanda|Felipe|Google/i.test(v.name) ? 20 : 0) + (/pt[-_]BR/i.test(v.lang) ? 10 : 0) - (/compact|espeak|eloquence|Grandma|Grandpa|Rocko|Shelley|Sandy|Reed|Flo|Eddy/i.test(v.name) ? 40 : 0);
  function vozes() { return synth.getVoices().filter(v => /^pt/i.test(v.lang)).sort((a, b) => nota(b) - nota(a)); }
  function pickVoice() {
    const vs = vozes(); let salva = null; try { salva = localStorage.getItem('lapis-voz'); } catch { }
    return vs.find(v => v.name === salva) || vs[0] || null;
  }
  const nomeVoz = v => v ? v.name.replace(/Microsoft |Google |\(.*?\)| Online| - .*$/g, '').replace(/português do Brasil|Portuguese \(Brazil\)/i, 'Brasil').trim() : 'padrão';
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
      if (out.length && (out[out.length - 1] + s).length < 220) out[out.length - 1] += s; else out.push(s);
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
    for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; // a parte e, dentro dela, o mês
    el.classList.add('lendo');
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 170) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const sec = el.closest('details.acc'); const t = sec && sec.querySelector('.acc-t');
    ui.querySelector('.lt-s').textContent = t ? t.textContent : 'Início';
    const sid = sec ? sec.id.replace('acc-', '') : 'inicio';
    if (sid !== ouvida && window.LapisMedida) { ouvida = sid; LapisMedida.track('trecho_ouvido', { secao: sid }); }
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
  function tocar() { if (!blocks.length) blocks = coletar(); if (!ouviu && window.LapisMedida) { ouviu = true; LapisMedida.track('ouvir'); } playing = true; synth.cancel(); falarAtual(); estado(); }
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
    rel = r; ouvida = ''; ouviu = false;
    const dock = rel.querySelector('.dock');
    if (dock && !dock.querySelector('[data-act=ouvir]')) dock.insertAdjacentHTML('afterbegin', '<button class="ghost ouvir" type="button" data-act="ouvir" aria-label="Ouvir o relatório"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Ouvir</span></button>');
    rel.insertAdjacentHTML('beforeend', `<div class="leitor hidden" role="region" aria-label="Leitura em voz alta">
 <div class="lt-info"><b>Ouvindo</b> <span class="lt-s"></span><small>Toque em qualquer parágrafo para ouvir dali.</small></div>
 <div class="lt-btns">
  <button type="button" class="lt-prev" aria-label="Voltar um trecho"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM19 5 9 12l10 7Z" fill="currentColor"/></svg></button>
  <button type="button" class="lt-pp" aria-label="Pausar"></button>
  <button type="button" class="lt-next" aria-label="Avançar um trecho"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5l10 7-10 7Z" fill="currentColor"/></svg></button>
  <button type="button" class="lt-vel" aria-label="Velocidade">1×</button>
  <button type="button" class="lt-voz" aria-label="Trocar a voz" title="Trocar a voz"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
  <button type="button" class="lt-x" aria-label="Fechar a leitura">×</button>
 </div></div>`);
    ui = rel.querySelector('.leitor');
    const abrir = () => { dica(false); ui.classList.remove('hidden'); rel.classList.add('leitor-on'); idx = doTopo(); parts = []; tocar(); };
    rel.querySelector('[data-act=ouvir]').onclick = () => { if (ui.classList.contains('hidden')) abrir(); else if (playing) pausar(); else tocar(); };
    ui.querySelector('.lt-pp').onclick = () => playing ? pausar() : tocar();
    ui.querySelector('.lt-prev').onclick = () => ir(idx - 1);
    ui.querySelector('.lt-next').onclick = () => ir(idx + 1);
    ui.querySelector('.lt-x').onclick = parar;
    ui.querySelector('.lt-voz').onclick = () => {
      const vs = vozes(); if (vs.length < 2) { aviso('Este aparelho tem só uma voz em português.'); return; }
      voice = vs[(vs.indexOf(voice) + 1) % vs.length]; try { localStorage.setItem('lapis-voz', voice.name); } catch { }
      aviso('Voz: ' + nomeVoz(voice)); if (playing) { parts = parts.slice(pi); pi = 0; tocar(); }
    };
    // ouvir uma seção inteira
    for (const d of rel.querySelectorAll('details.acc')) {
      const sec = d.querySelector('section'); if (!sec || sec.querySelector('.ouvir-sec')) continue;
      sec.querySelector('.in').insertAdjacentHTML('afterbegin', '<button type="button" class="ouvir-sec"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7Z" fill="currentColor"/></svg>Ouvir esta parte</button>');
      sec.querySelector('.ouvir-sec').onclick = () => {
        ui.classList.remove('hidden'); rel.classList.add('leitor-on'); blocks = coletar();
        const i = blocks.findIndex(b => sec.contains(b)); idx = i < 0 ? 0 : i; parts = []; tocar(); dica(false);
      };
    }
    // dica visual na primeira vez
    let vista = false; try { vista = localStorage.getItem('lapis-dica-ouvir') === '1'; } catch { }
    if (!vista) {
      // só aparece quando a pessoa já passou do resumo e chegou à primeira parte
      const alvo = rel.querySelector('details.acc'), dona = rel.querySelector('.dock');
      if (alvo && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(es => {
          if (!dona.isConnected) { obs.disconnect(); return; }
          if (!es.some(e => e.isIntersecting)) return;
          obs.disconnect(); if (ui.classList.contains('hidden')) dica(true);
        }, { rootMargin: '0px 0px -60% 0px' });
        obs.observe(alvo);
      } else dica(true);
    }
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
  function aviso(t) { const a = ui.querySelector('.lt-s'); const old = a.textContent; a.textContent = t; setTimeout(() => { if (a.textContent === t) marcarTitulo(); }, 2500); }
  function marcarTitulo() { const el = blocks[idx]; const d = el && el.closest('details.acc'); const t = d && d.querySelector('.acc-t'); ui.querySelector('.lt-s').textContent = t ? t.textContent : 'Início'; }
  function dica(on) {
    let c = rel.querySelector('.ouvir-dica');
    if (!on) { if (c) c.remove(); try { localStorage.setItem('lapis-dica-ouvir', '1'); } catch { } return; }
    if (c) return;
    rel.insertAdjacentHTML('beforeend', `<div class="ouvir-dica" role="note"><b>Novo: ouça a sua leitura</b>
 <ol><li><span class="od-n">1</span><span>Toque em <span class="od-b"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/></svg> Ouvir</span>, aqui embaixo.</span></li>
 <li><span class="od-n">2</span><span>Quer ouvir outro trecho? <b>Toque no parágrafo</b>, e a leitura segue dali.</span></li>
 <li><span class="od-n">3</span><span>Em cada parte há o botão <span class="od-b"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7Z" fill="currentColor"/></svg> Ouvir esta parte</span>.</span></li></ol>
 <button type="button" class="od-ok">Entendi</button></div>`);
    rel.querySelector('.od-ok').onclick = () => dica(false);
  }
  function stop() { if (ok) { token++; playing = false; synth.cancel(); } }

  root.LapisLeitor = { attach, stop, ok };
})(window);
