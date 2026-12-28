/* Lápis — interface. */
{
const L = window.LapisAstro, RS = window.LapisRS, C = window.LapisChart, TR = window.LapisTextosRS, TA = window.LapisTextosAlma;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’`-]/g, '').toLowerCase();
const regionNames = (() => { try { return new Intl.DisplayNames(['pt-BR'], { type: 'region' }); } catch { return { of: x => x }; } })();
const pad = n => String(n).padStart(2, '0');

let CITIES = [], CANDS = [];
const state = { kind: 'sol', i: 0, birthCity: null, homeCity: null, intencao: null, momento: null, last: null };
const STORE = 'lapis.v1';

/* ---------- dados ---------- */
/* Países em guerra ou com alerta geral de "não viajar" (lista de 2026 do Departamento de Estado dos EUA; rever uma vez por ano).
   As leituras não convidam ninguém a ir até lá; quem digita uma cidade desses países continua vendo a nota dela. */
const SEM_CONVITE = new Set(['AF', 'BF', 'BY', 'CF', 'HT', 'IQ', 'IR', 'KP', 'LB', 'LY', 'ML', 'MM', 'NE', 'PS', 'RU', 'SD', 'SO', 'SS', 'SY', 'UA', 'VE', 'YE']);
const ready = Promise.all([
  fetch('data/cities.json?v=3').then(r => r.json()),
  fetch('data/chiron.json').then(r => r.json())
]).then(([cities, chiron]) => {
  L.setChironTable(chiron);
  CITIES = cities.cities.map(c => {
    const br = !!(c[5] & 2);
    return { name: c[0], region: c[1], lat: c[2], lon: c[3], tz: cities.zones[c[4]], cand: !!(c[5] & 1), br, key: fold(c[0]), label: br ? c[1] : regionNames.of(c[1]) || c[1] };
  });
  CANDS = CITIES.filter(c => c.cand && (c.br || !SEM_CONVITE.has(c.region)));
});

/* ---------- céu estrelado ---------- */
function stars(cv) {
  const draw = () => {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    cv.width = w * d; cv.height = h * d;
    const g = cv.getContext('2d'); g.scale(d, d);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const n = Math.round(w * h / 2600);
    for (let i = 0; i < n; i++) {
      const r = rnd() < .92 ? rnd() * .9 + .2 : rnd() * 1.4 + .9;
      g.globalAlpha = .25 + rnd() * .7; g.fillStyle = rnd() < .12 ? '#ffe3a1' : '#ffffff';
      g.beginPath(); g.arc(rnd() * w, rnd() * h, r, 0, 7); g.fill();
    }
  };
  draw(); new ResizeObserver(draw).observe(cv);
}

/* ---------- vistas ---------- */
function show(id) {
  if (window.LapisLeitor) window.LapisLeitor.stop();
  if (id !== 'v-rel' && window.LapisMedida) LapisMedida.enviarTempos();
  for (const v of ['v-inicio', 'v-form', 'v-wait', 'v-rel']) $('#' + v).classList.toggle('hidden', v !== id);
  $('#btn-new').classList.toggle('hidden', id === 'v-inicio');
  $('#btn-start-top').classList.toggle('hidden', id !== 'v-inicio');
  $('#topnav').classList.toggle('hidden', id !== 'v-inicio');
  window.scrollTo({ top: 0, behavior: 'instant' });
  for (const cv of $$('#' + id + ' canvas.stars')) stars(cv);
}
const nowP = L.planets(new Date());
const nowH = L.houses(new Date(), -23.55, -46.63);
/* ornamentos do zodíaco */
{
  const vs = C.vs, SG = C.SG, NOMS = L.SIGNS;
  const ring = (R, r1, fs) => {
    let g = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 + 15 - 90) * Math.PI / 180, b = (i * 30 - 90) * Math.PI / 180;
      g += `<text x="${(Math.cos(a) * r1).toFixed(1)}" y="${(Math.sin(a) * r1).toFixed(1)}" font-size="${fs}" text-anchor="middle" dominant-baseline="central" stroke="none">${vs(SG[i])}</text>`;
      g += `<line x1="${(Math.cos(b) * (R - 2 * fs)).toFixed(1)}" y1="${(Math.sin(b) * (R - 2 * fs)).toFixed(1)}" x2="${(Math.cos(b) * R).toFixed(1)}" y2="${(Math.sin(b) * R).toFixed(1)}" stroke-width="1"/>`;
    }
    return g;
  };
  $('#zring').innerHTML = `<svg viewBox="-300 -300 600 600"><g fill="none" stroke="currentColor"><circle r="296" stroke-width="1.2"/><circle r="244" stroke-width="1"/><circle r="236" stroke-width=".6" stroke-dasharray="2 6"/><circle r="160" stroke-width=".6"/></g><g fill="currentColor" stroke="currentColor">${ring(296, 270, 28)}</g></svg>`;
  const star = (x, y, r, op) => `<path d="M${x} ${y - r}L${x + r * .27} ${y - r * .27}L${x + r} ${y}L${x + r * .27} ${y + r * .27}L${x} ${y + r}L${x - r * .27} ${y + r * .27}L${x - r} ${y}L${x - r * .27} ${y - r * .27}Z" fill="#ffd56a" opacity="${op}"/>`;
  const frame = col => `<circle r="96" fill="none" stroke="${col}" stroke-width="1.5"/><circle r="74" fill="none" stroke="${col}" stroke-width=".8" stroke-dasharray="1 4"/><g fill="${col}" stroke="${col}">${ring(96, 85, 14)}</g>`;
  const art = kind => kind === 'sol'
    ? `<svg viewBox="-100 -100 200 200"><defs><radialGradient id="gs"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#e0a92a"/></radialGradient></defs>${frame('#d9a521')}${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r2 = i % 2 ? 54 : 64; return `<line x1="${(Math.cos(a) * 34).toFixed(1)}" y1="${(Math.sin(a) * 34).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2).toFixed(1)}" stroke="#ffd56a" stroke-width="${i % 2 ? 1.5 : 2.6}" stroke-linecap="round"/>`; }).join('')}<circle r="27" fill="url(#gs)"/><circle r="5" fill="#8a6410"/></svg>`
    : `<svg viewBox="-100 -100 200 200"><defs><mask id="mm"><rect x="-100" y="-100" width="200" height="200" fill="#fff"/><circle cx="20" cy="-12" r="40" fill="#000"/></mask></defs>${frame('#b9adff')}<circle r="48" fill="#ece8ff" mask="url(#mm)"/>${star(30, -38, 7, .9)}${star(44, 18, 5, .7)}${star(-48, -30, 4, .6)}${star(20, 44, 4, .8)}</svg>`;
  for (const el of $$('.pick-art')) el.innerHTML = art(el.dataset.art);
  $('#zband').innerHTML = `<div class="zb-in">${SG.map((g, i) => `<span><i>${vs(g)}</i><small>${NOMS[i]}</small></span>`).join('')}</div>`;
}

