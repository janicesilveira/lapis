/* Lápis — "O Lápis em números": contagem anônima e pública, com o GoatCounter (sem cookies).
   Enviamos só três coisas: que houve uma visita, o país aproximado (pelo fuso do aparelho) e o tipo de leitura feita.
   Nunca enviamos nome, data, hora ou cidade de nascimento. Quem clicou em "Recusar" não é contado.
   O GoatCounter conta uma vez por pessoa a mesma leitura repetida em poucas horas. */
(function (root) {
  const CODE = 'lapis-astrologia';  // código da conta, ex.: 'lapis-astrologia' para https://lapis-astrologia.goatcounter.com
  const BASE = `https://${CODE}.goatcounter.com`;
  const LEITURAS = { alma: 'Mapa da Alma', sol: 'Onde passar o aniversário', ano: 'Ano pessoal', semana: 'Influências da semana', ciclos: 'Ciclos da vida', vocacao: 'Vocação da Alma', kids: 'Astro Kids', par: 'Encontro de almas' };
  /* País pelo fuso horário. O que não estiver aqui entra como "outros". */
  const PAISES = {
    BR: ['Brasil', /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Araguaina|Belem|Santarem|Manaus|Porto_Velho|Boa_Vista|Cuiaba|Campo_Grande|Rio_Branco|Eirunepe|Noronha|Porto_Acre)|Brazil\/.+)$/],
    UY: ['Uruguai', /^America\/Montevideo$/],
    AR: ['Argentina', /^America\/(Argentina\/.+|Buenos_Aires|Cordoba|Mendoza|Rosario|Jujuy|Catamarca)$/],
    PY: ['Paraguai', /^America\/Asuncion$/],
    CL: ['Chile', /^(America\/(Santiago|Punta_Arenas|Coyhaique)|Pacific\/Easter)$/],
    PT: ['Portugal', /^(Europe\/Lisbon|Atlantic\/(Madeira|Azores)|Portugal)$/],
    ES: ['Espanha', /^(Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/],
    IT: ['Itália', /^Europe\/Rome$/],
    FR: ['França', /^Europe\/Paris$/],
    DE: ['Alemanha', /^Europe\/(Berlin|Busingen)$/],
    GB: ['Reino Unido', /^Europe\/(London|Belfast)$/],
    US: ['Estados Unidos', /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Boise|Anchorage|Indiana\/.+|Kentucky\/.+|Indianapolis|Louisville)|Pacific\/Honolulu|US\/.+)$/],
    outros: ['outros países', null]
  };

  function pais() {
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { }
    for (const k in PAISES) if (PAISES[k][1] && PAISES[k][1].test(tz)) return k;
    return 'outros';
  }
  const recusou = () => { try { return localStorage.getItem('lapis-consent') === 'nao'; } catch { return false; } };
  const local = /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:';

  function contar(evento, titulo) {
    if (!CODE || local || recusou()) return;
    const q = new URLSearchParams({ p: evento, t: titulo, e: 'true', rnd: Math.random().toString(36).slice(2, 8) });
    if (navigator.webdriver) q.set('b', '153');
    const url = BASE + '/count?' + q;
    if (!navigator.sendBeacon || !navigator.sendBeacon(url)) new Image().src = url;
  }
  const leitura = kind => { if (LEITURAS[kind]) contar('leitura-' + kind, 'Leitura: ' + LEITURAS[kind]); };

  /* 404 quer dizer "ainda ninguém"; qualquer outro erro esconde a seção. */
  async function ler(evento) {
    const r = await fetch(`${BASE}/counter/${encodeURIComponent(evento)}.json`);
    if (r.status === 404) return 0;
    if (!r.ok) throw new Error('contador ' + r.status);
    return +String((await r.json()).count).replace(/\D/g, '') || 0;
  }
  const fmt = n => n.toLocaleString('pt-BR');
  const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];

  async function mostrar() {
    const sec = document.getElementById('numeros');
    if (!CODE || !sec) return;
    try {
      const ks = Object.keys(LEITURAS), ps = Object.keys(PAISES);
      const [visitas, ls, cs] = await Promise.all([
        ler('visita'),
        Promise.all(ks.map(k => ler('leitura-' + k))),
        Promise.all(ps.map(k => ler('pais-' + k)))
      ]);
      const mapas = ls.reduce((a, b) => a + b, 0);
      if (!visitas || !mapas) return;
      const lidas = ks.map((k, i) => [LEITURAS[k], ls[i]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
      const paises = ps.map((k, i) => [PAISES[k][0], cs[i], k]).filter(x => x[1]).sort((a, b) => (a[2] === 'outros') - (b[2] === 'outros') || b[1] - a[1]);
      document.getElementById('num-visitas').textContent = fmt(visitas);
      document.getElementById('num-mapas').textContent = fmt(mapas);
      const nomeados = paises.filter(x => x[2] !== 'outros').length;
      document.getElementById('num-paises').textContent = fmt(nomeados || paises.length);
      document.getElementById('num-paises-t').textContent = (nomeados || paises.length) === 1 ? 'país de onde as pessoas consultam' : 'países de onde as pessoas consultam';
      const max = lidas[0][1];
      document.getElementById('num-lidas').innerHTML = lidas.map(([n, v]) => `<li><span>${n}</span><i aria-hidden="true"><em style="width:${Math.max(3, v / max * 100)}%"></em></i><b>${fmt(v)}</b></li>`).join('');
      document.getElementById('num-onde').textContent = lista(paises.map(([n, v]) => `${n} (${fmt(v)})`));
      document.getElementById('num-onde-p').hidden = !paises.length;
      sec.hidden = false;
    } catch (e) { console.warn('Números indisponíveis agora:', e.message); }
  }

  function iniciar() { contar('visita', 'Visita'); const p = pais(); contar('pais-' + p, 'País: ' + PAISES[p][0]); mostrar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  root.LapisNumeros = { leitura };
})(window);
