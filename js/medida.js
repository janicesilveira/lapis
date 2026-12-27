/* Lápis — estatísticas de uso com consentimento (LGPD).
   Google Analytics 4 e Microsoft Clarity só carregam depois que a pessoa aceita.
   Nunca enviamos nome, data, hora ou cidade de nascimento: só o tipo de leitura e as seções. */
(function (root) {
  const GA_ID = 'G-H39K6BEBG1';       // ex.: 'G-ABC123XYZ'  (Google Analytics)
  const CLARITY_ID = '';  // ex.: 'abcd1234ef'   (Microsoft Clarity)
  const KEY = 'lapis-consent';
  const ativo = !!(GA_ID || CLARITY_ID);
  let ok = false, fila = [];

  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch { } };

  function carregar() {
    if (ok) return; ok = true;
    if (GA_ID) {
      const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
      root.dataLayer = root.dataLayer || []; root.gtag = function () { root.dataLayer.push(arguments); };
      root.gtag('js', new Date()); root.gtag('config', GA_ID, { anonymize_ip: true });
    }
    if (CLARITY_ID) {
      (function (c, l, a, r, i) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; const t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; const y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(root, document, 'clarity', 'script', CLARITY_ID);
      root.clarity('consent');
    }
    for (const [n, p] of fila) track(n, p); fila = [];
  }

  /* Evento: nome curto e parâmetros sem dados pessoais. */
  function track(nome, params = {}) {
    if (!ativo) return;
    if (produto && !params.produto) params = Object.assign({ produto }, params);
    if (!ok) { if (get() !== 'nao') fila.push([nome, params]); if (fila.length > 50) fila.shift(); return; }
    if (GA_ID && root.gtag) root.gtag('event', nome, params);
    if (CLARITY_ID && root.clarity) { root.clarity('event', nome); if (params.produto) root.clarity('set', 'produto', params.produto); }
  }

  function banner() {
    if (document.getElementById('consent')) return;
    document.body.insertAdjacentHTML('beforeend', `<div class="consent" id="consent" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
 <p><b>Podemos contar as visitas?</b> Usamos cookies ${[GA_ID && 'do Google Analytics', CLARITY_ID && 'do Microsoft Clarity'].filter(Boolean).join(' e ')} para saber quais leituras são mais lidas. Os seus dados de nascimento nunca saem do seu aparelho.</p>
 <div class="consent-b"><button type="button" class="cta" data-c="sim">Aceitar</button><button type="button" class="ghost" data-c="nao">Recusar</button></div>
</div>`);
    document.getElementById('consent').onclick = e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      set(b.dataset.c); document.getElementById('consent').remove();
      if (b.dataset.c === 'sim') carregar(); else { fila = []; if (ok) location.reload(); }
    };
  }

  function iniciar() {
    if (!ativo) return;
    const c = get();
    if (c === 'sim') carregar(); else if (c !== 'nao') banner();
    const link = document.getElementById('privacidade');
    if (link) { link.hidden = false; link.onclick = e => { e.preventDefault(); try { localStorage.removeItem(KEY); } catch { } banner(); }; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  /* Tempo de leitura por seção: conta enquanto a seção está aberta e visível na tela. */
  let obs = null, tempos = {}, vis = {}, produto = '';
  function relatorio(rel, kind, repetida) {
    enviarTempos();
    produto = kind; tempos = {}; vis = {};
    if (!repetida) track('leitura_' + kind, { produto: kind }); // reabrir a mesma leitura não conta de novo
    if (!repetida && root.LapisNumeros) root.LapisNumeros.leitura(kind);
    if (obs) obs.disconnect();
    if (!('IntersectionObserver' in root)) return;
    obs = new IntersectionObserver(es => { const t = performance.now(); for (const e of es) { const id = e.target.id; if (e.isIntersecting) vis[id] = t; else if (vis[id]) { tempos[id] = (tempos[id] || 0) + (t - vis[id]); delete vis[id]; } } }, { rootMargin: '-45% 0px -45% 0px' });
    for (const sec of rel.querySelectorAll('details.acc > section[id]')) obs.observe(sec);
    const t0 = performance.now();
    for (const d of rel.querySelectorAll('details.acc')) d.addEventListener('toggle', () => { if (d.open && performance.now() - t0 > 500) track('secao_aberta', { produto: kind, secao: d.id.replace('acc-', '') }); });
  }
  function enviarTempos() {
    if (!produto) return;
    const t = performance.now();
    for (const id in vis) { tempos[id] = (tempos[id] || 0) + (t - vis[id]); vis[id] = t; }
    for (const id in tempos) { const s = Math.round(tempos[id] / 1000); if (s >= 5) track('tempo_secao', { produto, secao: id, segundos: s, value: s }); }
    tempos = {};
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') enviarTempos(); });

  root.LapisMedida = { track, relatorio, enviarTempos, ativo };
})(window);