$('#wait-wheel').innerHTML = C.mandala({ planets: nowP, houses: nowH, label: 'Mandala do céu' });
for (const cv of $$('#v-inicio canvas.stars')) stars(cv);
$('#home-link').onclick = e => { e.preventDefault(); irInicio(); };
$('#btn-new').onclick = () => { irInicio(); setTimeout(() => $('#leituras').scrollIntoView(), 50); };
$('#btn-start-top').onclick = () => $('#leituras').scrollIntoView({ behavior: 'smooth' });
document.addEventListener('click', e => { const m = e.target.closest('[data-more]'); if (m) { irInicio(); setTimeout(() => { const t = document.getElementById('mais'); if (t) t.scrollIntoView({ block: 'start' }); }, 30); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (b && !b.closest('#v-rel')) startForm(b.dataset.kind); });

/* ---------- formulário: uma pergunta por tela ---------- */
const BASE = ['nome', 'data', 'hora', 'cidade', 'revisao'];
const FLOW = { sol: ['nome', 'data', 'hora', 'cidade', 'intencao', 'mora', 'revisao'], alma: BASE, ciclos: BASE, ano: ['nome', 'data', 'hora', 'cidade', 'momento', 'revisao'], vocacao: BASE, kids: BASE, par: ['nome', 'data', 'hora', 'cidade', 'outro', 'revisao'] };
/* leituras extras: glifo, título no formulário, módulo que desenha o relatório e mensagens de espera */
const KINDS = {
  sol: { g: '☉', t: 'Leitura: onde passar meu aniversário' },
  alma: { g: '☽', t: 'Leitura: quem eu sou, meu Mapa da Alma' },
  ano: { g: '♃', t: 'Leitura: o meu ano pessoal', mod: 'LapisAno', msgs: ['Posicionando os planetas de hoje…', 'Contando a profecção do seu ano…', 'Procurando os trânsitos exatos…', 'Calculando os eclipses…'] },
  vocacao: { g: '♑', t: 'Leitura: a vocação da minha alma', mod: 'LapisVocacao', hora: true, msgs: ['Posicionando os planetas…', 'Subindo ao Meio do Céu…', 'Visitando as cidades onde a vocação floresce…', 'Procurando as janelas dos próximos anos…'] },
  kids: { g: '☽', t: 'Leitura: Astro Kids, o mapa da criança', mod: 'LapisKids', crianca: true, msgs: ['Posicionando os planetas…', 'Ouvindo a Lua da criança…', 'Procurando os dons…', 'Marcando as passagens da infância…'] },
  par: { g: '♀', t: 'Leitura: encontro de almas', mod: 'LapisPar', msgs: ['Posicionando os dois céus…', 'Comparando os elementos…', 'Procurando o que um desperta no outro…', 'Desenhando o mapa da relação…'] },
  ciclos: { g: '♄', t: 'Leitura: os ciclos da minha vida', mod: 'LapisCiclos', msgs: ['Posicionando os planetas…', 'Seguindo Saturno pelas décadas…', 'Procurando as datas exatas…', 'Marcando os ritos de passagem…'] }
};
const flow = () => FLOW[state.kind];
const yearNow = new Date().getFullYear();
let anoTocado = false;
$('#ano').onchange = () => { anoTocado = true; };
$('#ano').innerHTML = [yearNow, yearNow + 1, yearNow + 2].map(y => `<option>${y}</option>`).join('');
$('#intencoes').innerHTML = Object.entries(RS.INTENCOES).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="false">${v.nome}</button>`).join('');
$('#intencoes').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  for (const x of $('#intencoes').children) x.setAttribute('aria-pressed', 'false');
  b.setAttribute('aria-pressed', String(on));
  state.intencao = on ? b.dataset.k : null;
};
/* Ano pessoal: a pergunta do momento de vida. Fica só na memória da página: não é salva nem medida. */
$('#momentos').innerHTML = Object.entries(LapisTextosAno.momento).map(([k, v]) => `<button type="button" data-m="${k}" aria-pressed="false">${v.nome}</button>`).join('');
$('#momentos').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  for (const x of $('#momentos').children) x.setAttribute('aria-pressed', 'false');
  b.setAttribute('aria-pressed', String(on));
  state.momento = on ? b.dataset.m : null;
  $('#next').textContent = on ? 'Continuar' : 'Pular';
};
$('#semhora').onchange = () => {
  const s = $('#semhora').checked;
  $('#hora').disabled = s; $('#semhora-note').classList.toggle('hidden', !s);
};

/* Data de nascimento em três campos (dia, mês e ano escrito). O campo oculto #data ou #data2 guarda AAAA-MM-DD, ou fica vazio enquanto a data não vale. */
const partesData = id => ['dia', 'mes', 'ano'].map(p => $(`#${id}-${p}`));
function erroData(id) {
  const [dia, mes, ano] = partesData(id), d = +dia.value, m = +mes.value, y = +ano.value;
  if (!dia.value) return [dia, 'Escreva o dia do nascimento.'];
  if (d < 1 || d > 31) return [dia, 'O dia precisa estar entre 1 e 31.'];
  if (!m) return [mes, 'Escolha o mês do nascimento.'];
  if (ano.value.length < 4) return [ano, 'Escreva o ano com os quatro números, como 1958.'];
  if (y < 1900 || y > 2100) return [ano, 'O ano precisa estar entre 1900 e 2100.'];
  if (d > new Date(y, m, 0).getDate()) return [dia, `Esse dia não existe em ${mes.selectedOptions[0].text} de ${y}. Confira o dia, o mês e o ano.`];
  return null;
}
function porData(id, iso) {
  const [y, m, d] = iso ? iso.split('-') : ['', '', ''], [dia, mes, ano] = partesData(id);
  $('#' + id).value = iso; dia.value = d && +d; mes.value = m && +m; ano.value = y;
}
/* devolve a mensagem de erro, ou '' se a data vale, e leva o cursor ao campo que falta */
function conferirData(id) {
  const e = erroData(id); if (!e) return '';
  e[0].focus(); return e[1];
}
const porExtenso = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} de ${$('#data-mes').options[m].text} de ${y}`; };
for (const id of ['data', 'data2']) {
  const [dia, mes, ano] = partesData(id);
  for (const el of [dia, mes, ano]) el.addEventListener('input', () => {
    if (el !== mes) el.value = el.value.replace(/\D/g, '');
    $('#' + id).value = erroData(id) ? '' : `${ano.value}-${pad(+mes.value)}-${pad(+dia.value)}`;
  });
}

/* Astro Kids: as perguntas falam da criança, e os dados do adulto ficam guardados à parte. */
const QTXT = {}, KTXT = {
  nome: ['Qual é o nome da criança?', 'O nome aparece no relatório. Pode deixar em branco.', 'Primeiro nome da criança'],
  data: ['Em que dia a criança nasceu?', 'Toque em cada quadro. O ano você escreve direto, com os quatro números.'],
  hora: ['E a que horas?', 'A hora da certidão ou da maternidade. Ela define o Ascendente e as casas.'],
  cidade: ['Em que cidade a criança nasceu?', 'Escreva só o <b>nome da cidade</b> e toque nela na lista que vai aparecer. O resto o Lápis encontra sozinho.']
};
let adultStash = null;
function setKidsForm(on) {
  for (const q in KTXT) {
    const box = $(`.q[data-q="${q}"]`), h = box.querySelector('.qh'), d = box.querySelector('.qd'), inp = box.querySelector('input');
    if (!QTXT[q]) QTXT[q] = [h.textContent, d.innerHTML, inp.placeholder];
    const t = on ? KTXT[q] : QTXT[q];
    h.textContent = t[0]; d.innerHTML = t[1]; if (t[2] !== undefined && q === 'nome') inp.placeholder = t[2];
  }
  if (on && !adultStash) {
    adultStash = { nome: $('#nome').value, data: $('#data').value, hora: $('#hora').value, semhora: $('#semhora').checked, city: state.birthCity, cidade: $('#cidade').value };
    $('#nome').value = ''; porData('data', ''); $('#hora').value = ''; $('#semhora').checked = false; $('#semhora').onchange(); state.birthCity = null; $('#cidade').value = ''; cityInfo('cidade', null);
  } else if (!on && adultStash) {
    const a = adultStash; adultStash = null;
    $('#nome').value = a.nome; porData('data', a.data); $('#hora').value = a.hora; $('#semhora').checked = a.semhora; $('#semhora').onchange(); state.birthCity = a.city; $('#cidade').value = a.cidade; cityInfo('cidade', a.city);
  }
}
/* ---------- botão voltar do aparelho ----------
   Cada tela vira uma entrada no histórico do navegador: { v: tela, kind, i: passo, sid: esta visita, rel: número da leitura aberta }. */
const SID = Math.random().toString(36).slice(2);
let relAberta = 0, corrida = 0, homeY = 0, toqueLink = 0;
const visivel = () => ['v-inicio', 'v-form', 'v-wait', 'v-rel'].find(v => !$('#' + v).classList.contains('hidden'));
const marcar = (st, trocar) => history[trocar ? 'replaceState' : 'pushState'](Object.assign({ sid: SID }, st), '', location.pathname);
function irInicio() {
  corrida++;
  const ja = visivel() === 'v-inicio';
  show('v-inicio'); mostrarGuardada();
  if (!ja) marcar({ v: 'inicio' });
}
document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) toqueLink = Date.now(); }, true);
addEventListener('popstate', e => {
  // um link interno (#mais, #metodo…) também dispara este evento, mas não muda de tela
  if (!e.state && Date.now() - toqueLink < 400) { toqueLink = 0; return; }
  const st = e.state || { v: 'inicio' }, antes = visivel();
  corrida++;
  for (const d of $$('dialog[open]')) d.close();
  if (st.v === 'form') { abrirForm(st.kind, st.sid === SID ? st.i : 0); return; }
  if (st.v === 'rel') {
    if (st.sid === SID && st.rel === relAberta) { state.kind = st.kind; show('v-rel'); return; }
    if (abrirGuardada(st.kind, true)) return;
  }
  if (antes !== 'v-inicio') { show('v-inicio'); mostrarGuardada(); window.scrollTo({ top: homeY, behavior: 'instant' }); }
});

/* ---------- a última leitura, para continuar depois ----------
   Guardada só neste aparelho. A da criança e a de duas pessoas ficam só enquanto a aba está aberta, e a resposta de "Como você chega a este ano?" nunca é guardada. */
const LEITURA = 'lapis.leitura';
const cidadeCurta = c => c && (c.manual ? { m: 1, name: c.name, lat: c.lat, lon: c.lon, tz: c.tz, near: c.near } : [c.name, c.region]);
function cidadeInteira(a) {
  if (!a) return null;
  if (a.m) return { name: a.name, region: '~', label: 'coordenadas', lat: a.lat, lon: a.lon, tz: a.tz, near: a.near, manual: true, cand: false, br: false, key: fold(a.name) };
  return CITIES.find(c => c.name === a[0] && c.region === a[1]) || null;
}
const nomeCidade = c => !c ? '' : c.manual ? c.name : `${c.name}, ${c.label}`;
function guardarLeitura() {
  const k = state.kind, s = { kind: k, nome: $('#nome').value, data: $('#data').value, hora: $('#hora').value, semhora: $('#semhora').checked, cidade: cidadeCurta(state.birthCity) };
  if (k === 'sol') Object.assign(s, { mora: cidadeCurta(state.homeCity), intencao: state.intencao, ano: $('#ano').value });
  if (k === 'par') Object.assign(s, { nome2: $('#nome2').value, data2: $('#data2').value, hora2: $('#hora2').value, semhora2: $('#semhora2').checked, cidade2: cidadeCurta(state.city2) });
  const soAba = k === 'par' || !!KINDS[k].crianca;
  try { sessionStorage.setItem(LEITURA, JSON.stringify(s)); if (!soAba) localStorage.setItem(LEITURA, JSON.stringify(s)); } catch { }
}
function lerGuardada() {
  for (const onde of ['sessionStorage', 'localStorage']) {
    try { const s = JSON.parse(window[onde].getItem(LEITURA) || 'null'); if (s && Object.hasOwn(KINDS, s.kind) && s.data && s.cidade) return s; } catch { }
  }
  return null;
}
const TITULO = { sol: 'Onde passar meu aniversário', alma: 'Mapa da Alma', ano: 'Ano pessoal', vocacao: 'Vocação da Alma', kids: 'Astro Kids', par: 'Encontro de almas', ciclos: 'Ciclos da vida' };
function mostrarGuardada() {
  const s = lerGuardada(), box = $('#continuar');
  box.classList.toggle('hidden', !s); if (!s) return;
  const nomes = [s.nome, s.nome2].map(n => (n || '').trim()).filter(Boolean).join(' e ');
  $('#cont-t').textContent = TITULO[s.kind] + (nomes ? ` · ${nomes}` : '');
}
/* Refaz a leitura guardada. Devolve false se não há nenhuma (ou se a guardada é de outro tipo). */
function abrirGuardada(kind, trocar) {
  const s = lerGuardada(); if (!s || (kind && s.kind !== kind)) return false;
  const vez = ++corrida;
  homeY = visivel() === 'v-inicio' ? scrollY : homeY;
  show('v-wait');
  if (!trocar) marcar({ v: 'rel', kind: s.kind, rel: relAberta + 1 });
  (async () => {
    await restore(); await ready;
    if (vez !== corrida) return;
    state.kind = s.kind; setKidsForm(!!KINDS[s.kind].crianca);
    const cid = cidadeInteira(s.cidade), cid2 = cidadeInteira(s.cidade2);
    if (!cid || (s.kind === 'par' && !cid2)) { show('v-inicio'); marcar({ v: 'inicio' }, true); return; }
    $('#nome').value = s.nome || ''; porData('data', s.data); $('#hora').value = s.hora || ''; $('#semhora').checked = !!s.semhora; $('#semhora').onchange();
    state.birthCity = cid; $('#cidade').value = nomeCidade(cid);
    if (s.kind === 'sol') {
      state.homeCity = cidadeInteira(s.mora); $('#mora').value = nomeCidade(state.homeCity);
      state.intencao = s.intencao || null; for (const x of $('#intencoes').children) x.setAttribute('aria-pressed', String(x.dataset.k === state.intencao));
      if ([...$('#ano').options].some(o => o.value === s.ano)) { $('#ano').value = s.ano; anoTocado = true; }
    }
    if (s.kind === 'par') { $('#nome2').value = s.nome2 || ''; porData('data2', s.data2); $('#hora2').value = s.hora2 || ''; $('#semhora2').checked = !!s.semhora2; $('#semhora2').onchange(); state.city2 = cid2; $('#cidade2').value = nomeCidade(cid2); }
    compute({ repetida: true });
  })();
  return true;
}
$('#cont-abrir').onclick = () => abrirGuardada();
$('#cont-apagar').onclick = () => {
  try { sessionStorage.removeItem(LEITURA); localStorage.removeItem(LEITURA); localStorage.removeItem(STORE); } catch { }
  location.reload();
};

async function startForm(kind) {
  if (visivel() === 'v-inicio') homeY = scrollY;
  corrida++;
  marcar({ v: 'form', kind, i: 0 });
  await abrirForm(kind, 0);
}
async function abrirForm(kind, i) {
  state.kind = kind; state.i = Math.min(i, FLOW[kind].length - 1);
  const vez = corrida;
  show('v-form');
  $('#toolbadge').className = 'toolbadge ' + kind;
  $('#toolbadge').innerHTML = `<span class="g">${KINDS[kind].g}&#xFE0E;</span> ${KINDS[kind].t}`;
  await restore();
  if (vez !== corrida) return;
  setKidsForm(!!KINDS[kind].crianca);
  renderQ();
}
function irPasso(i) { state.i = i; marcar({ v: 'form', kind: state.kind, i }); renderQ(); }
function renderQ() {
  const q = flow()[state.i];
  for (const d of $$('.q')) d.classList.toggle('hidden', d.dataset.q !== q);
  const n = flow().length;
  $('#prog-fill').style.width = `${(state.i + 1) / n * 100}%`;
  $('#prog-txt').textContent = q === 'revisao' ? 'Último passo' : `Passo ${state.i + 1} de ${n}`;
  $('#next').textContent = q === 'revisao' ? 'Ver minha leitura' : ((q === 'nome' && !$('#nome').value) || (q === 'momento' && !state.momento) ? 'Pular' : 'Continuar');
  $('#form-err').textContent = '';
  if (q === 'revisao') renderReview();
  const inp = $(`.q[data-q="${q}"] input:not([type=checkbox]):not([type=hidden])`);
  if (inp && matchMedia('(pointer:fine)').matches) setTimeout(() => inp.focus(), 60);
}
$('#nome').oninput = () => { if (flow()[state.i] === 'nome') $('#next').textContent = $('#nome').value ? 'Continuar' : 'Pular'; };
function renderReview() {
  const d = $('#data').value ? porExtenso($('#data').value) : '';
  const rows = [['nome', 'Nome', $('#nome').value || 'Sem nome'], ['data', 'Nascimento', d], ['hora', 'Hora', $('#semhora').checked ? 'Não sei' : $('#hora').value.replace(':', 'h')], ['cidade', 'Cidade', state.birthCity ? (state.birthCity.manual ? `${state.birthCity.name} (${state.birthCity.lat.toFixed(2)}°, ${state.birthCity.lon.toFixed(2)}°)` : `${state.birthCity.name}, ${state.birthCity.label}`) : '']];
  if (state.kind === 'par') rows.push(['outro', 'Outra pessoa', `${$('#nome2').value || 'Sem nome'}, ${porExtenso($('#data2').value)}, ${$('#semhora2').checked ? 'hora desconhecida' : $('#hora2').value.replace(':', 'h')}, ${state.city2 ? state.city2.name : ''}`]);
  if (state.kind === 'ano') rows.push(['momento', 'Você chega', state.momento ? LapisTextosAno.momento[state.momento].nome : 'Sem resposta']);
  if (state.kind === 'sol') rows.push(['intencao', 'Intenção', state.intencao ? RS.INTENCOES[state.intencao].nome : 'Equilíbrio'], ['intencao', 'Aniversário de', $('#ano').value], ['mora', 'Mora em', state.homeCity ? state.homeCity.name : 'Mesma de nascimento']);
  $('#review').innerHTML = rows.map(([q, k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd><dd class="ed"><button type="button" data-go="${q}">Editar</button></dd>`).join('');
}
$('#review').onclick = e => { const b = e.target.closest('[data-go]'); if (b) irPasso(flow().indexOf(b.dataset.go)); };
$('#back').onclick = () => history.back();
$('#form').onsubmit = e => {
  e.preventDefault();
  const err = validate(flow()[state.i]);
  if (err) { $('#form-err').textContent = err; return; }
  if (state.i < flow().length - 1) { irPasso(state.i + 1); return; }
  save(); marcar({ v: 'rel', kind: state.kind, rel: relAberta + 1 }); compute();
};
function validate(q) {
  if (q === 'data') {
    const e = conferirData('data'); if (e) return e;
    if (!anoTocado) { const now = new Date(), md = $('#data').value.slice(5); const passed = md < `${pad(now.getMonth() + 1)}-${pad(now.getDate())}`; $('#ano').value = String(yearNow + (passed ? 1 : 0)); }
  }
  if (q === 'hora') {
    if (!$('#semhora').checked && !$('#hora').value) return 'Informe a hora ou marque "Não sei a hora".';
    if (state.kind === 'sol' && $('#semhora').checked) return 'O Onde o Sol renasce precisa da hora. Se não souber, comece pelo Mapa da Alma.';
    if (KINDS[state.kind].hora && $('#semhora').checked) return 'Esta leitura precisa da hora, porque a vocação se lê no Meio do Céu. Se não souber, comece pelo Mapa da Alma.';
  }
  if (q === 'cidade' && !state.birthCity) return resolverCidade('cidade');
  if (q === 'mora' && !state.homeCity && $('#mora').value.trim()) return resolverCidade('mora');
  if (q === 'outro') {
    const e = conferirData('data2'); if (e) return e;
    if (!$('#semhora2').checked && !$('#hora2').value) return 'Informe a hora ou marque "Não sei a hora".';
    if (!state.city2) return resolverCidade('cidade2');
  }
  return '';
}

/* autocompletar cidades: a pessoa escreve só o nome. "Pelotas RS", "Pelotas/RS" e "Lisboa, Portugal" também valem. */
const UFS = { AC: 'acre', AL: 'alagoas', AP: 'amapa', AM: 'amazonas', BA: 'bahia', CE: 'ceara', DF: 'distrito federal', ES: 'espirito santo', GO: 'goias', MA: 'maranhao', MT: 'mato grosso', MS: 'mato grosso do sul', MG: 'minas gerais', PA: 'para', PB: 'paraiba', PR: 'parana', PE: 'pernambuco', PI: 'piaui', RJ: 'rio de janeiro', RN: 'rio grande do norte', RS: 'rio grande do sul', RO: 'rondonia', RR: 'roraima', SC: 'santa catarina', SP: 'sao paulo', SE: 'sergipe', TO: 'tocantins' };
const FORMATO = 'Para usar coordenadas, escreva a latitude e a longitude assim: -32.56, -53.38';
const NAO_ACHEI = 'Não encontrei essa cidade. Confira se o nome está por inteiro ou escreva o nome da cidade maior mais próxima.';
const noLugar = (c, r) => c.br ? r === c.region.toLowerCase() || r === UFS[c.region] || r === 'brasil' : r === c.region.toLowerCase() || r === fold(c.label);
function procurarCidades(txt) {
  const buscar = (q, ok) => {
    const starts = [], has = [];
    for (const c of CITIES) { if (ok && !ok(c)) continue; if (c.key.startsWith(q)) starts.push(c); else if (c.key.includes(q)) has.push(c); }
    const rank = c => (c.key === q ? 0 : 2) + (c.br ? 0 : 1) + (c.cand ? 0 : 0.5);
    return starts.sort((a, b) => rank(a) - rank(b) || a.name.length - b.name.length).concat(has.sort((a, b) => rank(a) - rank(b)));
  };
  const inteiro = fold(txt.split(',')[0]).trim();
  if (inteiro.length < 2) return { q: inteiro, items: [] };
  // o que vem depois do nome (estado ou país) serve para separar cidades de mesmo nome
  const w = fold(txt.replace(/[,/()–-]/g, ' ')).trim().split(/\s+/);
  if (txt.includes(',') || !CITIES.some(c => c.key.includes(inteiro))) {
    for (let i = w.length - 1; i > 0; i--) {
      const q = w.slice(0, i).join(' '), r = w.slice(i).join(' ').replace(/ brasil$/, '');
      const items = q.length > 1 ? buscar(q, c => noLugar(c, r)) : [];
      if (items.length) return { q, items };
    }
  }
  const items = buscar(inteiro);
  if (items.length || inteiro.length < 4) return { q: inteiro, items };
  // "Embu Guaçu" sem o hífen
  const junto = inteiro.replace(/ /g, ''), c = CITIES.filter(x => x.key.replace(/ /g, '').startsWith(junto)).slice(0, 8);
  return { q: c.length ? c[0].key : inteiro, items: c };
}
const CAMPOS = {}; // id do campo -> escolher cidade e reabrir a lista
function cityInfo(id, c) {
  const el = $(`#${id}-info`); if (!el) return;
  el.textContent = c ? (c.manual ? `Lugar marcado: ${c.name}${c.near ? ', perto de ' + c.near : ''}${/^Etc/.test(c.tz) ? ', fuso ' + tzLabel(c) : ''}. Pode continuar.` : `Cidade encontrada: ${c.name}, ${c.label}. Pode continuar.`) : '';
  if (c) $('#form-err').textContent = '';
  mostrarAjuda(id, !c);
}
function mostrarAjuda(id, on) {
  if (id === 'cidade2') { $('#cidade2-coord').classList.toggle('hidden', !on); return; }
  const pre = { cidade: 'man', mora: 'mora-man' }[id]; if (!pre) return;
  $(`#${pre}-open`).classList.toggle('hidden', !on);
  if (!on) { $(`#${pre}`).classList.add('hidden'); $(`#${pre}-open`).setAttribute('aria-expanded', 'false'); }
}
/* Continuar sem ter tocado na lista: se só existe uma cidade com esse nome, ela vale. */
function resolverCidade(id) {
  const txt = $(`#${id}`).value.trim();
  if (!txt) return id === 'cidade2' ? 'Escreva o nome da cidade em que a outra pessoa nasceu.' : 'Escreva o nome da cidade.';
  if (/\d/.test(txt)) { const c = lerCoordenadas(txt); if (!c) return FORMATO; CAMPOS[id].pick(c); return ''; }
  const { q, items } = procurarCidades(txt), iguais = items.filter(c => c.key === q);
  if (iguais.length === 1) { CAMPOS[id].pick(iguais[0]); return ''; }
  if (!items.length) return NAO_ACHEI;
  CAMPOS[id].abrir();
  return iguais.length ? 'Há mais de uma cidade com esse nome. Toque na sua, na lista.' : 'Toque na sua cidade, na lista.';
}
function autocomplete(input, list, onPick) {
  let items = [], sel = -1;
  const close = () => { list.classList.add('hidden'); input.setAttribute('aria-expanded', 'false'); };
  const draw = () => {
    list.innerHTML = (items.length ? `<li class="none" role="presentation">${items[0].manual ? 'Toque para usar este lugar:' : 'Toque na cidade:'}</li>` : '') + items.map((c, i) => `<li role="option" id="${list.id}-${i}" aria-selected="${i === sel}" data-i="${i}">${esc(c.name)}<small>${esc(c.manual ? 'perto de ' + c.near : c.label)}</small></li>`).join('');
    list.classList.toggle('hidden', !items.length); input.setAttribute('aria-expanded', String(!!items.length));
    if (sel >= 0) input.setAttribute('aria-activedescendant', `${list.id}-${sel}`); else input.removeAttribute('aria-activedescendant');
  };
  const aviso = t => { list.innerHTML = `<li class="none" role="presentation">${t}</li>`; list.classList.remove('hidden'); };
  const buscar = () => {
    const txt = input.value.trim(); sel = -1; items = [];
    if (/\d/.test(txt)) { const c = lerCoordenadas(txt); if (c) { items = [c]; sel = 0; } draw(); if (!c) aviso(FORMATO); return; }
    const r = procurarCidades(txt); items = r.items.slice(0, 8);
    if (items.length) sel = 0;
    draw();
    if (!items.length && r.q.length >= 4) aviso(NAO_ACHEI);
  };
  input.addEventListener('input', async () => { onPick(null); cityInfo(input.id, null); await ready; buscar(); });
  CAMPOS[input.id] = { pick, abrir: () => { input.focus(); buscar(); } };
  input.addEventListener('keydown', e => {
    if (list.classList.contains('hidden')) return;
    if (e.key === 'ArrowDown') { sel = Math.min(items.length - 1, sel + 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && sel >= 0) { pick(items[sel]); e.preventDefault(); }
    else if (e.key === 'Escape') close();
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li && !li.dataset.i) { e.preventDefault(); return; } if (li) { pick(items[+li.dataset.i]); e.preventDefault(); } });
  input.addEventListener('blur', () => setTimeout(close, 150));
  function pick(c) { input.value = c.manual ? c.name : `${c.name}, ${c.label}`; onPick(c); cityInfo(input.id, c); close(); }
}
autocomplete($('#cidade'), $('#cidade-list'), c => { state.birthCity = c; });
autocomplete($('#mora'), $('#mora-list'), c => { state.homeCity = c; });
autocomplete($('#cidade2'), $('#cidade2-list'), c => { state.city2 = c; });
$('#cidade2-coord').onclick = () => { $('#cidade2').value = ''; $('#cidade2').placeholder = 'Ex.: -32.56, -53.38'; $('#cidade2').focus(); };
$('#semhora2').onchange = () => { $('#hora2').disabled = $('#semhora2').checked; };
function birthInput2() {
  const [y, m, d] = $('#data2').value.split('-').map(Number);
  const semhora = $('#semhora2').checked;
  const [hh, mm] = semhora ? [12, 0] : $('#hora2').value.split(':').map(Number);
  const c = state.city2;
  return { nome: $('#nome2').value.trim(), local: { y, m, d, hh, mm }, semhora, city: c, lat: c.lat, lon: c.lon, date: L.zonedToUtc(y, m, d, hh, mm, c.tz) };
}
(() => {
  const box = $('#mora-man'); if (!box) return;
  $('#mora-man-open').onclick = () => { box.classList.toggle('hidden'); $('#mora-man-open').setAttribute('aria-expanded', String(!box.classList.contains('hidden')));  };
  $('#mora-man-ok').onclick = async () => {
    await ready;
    const lat = parseCoord($('#mora-man-lat').value, true), lon = parseCoord($('#mora-man-lon').value, false), err = $('#mora-man-err');
    if (isNaN(lat)) { err.textContent = 'Confira a latitude (ex.: -33,25).'; return; }
    if (isNaN(lon)) { err.textContent = 'Confira a longitude (ex.: -58,03).'; return; }
    err.textContent = '';
    state.homeCity = lugarManual(lat, lon, $('#mora-man-nome').value.trim());
    $('#mora').value = state.homeCity.name; cityInfo('mora', state.homeCity); save();
  };
})();

/* cidade fora da lista: coordenadas à mão */
function parseCoord(str, isLat) {
  let t = String(str || '').trim().toUpperCase().replace(/,/g, '.').replace(/[−–]/g, '-');
  if (!t) return NaN;
  let sign = 1;
  if (/[SWO]\s*$/.test(t) || /^[SWO]/.test(t)) sign = -1;
  if (/^-/.test(t)) sign = -1;
  const nums = t.match(/\d+(?:\.\d+)?/g);
  if (!nums) return NaN;
  const [d, m = 0, sec = 0] = nums.map(Number);
  const v = sign * (d + m / 60 + sec / 3600);
  return Math.abs(v) <= (isLat ? 90 : 180) ? v : NaN;
}
/* Os dois números escritos no próprio campo: "-32.56, -53.38", "-32,56 -53,38" ou "32°33'S 53°22'O". */
function lerCoordenadas(txt) {
  const t = txt.trim().toUpperCase().replace(/[−–]/g, '-').replace(/[()]/g, '').replace(/\b(LATITUDE|LONGITUDE|LAT|LONG|LON)\b[:=]?/g, ' ').trim();
  if (/^[+-]?\d+,\d+$/.test(t)) return null; // "-32,56" é só a latitude
  const m = t.match(/^([+-]?\d{1,3}(?:[.,]\d+)?)°?(?:\s*[,;\/]\s*|\s+)([+-]?\d{1,3}(?:[.,]\d+)?)°?$/)
    || t.match(/^([^A-Z]+[NS])[\s,;\/]*([^A-Z]+[LEOW])$/) || t.match(/^([NS][^A-Z]+?)[\s,;\/]*([LEOW][^A-Z]+)$/)
    || (t.includes('°') && t.match(/^(-?[^A-Z-]+?)[\s,;]+(-[^A-Z-]+)$/));
  if (!m) return null;
  const lat = parseCoord(m[1], true), lon = parseCoord(m[2], false);
  return isNaN(lat) || isNaN(lon) ? null : lugarManual(lat, lon);
}
function lugarManual(lat, lon, nome, tz) {
  const near = nearestCity(lat, lon);
  nome = nome || `${Math.abs(lat).toFixed(2)}°${lat < 0 ? 'S' : 'N'} ${Math.abs(lon).toFixed(2)}°${lon < 0 ? 'O' : 'L'}`;
  return { name: nome, region: '~', label: 'coordenadas', lat, lon, tz: tz || near.tz, near: near.name, manual: true, cand: false, br: false, key: fold(nome) };
}
function nearestCity(lat, lon) {
  let best = null, bd = Infinity;
  const k = Math.cos(lat * Math.PI / 180);
  for (const c of CITIES) { const dy = c.lat - lat, dx = (c.lon - lon) * k, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = c; } }
  return best;
}
(() => {
  const sel = $('#man-tz');
  const opts = ['<option value="auto">Automático (pelo lugar, com horário de verão)</option>'];
  for (let h = -12; h <= 14; h++) {
    const z = h === 0 ? 'Etc/GMT' : `Etc/GMT${h < 0 ? '+' : '-'}${Math.abs(h)}`;
    opts.push(`<option value="${z}">UTC${h < 0 ? '−' : '+'}${String(Math.abs(h)).padStart(2, '0')}:00${h === -3 ? ' (Brasília)' : ''}</option>`);
  }
  sel.innerHTML = opts.join('');
  $('#man-open').onclick = () => { const fechado = $('#man').classList.toggle('hidden'); $('#man-open').setAttribute('aria-expanded', String(!fechado)); };
  $('#man-ok').onclick = useManual;
})();
async function useManual() {
  await ready;
  const lat = parseCoord($('#man-lat').value, true), lon = parseCoord($('#man-lon').value, false);
  const err = $('#man-err');
  if (isNaN(lat)) { err.textContent = 'Confira a latitude (ex.: -33,25).'; return; }
  if (isNaN(lon)) { err.textContent = 'Confira a longitude (ex.: -58,03).'; return; }
  err.textContent = '';
  const z = $('#man-tz').value;
  setManualCity(lugarManual(lat, lon, $('#man-nome').value.trim(), z === 'auto' ? null : z));
}
function tzLabel(c) {
  if (/^Etc\/GMT/.test(c.tz)) { const m = c.tz.match(/GMT([+-]\d+)?/); const h = m[1] ? -Number(m[1]) : 0; return `UTC${h < 0 ? '−' : '+'}${Math.abs(h)} fixo`; }
  return c.tz.replace(/_/g, ' ') + (c.manual && c.near ? ` (como em ${c.near})` : '');
}
function setManualCity(c) {
  state.birthCity = c;
  $('#cidade').value = c.name;
  cityInfo('cidade', c);
  save();
}

function save() {
  if (KINDS[state.kind] && KINDS[state.kind].crianca) return;
  try {
    localStorage.setItem(STORE, JSON.stringify({ nome: $('#nome').value, data: $('#data').value, hora: $('#hora').value, semhora: $('#semhora').checked, cidade: state.birthCity && (state.birthCity.manual ? { m: 1, name: state.birthCity.name, lat: state.birthCity.lat, lon: state.birthCity.lon, tz: state.birthCity.tz, near: state.birthCity.near } : [state.birthCity.name, state.birthCity.region]), mora: state.homeCity && (state.homeCity.manual ? { m: 1, name: state.homeCity.name, lat: state.homeCity.lat, lon: state.homeCity.lon, tz: state.homeCity.tz, near: state.homeCity.near } : [state.homeCity.name, state.homeCity.region]), intencao: state.intencao }));
  } catch { }
}
let restored = false;
async function restore() {
  if (restored) return; restored = true;
  let s; try { s = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch { }
  if (!s) return;
  await ready;
  const find = a => a && CITIES.find(c => c.name === a[0] && c.region === a[1]);
  $('#nome').value = s.nome || ''; porData('data', s.data || ''); $('#hora').value = s.hora || '';
  $('#semhora').checked = !!s.semhora; $('#semhora').onchange();
  if (s.cidade && s.cidade.m) { const m = s.cidade; setManualCity({ name: m.name, region: '~', label: 'coordenadas', lat: m.lat, lon: m.lon, tz: m.tz, near: m.near, manual: true, cand: false, br: false, key: fold(m.name) }); }
  const bc = !(s.cidade && s.cidade.m) && find(s.cidade); if (bc) { state.birthCity = bc; $('#cidade').value = `${bc.name}, ${bc.label}`; cityInfo('cidade', bc); }
  if (s.mora && s.mora.m) { const m = s.mora; state.homeCity = { name: m.name, region: '~', label: 'coordenadas', lat: m.lat, lon: m.lon, tz: m.tz, near: m.near, manual: true, cand: false, br: false, key: fold(m.name) }; $('#mora').value = m.name; cityInfo('mora', state.homeCity); }
  const hc = !(s.mora && s.mora.m) && find(s.mora); if (hc) { state.homeCity = hc; $('#mora').value = `${hc.name}, ${hc.label}`; cityInfo('mora', hc); }
  if (s.intencao) { state.intencao = s.intencao; for (const x of $('#intencoes').children) x.setAttribute('aria-pressed', String(x.dataset.k === s.intencao)); }
}

/* ---------- cálculo ---------- */
function birthInput() {
  const [y, m, d] = $('#data').value.split('-').map(Number);
  const semhora = $('#semhora').checked;
  const [hh, mm] = semhora ? [12, 0] : $('#hora').value.split(':').map(Number);
  const c = state.birthCity;
  return { nome: $('#nome').value.trim(), local: { y, m, d, hh, mm }, semhora, city: c, lat: c.lat, lon: c.lon, date: L.zonedToUtc(y, m, d, hh, mm, c.tz) };
}
/* Quem chama já deixou a entrada da leitura no histórico; aqui ela só recebe o número. */
async function compute({ repetida = false } = {}) {
  const vez = ++corrida;
  show('v-wait');
  const msgs = KINDS[state.kind].msgs || ['Posicionando os planetas…', 'Calculando as casas…', state.kind === 'sol' ? 'Procurando o instante do retorno do Sol…' : 'Contando os elementos…', state.kind === 'sol' ? 'Visitando as cidades…' : 'Abrindo as 12 casas…'];
  let i = 0; $('#wait-msg').textContent = msgs[0];
  const timer = setInterval(() => { $('#wait-msg').textContent = msgs[++i % msgs.length]; }, 700);
  await ready;
  await new Promise(r => setTimeout(r, repetida ? 400 : 1500));
  if (vez !== corrida) { clearInterval(timer); return; } // a pessoa voltou enquanto calculava
  try {
    const b = birthInput(); if (state.kind === 'ano') b.momento = state.momento;
    if (state.kind === 'sol') renderSol(b);
    else if (KINDS[state.kind].mod) window[KINDS[state.kind].mod].render(b, { $, esc, L, C, show, cands: CANDS, b2: state.kind === 'par' ? birthInput2() : null });
    else window.LapisAlma.render(b, { $, esc, L, C, show });
    show('v-rel');
    bindReport();
    marcar({ v: 'rel', kind: state.kind, rel: ++relAberta }, true); guardarLeitura();
    if (window.LapisMedida) LapisMedida.relatorio($('#v-rel'), state.kind, repetida);
  } catch (e) {
    console.error(e);
    show('v-form'); state.i = flow().length - 1; renderQ(); marcar({ v: 'form', kind: state.kind, i: state.i }, true); $('#form-err').textContent = 'Não consegui calcular com esses dados. Confira a data, a hora e a cidade.';
  } finally { clearInterval(timer); }
}

/* ---------- peças comuns do relatório ---------- */
const NOMES = C.NM;
const PAPEL = { asc: 'o modo de chegar ao mundo', mc: 'a vocação e o lugar no mundo', ...(TA ? TA.planetaPapel : {}) };
/* Mandala com alternância para a tabela de posições (como na CHANI). */
function wheelBlock(planets, houses, opts = {}) {
  const rows = Object.keys(C.GL).filter(k => planets[k]).map(k => {
    const p = planets[k];
    return `<tr><td><button type="button" data-k="${k}"><span class="g">${C.vs(C.GL[k])}</span>${NOMES[k]}</button></td><td>${L.fmt(p.lon)}${p.retro && !['nodoNorte', 'sol', 'lua'].includes(k) ? ' r' : ''}</td>${houses ? `<td>${L.houseOf(p.lon, houses.cusps)}</td>` : ''}</tr>`;
  }).join('');
  const angles = houses ? `<tr><td>Ascendente</td><td>${L.fmt(houses.asc)}</td><td>1</td></tr><tr><td>Meio do Céu</td><td>${L.fmt(houses.mc)}</td><td>10</td></tr>` : '';
  return `<div class="wheelbox">
   <div class="wb-wheel">${C.mandala({ planets, houses: houses || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) }, ...opts })}</div>
   <table class="postab hidden"><thead><tr><th>Ponto</th><th>Posição</th>${houses ? '<th>Casa</th>' : ''}</tr></thead><tbody>${rows}${angles}</tbody></table>
   <div class="viewtog" role="group" aria-label="Ver como"><button type="button" aria-pressed="true" data-v="m">Mandala</button><button type="button" aria-pressed="false" data-v="t">Tabela</button></div>
   <p class="meta" style="margin:10px auto 0">Toque num planeta para ler o que ele significa.</p>
  </div>`;
}
/* Explicação de um planeta (abre em diálogo). */
function planetInfo(k, ctx) {
  const p = ctx.planets[k]; const sg = L.signOf(p.lon); const S = TA.signo[sg];
  const casa = ctx.houses ? L.houseOf(p.lon, ctx.houses.cusps) : null;
  if (ctx.crianca) {
    const K = window.LapisTextosKids, t = k === 'sol' ? K.sol[sg] : k === 'lua' ? K.lua[sg] : `Traz ${S.oferece}.`;
    return `<span class="g">${C.vs(C.GL[k])}</span><h3 id="info-h">${NOMES[k]} em ${S.nome}</h3><p class="tag">${L.fmt(p.lon)} · ${K.papel[k] || ''}</p><p>${t}</p>${casa ? `<p><b>Casa ${casa}:</b> ${K.casa[casa]}. É nesse campo da vida que isso mais aparece.</p>` : ''}`;
  }
  let txt = k === 'sol' ? S.sol : k === 'lua' ? S.lua : `${NOMES[k]} em ${S.nome} oferece ${S.oferece} e pede ${S.pede}.`;
  if (k === 'nodoNorte') txt = TA.nodo[sg];
  const sala = casa ? `<p><b>Casa ${casa}, ${TA.casa[casa].nome.toLowerCase()}:</b> ${TA.casa[casa].campo}. ${ctx.rs ? 'Neste ano, é aqui que se move' : 'É aqui que se vive'} ${PAPEL[k] || NOMES[k]}.</p>` : '';
  return `<span class="g">${C.vs(C.GL[k])}</span><h3 id="info-h">${NOMES[k]} em ${S.nome}</h3><p class="tag">${L.fmt(p.lon)}${p.retro && !['nodoNorte', 'sol', 'lua'].includes(k) ? ' · retrógrado, voltado para dentro' : ''} · ${PAPEL[k] || ''}</p><p>${txt}</p>${sala}`;
}
function openInfo(html) { $('#info-body').innerHTML = html; const d = $('#info'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
$('#info').addEventListener('click', e => { if (e.target === $('#info')) $('#info').close(); });

if (window.LapisGlossario) LapisGlossario.iniciar(openInfo);

let reportCtx = null;
function bindReport() {
  const rel = $('#v-rel');
  for (const cv of $$('#v-rel canvas.stars')) stars(cv);
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const SECG = {
    ano: ic('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="2"/>'),
    cidades: ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>'),
    casa: ic('<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>'),
    mundo: ic('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>'),
    chaves: ic('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>'),
    duaschaves: ic('<circle cx="7" cy="7" r="3.5"/><path d="M9.5 9.5 20 20M16 16l2.5-2.5"/><circle cx="17" cy="7" r="3.5"/><path d="M14.5 9.5 4 20M8 16l-2.5-2.5"/>'),
    alma: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'),
    quadro: ic('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15"/>'),
    desenho: ic('<circle cx="12" cy="12" r="8.5" stroke-dasharray="2 2.4"/><path d="M5 7.5A8.5 8.5 0 0 1 20 9.5"/><circle cx="6.2" cy="7" r="1.3" fill="currentColor"/><circle cx="11" cy="3.6" r="1.3" fill="currentColor"/><circle cx="17" cy="5.2" r="1.3" fill="currentColor"/><circle cx="20.2" cy="10" r="1.3" fill="currentColor"/>'),
    tonica: ic('<path d="M12 3 20.5 19h-17Z"/><path d="M7.7 11h8.6"/>'),
    triade: ic('<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M10.8 7.7 6.7 15.3M13.2 7.7l4.1 7.6M8 17.5h8"/>'),
    desafios: ic('<path d="M2.5 20 9 9l4 6 3-4 5.5 9Z"/><path d="M9 9V3.5l4 1.6-4 1.6"/>'),
    dons: ic('<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-1.5-4-6-4.5-6-2s4 2 6 2c2 0 6 .5 6-2s-4.5-2-6 2"/>'),
    mito: ic('<path d="M4 20V9a8 8 0 0 1 16 0v11"/><path d="M8 20v-9a4 4 0 0 1 8 0v9M2.5 20h19"/>'),
    retrato: ic('<circle cx="12" cy="12" r="8.5" stroke-dasharray="2 2.4"/><path d="M5 7.5A8.5 8.5 0 0 1 20 9.5"/><circle cx="6.2" cy="7" r="1.3" fill="currentColor"/><circle cx="11" cy="3.6" r="1.3" fill="currentColor"/><circle cx="17" cy="5.2" r="1.3" fill="currentColor"/><circle cx="20.2" cy="10" r="1.3" fill="currentColor"/>'),
    vida: ic('<path d="M3.5 10 12 3.5l8.5 6.5V20h-17Z"/><path d="M3.5 14.5h17M12 10v10"/>'),
    salas: ic('<path d="M3.5 10 12 3.5l8.5 6.5V20h-17Z"/><path d="M3.5 14.5h17M12 10v10"/>'),
    vocacao: ic('<path d="M4 21V9l8-5.5L20 9v12"/><path d="M9 21v-6h6v6M12 3.5V1.5"/><path d="M12 1.5h3.5l-1 1.2 1 1.2H12"/>'),
    amor: ic('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>'),
    corpo: ic('<circle cx="12" cy="4.5" r="2.2"/><path d="M5 8.5h14M12 8.5v6.5M12 15l-3.5 6M12 15l3.5 6"/>'),
    caminho: ic('<path d="M6 21c0-4 12-3 12-7s-12-2.5-12-6.5S13 3 13 3"/><circle cx="13" cy="3" r="1" fill="currentColor"/>'),
    sintese: ic('<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17M3.5 12c3-3 14-3 17 0M3.5 12c3 3 14 3 17 0"/>'),
    ritmo: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/><path d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22"/>'),
    agora: ic('<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>'),
    linha: ic('<path d="M3 12h18"/><circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="2.6"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/><path d="M12 5v4M12 15v4"/>'),
    ritos: ic('<path d="M5 21V9a7 7 0 0 1 14 0v12"/><path d="M3 21h18M9 21v-7a3 3 0 0 1 6 0v7"/>'),
    tema: ic('<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>'),
    transitos: ic('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="7" r="1.8" fill="currentColor"/>'),
    meses: ic('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>'),
    eclipses: ic('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16 5.5 5.5 0 0 1 0-16Z" fill="currentColor"/>'),
    chamado: ic('<path d="M12 3v3M12 3l-2 2M12 3l2 2"/><path d="M4 21l8-13 8 13Z"/><path d="M9 16h6"/>'),
    talentos: ic('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z"/>'),
    onde: ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>'),
    quando: ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2.5h6"/>'),
    jeito: ic('<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/><path d="M12 2v1.5"/>'),
    precisa: ic('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/><path d="M9 11h6M12 8v6"/>'),
    cuidado: ic('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6Z"/>'),
    passagens: ic('<path d="M3 12h18"/><circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="2.6"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/>'),
    encontro: ic('<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>'),
    desperta: ic('<path d="M4 12h5M15 12h5"/><path d="M9 12l3-4 3 4-3 4Z"/>'),
    casas2: ic('<path d="M3.5 10 12 3.5l8.5 6.5V20h-17Z"/><circle cx="12" cy="14" r="2.2"/>'),
    proposito: ic('<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="5"/>'),
    semente: ic('<path d="M12 21v-8"/><path d="M12 13c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z"/><path d="M12 15c0-3-2.2-5-5.5-5 0 3 2.2 5 5.5 5Z"/>')
  };
  for (const sec of rel.querySelectorAll('section[id], div[id]')) {
    const h = sec.querySelector('h2'); const g = SECG[sec.id];
    if (h && g && !(h.previousElementSibling && h.previousElementSibling.classList.contains('sec-g'))) h.insertAdjacentHTML('beforebegin', `<span class="sec-g" aria-hidden="true">${g}</span>`);
  }
  for (const box of rel.querySelectorAll('.wheelbox')) {
    box.querySelector('.viewtog').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of box.querySelectorAll('.viewtog button')) x.setAttribute('aria-pressed', String(x === b));
      box.querySelector('.wb-wheel').classList.toggle('hidden', b.dataset.v !== 'm');
      box.querySelector('.postab').classList.toggle('hidden', b.dataset.v !== 't');
    };
  }
  const openK = k => { if (reportCtx && reportCtx.planets[k]) openInfo(planetInfo(k, reportCtx)); };
  rel.onclick = e => { const t = e.target.closest('[data-k]'); if (t && !t.closest('#intencoes')) openK(t.dataset.k); };
  rel.onkeydown = e => { const t = e.target.closest('.plbtn'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openK(t.dataset.k); } };
  // abas que abrem e fecham (acordeão nativo, acessível por teclado e leitor de tela)
  const navr = rel.querySelector('.navr'); if (navr) navr.remove();
  const secs = [...rel.querySelectorAll(':scope > section')].filter(sec => !sec.classList.contains('endbar') && sec.querySelector('h2'));
  secs.forEach((sec, i) => {
    const h = sec.querySelector('h2'), g = sec.querySelector('.sec-g');
    const d = document.createElement('details'); d.className = 'acc'; d.id = 'acc-' + sec.id; if (i === 0) d.open = true;
    const sm = document.createElement('summary');
    sm.innerHTML = `<span class="acc-g" aria-hidden="true">${g ? g.innerHTML : '✦'}</span><span class="acc-t">${h.textContent}</span><span class="acc-n">${i + 1} de ${secs.length}</span><span class="acc-i" aria-hidden="true"></span>`;
    sec.before(d); d.append(sm, sec);
    if (g) g.remove(); h.classList.add('acc-h');
    const nxt = document.createElement('div'); nxt.className = 'acc-next';
    if (i < secs.length - 1) nxt.innerHTML = `<button type="button" class="ghost acc-go">Próxima: ${secs[i + 1].querySelector('h2').textContent} ›</button>`;
    sec.append(nxt);
  });
  rel.addEventListener('click', e => {
    const b = e.target.closest('.acc-go'); if (!b) return;
    const cur = b.closest('details'); const next = cur.nextElementSibling;
    cur.open = false; if (next && next.tagName === 'DETAILS') { next.open = true; next.scrollIntoView({ behavior: 'smooth', block: 'start' }); next.querySelector('summary').focus({ preventScroll: true }); }
  });
  // barra fixa com PDF e cartão
  if (!rel.querySelector('.dock')) rel.insertAdjacentHTML('beforeend', `<div class="dock" role="region" aria-label="Levar o relatório"><button class="cta" type="button" data-act="pdf">⇩ <span class="lg">Baixar </span>PDF</button><button class="ghost" type="button" data-act="card">Cartão<span class="lg"> para stories</span></button></div>`);
  if (window.LapisRitmo) window.LapisRitmo.aplicar(rel);
  if (window.LapisConvite) window.LapisConvite.attach(rel, state.kind);
  if (window.LapisGlossario) window.LapisGlossario.attach(rel);
  if (window.LapisLeitor) window.LapisLeitor.attach(rel);
  for (const b of rel.querySelectorAll('[data-act=pdf]')) b.onclick = () => downloadPdf(reportCtx.file, b);
  for (const b of rel.querySelectorAll('[data-act=card]')) b.onclick = () => shareCard(reportCtx.card);
}

/* ---------- relatório: Onde o Sol renasce ---------- */
const PONTO_CURTO = { sol: 'o seu Sol', lua: 'a sua Lua', mercurio: 'o seu Mercúrio', venus: 'a sua Vênus', marte: 'o seu Marte', asc: 'o seu Ascendente', mc: 'o seu Meio do Céu' };
const PONTO_GL = { sol: '☉', lua: '☽', mercurio: '☿', venus: '♀', marte: '♂', asc: 'AC', mc: 'MC' };
const fmtDate = (d, tz, o) => new Intl.DateTimeFormat('pt-BR', { timeZone: tz, ...o }).format(d);
const tzName = tz => tz === 'America/Sao_Paulo' ? 'horário de Brasília' : 'hora local de ' + tz.split('/').pop().replace(/_/g, ' ');
const hm = (d, tz) => fmtDate(d, tz, { hour: '2-digit', minute: '2-digit' }).replace(':', 'h');

function diverse(list, key, max, n) {
  const cnt = {}, out = [];
  for (const x of list) { const k = key(x); if ((cnt[k] = (cnt[k] || 0) + 1) <= max) out.push(x); if (out.length >= n) break; }
  return out;
}
function cityLine(x, i) {
  const bad = x.score < 54;
  const why = (bad ? x.neg : x.pos).slice(0, 2).map(p => p.txt).join('. ');
  return `<div class="rrow"><span class="n">${i + 1}</span><span class="nm">${esc(x.city.name)}<small>${esc(x.city.label)}</small></span><div class="bar" role="img" aria-label="${x.score} de 100"><i class="${x.score >= 68 ? "nv-a" : x.score >= 54 ? "nv-b" : x.score >= 38 ? "nv-c" : "nv-d"}" style="width:${x.score}%"></i></div><span class="why"><b>${x.score}</b>/100<span class="lvl${bad ? ' bad' : ''}">${x.nivel}</span>${why ? ` · ${esc(why)}.` : ''}</span></div>`;
}

function renderSol(b) {
  const r = RS.report({ date: b.date, lat: b.lat, lon: b.lon, local: b.local }, CANDS, { year: +$('#ano').value, intencao: state.intencao, home: state.homeCity || b.city });
  const nome = b.nome ? esc(b.nome) : '';
  const userTz = (state.homeCity || b.city).tz;
  const br = diverse(r.ranked.filter(x => x.city.br), x => x.city.region, 2, 6);
  const mundo = diverse(r.ranked.filter(x => !x.city.br), x => x.city.region, 1, 6);
  const best = br[0] && (!mundo[0] || br[0].score >= mundo[0].score - 6) ? br[0] : mundo[0];
  const chOpts = [best, ...br.slice(0, 6), ...mundo.slice(0, 6), r.home].filter((x, i, a) => x && a.findIndex(y => y.city === x.city) === i);
  const second = br.filter(x => x !== best).slice(0, 2);
  const evitar = r.ranked.filter(x => x.city.br && x.score < 54).slice(-3).reverse();
  const sunSign = L.signOf(r.natalP.sol.lon);
  const casaSol = best.casaSol;
  const tema = TR.solCasa[casaSol];
  const ascSign = L.signOf(best.houses.asc);
  const el = TR.elemento[ascSign];
  const intent = state.intencao ? RS.INTENCOES[state.intencao].nome.toLowerCase() : null;
  const ano = r.when.getUTCFullYear();
  const dataTxt = fmtDate(r.when, userTz, { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ de /g, ' ').replace('.', '');
  reportCtx = { planets: r.rsP, houses: best.houses, rs: true, file: `Onde o Sol renasce ${ano}${b.nome ? ' - ' + b.nome : ''}.pdf`,
    card: { kicker: `Onde o Sol renasce · ${ano}`, nome: b.nome, title: best.city.name, sub: `${dataTxt}, ${hm(r.when, best.city.tz)} no horário local`, seed: tema.semente, planets: r.rsP, houses: best.houses } };

  const trans = r.transitos.map(t => {
    const tx = TR.transito[t.planeta];
    const fam = t.aspecto === 'conjuncao' ? 'conj' : t.aspecto === 'trigono' ? 'harm' : 'tens';
    return `<div class="t"><span class="g">${C.vs(C.GL[t.planeta])} ${TR.aspGlifo[t.aspecto]} ${PONTO_GL[t.ponto].length > 1 ? `<small style="font:700 20px var(--sans)">${PONTO_GL[t.ponto]}</small>` : C.vs(PONTO_GL[t.ponto])}</span><h3>${RS.NOMES[t.planeta]} ${TR.aspNome[t.aspecto]} ${PONTO_CURTO[t.ponto]}</h3><p class="tag">${tx.titulo}</p><p>${tx[fam]}, tocando ${TR.ponto[t.ponto]}.</p></div>`;
  }).join('') || `<div class="t"><h3>Um ano sem grandes trânsitos</h3><p>Nenhum planeta lento toca com força os pontos principais do seu mapa neste retorno. É um ano para consolidar e escolher com liberdade.</p></div>`;

  // o que a alma pede no ano: Ascendente do ano e regente esotérico (Vulcano anda com o Sol; a Terra é o ponto oposto a ele)
  const [gk, gNome] = window.LapisTextosVocacao.guia[ascSign];
  const casaGuia = L.houseOf(gk === 'vulcano' ? r.rsP.sol.lon : gk === 'terra' ? L.norm(r.rsP.sol.lon + 180) : r.rsP[gk].lon, best.houses.cusps);
  const domRS = (() => {
    if (!window.LapisDom) return '';
    const H = best.houses, P = r.rsP, sign = k => L.signOf(P[k].lon), casa = {};
    for (const k in P) casa[k] = L.houseOf(P[k].lon, H.cusps);
    const R0 = { P, H, sign, casa, finais: [] };
    const D = LapisDom.calc(L, R0, window.LapisTextosAlma2);
    return `<p style="margin-top:28px">O mapa do ano também tem um planeta mais forte. Em ${esc(best.city.name)}, é <b>${C.NM[D.d1]}</b>: ${LapisDom.TX[D.d1].ano}.</p>`;
  })();
  const home = r.home;
  const homeBad = home.score < 54;
  const firstT = r.transitos[0];

  $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Onde passar meu aniversário · ${ano}${nome ? ' · ' + nome : ''}</p>
   <h1>${casaSol === 10 ? 'Seu Sol ao meio‑dia' : esc(tema.tema)}</h1>
   <p class="lead">${best.score < 54 ? 'Este é um ano de céu exigente em quase todo lugar. A opção menos difícil é estar em' : `Para o seu ano solar começar com ${casaSol === 10 ? 'o Sol no alto do mapa' : 'o melhor céu possível'}, esteja em`} <strong>${esc(best.city.name)}</strong>${second.length ? ` ou em <strong>${second.map(x => esc(x.city.name)).join('</strong> ou <strong>')}</strong>` : ''} no instante em que o Sol volta ao seu grau natal.</p>
   <div class="when">
    <div><b>${dataTxt}</b><span>${fmtDate(r.when, userTz, { weekday: 'long' })}, o seu aniversário solar</span></div>
    <div><b>${hm(r.when, userTz)}</b><span>${tzName(userTz)} (${fmtDate(r.when, 'UTC', { hour: '2-digit', minute: '2-digit' })} UTC)</span></div>
   </div>
   <p class="meta">Sol natal a ${L.fmt(r.natalP.sol.lon)} · nascimento em ${pad(b.local.d)}/${pad(b.local.m)}/${b.local.y}, ${pad(b.local.hh)}h${pad(b.local.mm)}, ${esc(b.city.name)}.</p>
  </div>
  ${wheelBlock(r.rsP, best.houses, { highlight: ['sol', 'jupiter'], label: `Mandala da Revolução Solar em ${best.city.name}` })}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>Onde estar</h3><p><b>${esc(best.city.name)}</b>, nota ${best.score} de 100. ${esc((best.pos[0] || { txt: '' }).txt)}.</p></div>
 <div><h3>O tema do ano</h3><p>${esc(tema.tema)}. Ascendente do ano em ${L.SIGNS[ascSign]}.</p></div>
 <div><h3>O céu que vem junto</h3><p>${firstT ? `${RS.NOMES[firstT.planeta]} ${TR.aspNome[firstT.aspecto]} ${PONTO_CURTO[firstT.ponto]}: ${TR.transito[firstT.planeta].titulo}.` : 'Um ano sem grandes trânsitos, livre para construir.'}</p></div>
</div></div>
<nav class="navr" aria-label="Seções"><a href="#ano">O ano</a><a href="#cidades">Cidades</a><a href="#casa">Se ficar em casa</a><a href="#mundo">No mundo</a><a href="#chaves">As 4 chaves</a><a href="#alma">A alma do ano</a><a href="#metodo">Método</a></nav>

<section class="band" id="ano"><div class="in">
 <h2>Os céus do ano que vão com você a qualquer lugar</h2>
 <p>O lugar escolhe a casa onde cada tema acontece. Os temas em si chegam de todo modo.</p>
 <div class="three">${trans}</div>
 ${domRS}
</div></section>

<section class="band" id="cidades" style="padding-top:0"><div class="in">
 <h2>As melhores cidades${intent ? ' para ' + esc(intent) : ''}</h2>
 <p>Cada cidade recebe uma <b>nota de 0 a 100</b> pelas regras da Revolução Solar relocada, que olham:</p>
 <ul class="pontos"><li>onde caem o <b>Sol, Júpiter e Vênus</b>;</li><li>onde ficam <b>Marte e Saturno</b>;</li><li>em que casa do seu mapa natal cai o <b>Ascendente do ano</b>.</li></ul>
 <div class="cols">
  <div><h3>No Brasil</h3>${br[0] && br[0].score < 54 ? `<p class="note">Neste aniversário, nenhuma cidade brasileira chega a uma nota boa: o mesmo céu desfavorável se repete em todo o país. As cidades abaixo são as menos difíceis. Se puder viajar, veja as opções no mundo.</p>` : ''}<div class="rank">${br.map(cityLine).join('')}</div></div>
  <div><h3>No mundo</h3><div class="rank">${mundo.map(cityLine).join('')}</div></div>
 </div>
 ${evitar.length ? `<h3 style="margin-top:36px">Pontos de atenção</h3><p>Lugares onde o céu deste aniversário fica mais exigente. Não é proibição: é um convite a ir com mais consciência.</p><div class="rank">${evitar.map((x, i) => cityLine(x, i)).join('').replace(/class="n">\d+/g, 'class="n">·')}</div>` : ''}
</div></section>

<section class="band" id="casa" style="padding-top:0"><div class="in">
 <h2>E se eu ficar em casa?</h2>
 <div class="home">
  <div>
   <p>Em <strong>${esc(home.city.name)}</strong> o seu ano começa com nota ${home.score}, ${home.nivel.toLowerCase()}. ${homeBad ? 'O céu fica mais exigente aqui, mas um ano exigente também é um ano de crescimento. Viva-o com consciência:' : 'É um bom lugar para receber o seu Sol:'}</p>
   <ul>${home.pos.slice(0, 2).map(p => `<li>${esc(p.txt)}.</li>`).join('')}${home.neg.slice(0, 2).map(p => `<li>${esc(p.txt)}.</li>`).join('')}</ul>
   <p class="tech" style="margin-top:10px">Ascendente do ano em ${L.SIGNS[L.signOf(home.houses.asc)]}, Sol na casa ${home.casaSol}.</p>
  </div>
  <div class="score">${home.score}<small>${home.nivel}</small></div>
 </div>
</div></section>

<section class="band world" id="mundo"><div class="in">
 <h2>O mapa do mundo para o seu aniversário</h2>
 <p>Cada ponto é uma cidade. Quanto mais dourado, melhor o céu do seu retorno solar ali.</p>
 <svg id="mapa" viewBox="0 0 1000 470" role="img" aria-label="Mapa-múndi de pontos com a nota de cada cidade">${worldDots(r.ranked)}</svg>
 <div class="legend"><span style="--c:#ffd56a">Excelente e muito bom</span><span style="--c:#8fa8ff">Bom</span><span style="--c:#d99a4e">Com ressalvas</span><span style="--c:#e0614a">Exigente</span></div>
</div></section>

<section class="band" id="chaves" style="padding-top:0"><div class="in">
 <h2>O mapa do ano em quatro chaves</h2>
 <p>Em cada cidade, os planetas do ano caem em casas diferentes da vida. <span class="noprint">Escolha a cidade. </span>Veja onde o ano pede o seu coração, a sua energia, o seu esforço e onde ele abre portas.</p>
 <div class="ch-pick">
  <label for="ch-sel">Cidade</label>
  <select id="ch-sel">${chOpts.map((x, i) => `<option value="${i}">${esc(x.city.name)}${x.city.manual ? '' : ', ' + esc(x.city.label)} · nota ${x.score}</option>`).join('')}</select>
  <div class="ac"><input id="ch-city" autocomplete="off" placeholder="Ou digite outra cidade" role="combobox" aria-expanded="false" aria-controls="ch-list" aria-label="Buscar outra cidade"><ul id="ch-list" role="listbox" class="hidden"></ul></div>
 </div>
 <button type="button" class="linkb" id="ch-man-open" aria-expanded="false" aria-controls="ch-man">ou inserir coordenadas</button>
 <div class="man hidden" id="ch-man">
  <div class="man-g">
   <label>Nome do lugar <span>(opcional)</span><input id="ch-man-nome" placeholder="Ex.: Mercedes, Uruguai"></label>
   <label>Latitude<input id="ch-man-lat" placeholder="Ex.: -33,25"></label>
   <label>Longitude<input id="ch-man-lon" placeholder="Ex.: -58,03"></label>
  </div>
  <div class="man-a"><button type="button" class="ghost" id="ch-man-ok">Ver a nota e as chaves</button><span class="err" id="ch-man-err" role="alert"></span></div>
 </div>
 <div id="ch-nota" aria-live="polite">${notaHtml(best)}</div>
 <div class="four" id="ch-cards" aria-live="polite">${chavesHtml(r.rsP, best.houses, best.city.name)}</div>
</div></section>

<section class="band soul" id="alma"><div class="in">
 <div>
  <h2>A alma do ano</h2>
  <p><b>${esc(tema.tema)}.</b> ${esc(tema.texto)}</p>
  <p>${esc(TR.ascSigno[ascSign])} ${esc(TR.almaAno[TR.elemento[sunSign]])}</p>
  <p>${TR.chave[ascSign]} Para Alice Bailey, o regente esotérico de ${L.SIGNS[ascSign]} é ${gNome}. Em ${esc(best.city.name)}, ele está ${TR.chaveSala[casaGuia]}.</p>
 </div>
 <blockquote>${esc(tema.semente)}<cite>Frase-semente para guardar durante o ano</cite></blockquote>
</div></section>



<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o relatório completo em PDF, ou compartilhe o cartão do seu ano com quem você ama.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-kind-rel="alma">Fazer meu Mapa da Alma</button></div>
</div></section>`;
  $('[data-kind-rel=alma]').onclick = () => { state.kind = 'alma'; compute(); };
  bindChaves(r, chOpts);
}


/* Quatro chaves do mapa da Revolução Solar (Lua, regente do Ascendente, Saturno e Júpiter). */
function chaves(P, H) {
  const casa = k => L.houseOf(P[k].lon, H.cusps);
  const campo = n => TA.casa[n].campo;
  const sala = n => `Casa ${n}, ${TA.casa[n].nome.toLowerCase()}`; // nome simples da casa
  const reg = TA && window.LapisTextosAlma2 ? window.LapisTextosAlma2.regente[L.signOf(H.asc)] : 'sol';
  const nL = casa('lua'), nR = casa(reg), nS = casa('saturno'), nJ = casa('jupiter');
  return [
    { k: 'lua', titulo: 'Onde mora o coração', tag: sala(nL), texto: `A Lua do ano mostra o que vai pedir cuidado e emoção: <b>${campo(nL)}</b>. É aqui que você vai sentir mais, e onde vale se nutrir.` },
    ['jupiter', 'saturno'].includes(reg)
      ? { k: 'sol', titulo: 'Onde você brilha', tag: sala(casa('sol')), texto: `O Sol do ano mostra onde está o centro da sua vida nestes doze meses: <b>${campo(casa('sol'))}</b>. É aqui que você vai se reconhecer.` }
      : { k: reg, titulo: 'Para onde vai a energia', tag: `${NOMES[reg]}, regente do Ascendente · ${sala(nR)}`, texto: `O regente do Ascendente do ano aponta o destino da sua energia: <b>${campo(nR)}</b>. É por aqui que a sua vontade pede para se mover.` },
    { k: 'saturno', titulo: 'Onde o ano pede esforço', tag: sala(nS) + (reg === 'saturno' ? ' · regente do Ascendente do ano' : ''), texto: `Saturno mostra onde o ano cobra paciência e responsabilidade: <b>${campo(nS)}</b>. Como ensina Liz Greene, é também onde você amadurece e constrói algo que fica.` },
    { k: 'jupiter', titulo: 'Onde o ano abre portas', tag: sala(nJ) + (reg === 'jupiter' ? ' · regente do Ascendente do ano' : ''), texto: `Júpiter mostra onde a vida se expande e a confiança cresce: <b>${campo(nJ)}</b>. O que você recebe aqui fica maior quando é partilhado.` }
  ];
}

function chavesHtml(P, H, nome) {
  return `<p class="ch-city" style="grid-column:1/-1">Chaves do ano em <b>${esc(nome)}</b></p>` + chaves(P, H).map(c => `<div class="t"><span class="g">${C.vs(C.GL[c.k])}</span><h3>${c.titulo}</h3><p class="tag">${c.tag}</p><p>${c.texto}</p></div>`).join('');
}
/* Nota de uma cidade (mesmas regras do ranking). */
function notaHtml(x) {
  const cls = x.score >= 68 ? 'nv-a' : x.score >= 54 ? 'nv-b' : x.score >= 38 ? 'nv-c' : 'nv-d';
  const motivos = [...(x.pos || []).slice(0, 2).map(p => `<li class="ok">${esc(p.txt)}.</li>`), ...(x.neg || []).slice(0, 2).map(p => `<li class="no">${esc(p.txt)}.</li>`)].join('');
  return `<div class="ch-nota"><div class="score">${x.score}<small>${esc(x.nivel)}</small></div><div><p><b>Nota em ${esc(x.city.name)}:</b> ${x.score} de 100, ${esc(x.nivel.toLowerCase())}.</p><div class="bar"><i class="${cls}" style="width:${x.score}%"></i></div>${motivos ? `<ul>${motivos}</ul>` : ''}</div></div>`;
}
function bindChaves(r, opts) {
  const sel = $('#ch-sel'), inp = $('#ch-city'); if (!sel) return;
  const avalia = c => {
    const known = opts.find(x => x.city === c); if (known) return known;
    const h = L.houses(r.when, c.lat, c.lon);
    const sc = RS.scoreCity(r.rsP, h, r.natalH.cusps, state.intencao);
    return { city: c, houses: h, ...sc, nivel: RS.nivel(sc.score) };
  };
  const show = c => {
    if (!c) return; const x = avalia(c);
    $('#ch-nota').innerHTML = notaHtml(x);
    $('#ch-cards').innerHTML = chavesHtml(r.rsP, x.houses, c.manual ? c.name : `${c.name}, ${c.label}`);
    if (window.LapisRitmo) LapisRitmo.aplicar($('#ch-cards'));
    if (window.LapisGlossario) { LapisGlossario.atualizar($('#ch-nota')); LapisGlossario.atualizar($('#ch-cards')); }
  };
  sel.onchange = () => { show(opts[+sel.value].city); inp.value = ''; };
  autocomplete(inp, $('#ch-list'), c => { if (c) show(c); });
  const box = $('#ch-man');
  $('#ch-man-open').onclick = () => { box.classList.toggle('hidden'); $('#ch-man-open').setAttribute('aria-expanded', String(!box.classList.contains('hidden'))); if (!box.classList.contains('hidden')) $('#ch-man-lat').focus(); };
  $('#ch-man-ok').onclick = () => {
    const lat = parseCoord($('#ch-man-lat').value, true), lon = parseCoord($('#ch-man-lon').value, false), err = $('#ch-man-err');
    if (isNaN(lat)) { err.textContent = 'Confira a latitude (ex.: -33,25).'; return; }
    if (isNaN(lon)) { err.textContent = 'Confira a longitude (ex.: -58,03).'; return; }
    err.textContent = '';
    const nome = $('#ch-man-nome').value.trim() || `${Math.abs(lat).toFixed(2)}°${lat < 0 ? 'S' : 'N'} ${Math.abs(lon).toFixed(2)}°${lon < 0 ? 'O' : 'L'}`;
    const near = nearestCity(lat, lon);
    show({ name: nome, region: '~', label: 'coordenadas', lat, lon, tz: near.tz, manual: true, cand: false, br: false, key: fold(nome) });
    inp.value = nome;
    box.classList.add('hidden'); $('#ch-man-open').setAttribute('aria-expanded', 'false');
  };
}

function worldDots(ranked) {
  const X = lon => (lon + 180) / 360 * 1000, Y = lat => (75 - lat) / 135 * 470;
  const col = s => s >= 68 ? '#ffd56a' : s >= 54 ? '#8fa8ff' : s >= 38 ? '#d99a4e' : '#e0614a';
  let s = '<g opacity=".25" stroke="#8fa8ff" stroke-width=".6">';
  for (let la = -60; la <= 75; la += 15) s += `<line x1="0" x2="1000" y1="${Y(la).toFixed(1)}" y2="${Y(la).toFixed(1)}"/>`;
  for (let lo = -180; lo <= 180; lo += 30) s += `<line y1="0" y2="470" x1="${X(lo).toFixed(1)}" x2="${X(lo).toFixed(1)}"/>`;
  s += '</g>';
  for (const x of [...ranked].reverse()) s += `<circle cx="${X(x.city.lon).toFixed(1)}" cy="${Y(x.city.lat).toFixed(1)}" r="${x.score >= 68 ? 5 : 3.6}" fill="${col(x.score)}"><title>${esc(x.city.name)}: ${x.score}</title></circle>`;
  const top = [];
  for (const x of ranked) { if (top.length >= 5) break; if (top.every(t => Math.hypot(X(t.city.lon) - X(x.city.lon), Y(t.city.lat) - Y(x.city.lat)) > 70)) top.push(x); }
  for (const x of top) s += `<circle cx="${X(x.city.lon).toFixed(1)}" cy="${Y(x.city.lat).toFixed(1)}" r="7" fill="none" stroke="#fff" stroke-width="1.5"/><text x="${(X(x.city.lon) + 10).toFixed(1)}" y="${(Y(x.city.lat) + 5).toFixed(1)}" fill="#fff" font-size="15" font-weight="600" font-family="Manrope, sans-serif">${esc(x.city.name)}</text>`;
  return s;
}

/* ---------- cartão para stories (1080 × 1920) ---------- */
async function shareCard(c) {
  if (window.LapisMedida) LapisMedida.track('cartao_' + state.kind);
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(W * .75, H * .12, 40, W * .5, H * .5, H * .9);
  grd.addColorStop(0, '#2d4fc4'); grd.addColorStop(.35, '#1f3a9e'); grd.addColorStop(.7, '#0b1236'); grd.addColorStop(1, '#070c26');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) { g.globalAlpha = .2 + rnd() * .7; g.fillStyle = rnd() < .1 ? '#ffe3a1' : '#fff'; g.beginPath(); g.arc(rnd() * W, rnd() * H, rnd() * 1.8 + .4, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  // mandala
  let svg = C.mandala({ planets: c.planets, houses: c.houses, highlight: ['sol'], label: '' });
  svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" ').replace(/(<svg[^>]*>)/, `$1<style>*{color:#e8ebfa}.m-out,.m-ring,.m-in{fill:none;stroke:#e8ebfa}.m-ring{opacity:.5}.m-in{opacity:.35}.m-tick,.m-deg{stroke:#e8ebfa;opacity:.45}.m-cusp{stroke:#e8ebfa;opacity:.25}.m-axis{stroke:#d9a521;stroke-width:2}.m-sign,.m-pl{fill:#e8ebfa;font-family:'Noto Sans Symbols','Apple Symbols','Segoe UI Symbol',sans-serif}.m-sign{font-size:26px}.m-pl{font-size:27px}.m-pl.hi{fill:#ffd56a}.m-hn{fill:#e8ebfa;opacity:.55;font:13px sans-serif}.m-lab{fill:#d9a521;font:700 14px sans-serif}.m-pt{stroke:#e8ebfa;stroke-width:1.5}.m-pt.hi{stroke:#ffd56a}.m-asp.harm{stroke:#6f9bff}.m-asp.tens{stroke:#e0614a}.m-r{font:12px sans-serif}</style>`).replace(/currentColor/g, '#e8ebfa');
  const img = new Image();
  await new Promise(res => { img.onload = res; img.onerror = res; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  try { g.drawImage(img, 90, 560, 900, 900); } catch { }
  await document.fonts.ready;
  const center = (t, y, font, color) => { g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.fillText(t, W / 2, y); };
  const wrap = (t, y, font, color, maxW, lh) => { g.font = font; const words = t.split(' '); let line = '', lines = []; for (const w of words) { const tr = line ? line + ' ' + w : w; if (g.measureText(tr).width > maxW) { lines.push(line); line = w; } else line = tr; } lines.push(line); lines.forEach((l, i) => center(l, y + i * lh, font, color)); return y + lines.length * lh; };
  center('LÁPIS', 150, '600 44px Cinzel, serif', '#ffffff');
  center(c.kicker, 230, '600 34px Manrope, sans-serif', '#ffd56a');
  let y = wrap(c.title, 340, '600 104px "EB Garamond", serif', '#ffffff', 920, 104);
  wrap(c.sub, y + 10, '500 36px Manrope, sans-serif', '#dfe3f7', 900, 48);
  y = wrap(`“${c.seed}”`, 1530, 'italic 500 62px "EB Garamond", serif', '#ffffff', 900, 72);
  center(c.nome ? `${c.nome} · astrologia da alma` : 'astrologia da alma', y + 14, '500 30px Manrope, sans-serif', '#aeb7e3');
  center('Faça o seu, é grátis', y + 82, '600 32px Manrope, sans-serif', '#ffd56a');
  center('janicesilveira.github.io/lapis', y + 128, '600 36px Manrope, sans-serif', '#ffffff');
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  const file = new File([blob], 'lapis-cartao.png', { type: 'image/png' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Lápis' }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'lapis-cartao.png'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Cartão salvo nas suas imagens.');
}

/* ---------- PDF (a montagem das páginas está em js/pdf.js) ---------- */
function toast(msg, ms = 3000) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); return t; }
async function downloadPdf(filename, btn) {
  if (window.LapisMedida) LapisMedida.track('pdf_' + state.kind);
  btn = btn || document.querySelector('#v-rel [data-act=pdf]');
  const old = btn.innerHTML; btn.disabled = true; btn.textContent = 'Gerando PDF…';
  try { await window.LapisPdf.baixar($('#v-rel'), filename, (n, t) => { btn.textContent = `Página ${n} de ${t}…`; }); }
  catch (e) { console.error(e); toast('Não consegui gerar o PDF. Tente de novo em um computador.'); }
  finally { btn.disabled = false; btn.innerHTML = old; }
}
/* Ao recarregar a página numa leitura, ela volta sozinha; nos outros casos, começa na página inicial. */
mostrarGuardada();
{
  const st = history.state;
  if (!(st && st.v === 'rel' && !location.search && abrirGuardada(st.kind, true))) marcarInicio();
}
function marcarInicio() { if (history.state && history.state.v) history.replaceState({ v: 'inicio', sid: SID }, ''); }
window.LapisUI = { startForm, downloadPdf, shareCard, esc, show, state, toast, wheelBlock, setCtx: c => { reportCtx = c; } };
}
