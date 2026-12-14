/* Lápis — interface. */
{
const L = window.LapisAstro, RS = window.LapisRS, C = window.LapisChart, TR = window.LapisTextosRS;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’`-]/g, '').toLowerCase();
const regionNames = (() => { try { return new Intl.DisplayNames(['pt-BR'], { type: 'region' }); } catch { return { of: x => x }; } })();

let DATA = null, CITIES = [], CANDS = [];
const state = { kind: 'sol', step: 1, birthCity: null, homeCity: null, intencao: null };
const STORE = 'lapis.v1';

/* ---------- dados ---------- */
const ready = Promise.all([
  fetch('data/cities.json').then(r => r.json()),
  fetch('data/chiron.json').then(r => r.json())
]).then(([cities, chiron]) => {
  DATA = cities;
  L.setChironTable(chiron);
  CITIES = cities.cities.map(c => {
    const br = !!(c[5] & 2);
    return { name: c[0], region: c[1], lat: c[2], lon: c[3], tz: cities.zones[c[4]], cand: !!(c[5] & 1), br, key: fold(c[0]), label: br ? c[1] : regionNames.of(c[1]) || c[1] };
  });
  CANDS = CITIES.filter(c => c.cand);
});

/* ---------- vistas ---------- */
function show(id) {
  for (const v of ['v-inicio', 'v-form', 'v-wait', 'v-rel']) $('#' + v).classList.toggle('hidden', v !== id);
  $('#btn-new').classList.toggle('hidden', id === 'v-inicio');
  window.scrollTo(0, 0);
}
$('#intro-wheel').innerHTML = introWheel();
$('#wait-wheel').innerHTML = introWheel();
function introWheel() {
  const t = new Date(); const p = L.planets(t);
  return C.mandala({ planets: p, houses: L.houses(t, -23.55, -46.63), label: 'Mandala com o céu deste momento' });
}
$('#go-start').onclick = () => $('#escolha').scrollIntoView({ behavior: 'smooth' });
$('#home-link').onclick = () => show('v-inicio');
$('#home-link').onkeydown = e => { if (e.key === 'Enter') show('v-inicio'); };
$('#btn-new').onclick = () => show('v-inicio');
for (const b of document.querySelectorAll('.choice')) b.onclick = () => startForm(b.dataset.kind);

/* ---------- formulário ---------- */
const yearNow = new Date().getFullYear();
$('#ano').innerHTML = [yearNow, yearNow + 1, yearNow + 2].map(y => `<option>${y}</option>`).join('');
$('#intencoes').innerHTML = Object.entries(RS.INTENCOES).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="false">${v.nome}</button>`).join('');
$('#intencoes').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  for (const x of $('#intencoes').children) x.setAttribute('aria-pressed', 'false');
  b.setAttribute('aria-pressed', String(on));
  state.intencao = on ? b.dataset.k : null;
};
$('#semhora').onchange = () => {
  const s = $('#semhora').checked;
  $('#hora').disabled = s; $('#semhora-note').classList.toggle('hidden', !s);
};

function steps() { return state.kind === 'sol' ? 2 : 1; }
function startForm(kind) {
  state.kind = kind; state.step = 1;
  restore();
  show('v-form'); renderStep();
}
function renderStep() {
  for (const s of document.querySelectorAll('.step')) s.classList.toggle('hidden', +s.dataset.step !== state.step);
  $('#steps-bar').innerHTML = Array.from({ length: steps() }, (_, i) => `<i class="${i < state.step ? 'on' : ''}"></i>`).join('');
  $('#next').textContent = state.step < steps() ? 'Continuar' : 'Ver minha leitura';
  $('#form-err').textContent = '';
}
$('#back').onclick = () => { if (state.step > 1) { state.step--; renderStep(); } else show('v-inicio'); };
$('#form').onsubmit = e => {
  e.preventDefault();
  const err = validate();
  if (err) { $('#form-err').textContent = err; return; }
  if (state.step < steps()) { state.step++; renderStep(); return; }
  save(); compute();
};
function validate() {
  if (state.step === 1) {
    if (!$('#data').value) return 'Informe a data de nascimento.';
    const y = +$('#data').value.slice(0, 4); if (y < 1900 || y > 2100) return 'A data precisa estar entre 1900 e 2100.';
    if (!$('#semhora').checked && !$('#hora').value) return 'Informe a hora ou marque "Não sei a hora".';
    if (state.kind === 'sol' && $('#semhora').checked) return 'Para o Onde o Sol renasce a hora é indispensável. Se não souber, comece pelo Mapa da Alma.';
    if (!state.birthCity) return 'Escolha a cidade de nascimento na lista que aparece ao digitar.';
  }
  return '';
}

/* autocompletar cidades */
function autocomplete(input, list, onPick) {
  let items = [], sel = -1;
  const close = () => { list.classList.add('hidden'); input.setAttribute('aria-expanded', 'false'); };
  const draw = () => {
    list.innerHTML = items.map((c, i) => `<li role="option" id="${list.id}-${i}" aria-selected="${i === sel}" data-i="${i}">${esc(c.name)}<small>${esc(c.label)}</small></li>`).join('');
    list.classList.toggle('hidden', !items.length); input.setAttribute('aria-expanded', String(!!items.length));
  };
  input.addEventListener('input', async () => {
    onPick(null);
    await ready;
    const q = fold(input.value.trim()); sel = -1;
    if (q.length < 2) { items = []; draw(); return; }
    const starts = [], has = [];
    for (const c of CITIES) { if (c.key.startsWith(q)) starts.push(c); else if (c.key.includes(q)) has.push(c); if (starts.length > 40) break; }
    const rank = c => (c.br ? 0 : 1) + (c.cand ? 0 : 0.5);
    items = starts.sort((a, b) => rank(a) - rank(b) || a.name.length - b.name.length).concat(has.sort((a, b) => rank(a) - rank(b))).slice(0, 8);
    draw();
  });
  input.addEventListener('keydown', e => {
    if (list.classList.contains('hidden')) return;
    if (e.key === 'ArrowDown') { sel = Math.min(items.length - 1, sel + 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && sel >= 0) { pick(items[sel]); e.preventDefault(); }
    else if (e.key === 'Escape') close();
  });
  list.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { pick(items[+li.dataset.i]); e.preventDefault(); } });
  input.addEventListener('blur', () => setTimeout(close, 150));
  function pick(c) { input.value = `${c.name}, ${c.label}`; onPick(c); close(); }
}
autocomplete($('#cidade'), $('#cidade-list'), c => {
  state.birthCity = c;
  $('#cidade-info').textContent = c ? `Latitude ${c.lat.toFixed(2)}°, longitude ${c.lon.toFixed(2)}°, fuso ${c.tz.replace(/_/g, ' ')}` : '';
});
autocomplete($('#mora'), $('#mora-list'), c => { state.homeCity = c; });

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify({ nome: $('#nome').value, data: $('#data').value, hora: $('#hora').value, semhora: $('#semhora').checked, cidade: state.birthCity && [state.birthCity.name, state.birthCity.region], mora: state.homeCity && [state.homeCity.name, state.homeCity.region], intencao: state.intencao }));
  } catch { }
}
async function restore() {
  let s; try { s = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch { }
  if (!s) return;
  await ready;
  const find = a => a && CITIES.find(c => c.name === a[0] && c.region === a[1]);
  $('#nome').value = s.nome || ''; $('#data').value = s.data || ''; $('#hora').value = s.hora || '';
  $('#semhora').checked = !!s.semhora; $('#semhora').onchange();
  const bc = find(s.cidade); if (bc) { state.birthCity = bc; $('#cidade').value = `${bc.name}, ${bc.label}`; }
  const hc = find(s.mora); if (hc) { state.homeCity = hc; $('#mora').value = `${hc.name}, ${hc.label}`; }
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
async function compute() {
  show('v-wait');
  const msgs = ['Posicionando os planetas…', 'Calculando as casas…', 'Procurando o instante do retorno do Sol…', 'Visitando as cidades…'];
  let i = 0; const timer = setInterval(() => { $('#wait-msg').textContent = msgs[++i % msgs.length]; }, 700);
  await ready;
  await new Promise(r => setTimeout(r, 1400));
  try {
    const b = birthInput();
    if (state.kind === 'sol') renderSol(b);
    else if (window.LapisAlma) window.LapisAlma.render(b, { $, esc, L, C, show });
    else $('#v-rel').innerHTML = `<section class="band"><div class="narrow"><h2>Mapa da Alma</h2><p>Esta leitura está sendo escrita e chega em breve. Enquanto isso, experimente o Onde o Sol renasce.</p><button class="cta" type="button" onclick="document.querySelector('[data-kind=sol]').click()">Onde o Sol renasce</button></div></section>`;
    show('v-rel');
  } catch (e) {
    console.error(e);
    show('v-form'); $('#form-err').textContent = 'Não consegui calcular com esses dados. Confira a data, a hora e a cidade.';
  } finally { clearInterval(timer); }
}

/* ---------- relatório: Onde o Sol renasce ---------- */
const PONTO_CURTO = { sol: 'o seu Sol', lua: 'a sua Lua', mercurio: 'o seu Mercúrio', venus: 'a sua Vênus', marte: 'o seu Marte', asc: 'o seu Ascendente', mc: 'o seu Meio do Céu' };
const PONTO_GL = { sol: '☉', lua: '☽', mercurio: '☿', venus: '♀', marte: '♂', asc: 'AC', mc: 'MC' };
const fmtDate = (d, tz, o) => new Intl.DateTimeFormat('pt-BR', { timeZone: tz, ...o }).format(d);
const tzName = tz => tz === 'America/Sao_Paulo' ? 'horário de Brasília' : 'hora local de ' + tz.split('/').pop().replace(/_/g, ' ');

function diverse(list, key, max, n) {
  const cnt = {}, out = [];
  for (const x of list) { const k = key(x); if ((cnt[k] = (cnt[k] || 0) + 1) <= max) out.push(x); if (out.length >= n) break; }
  return out;
}
function cityLine(x, i) {
  const bad = x.score < 54;
  const why = (bad ? x.neg : x.pos).slice(0, 2).map(p => p.txt).join('. ');
  return `<div class="rrow"><span class="n">${i + 1}</span><span class="nm">${esc(x.city.name)}<small>${esc(x.city.label)}</small></span><div class="bar" role="img" aria-label="${x.score} de 100"><i style="width:${x.score}%"></i></div><span class="why">${x.score}/100<span class="lvl${bad ? ' bad' : ''}">${x.nivel}</span> · ${esc(why)}.</span></div>`;
}

function renderSol(b) {
  const r = RS.report({ date: b.date, lat: b.lat, lon: b.lon, local: b.local }, CANDS, { year: +$('#ano').value, intencao: state.intencao, home: state.homeCity || b.city });
  const nome = b.nome ? esc(b.nome) : '';
  const userTz = (state.homeCity || b.city).tz;
  const br = diverse(r.ranked.filter(x => x.city.br), x => x.city.region, 2, 8);
  const mundo = diverse(r.ranked.filter(x => !x.city.br), x => x.city.region, 1, 8);
  const best = br[0] && (!mundo[0] || br[0].score >= mundo[0].score - 6) ? br[0] : mundo[0];
  const second = br.filter(x => x !== best).slice(0, 2);
  const evitar = r.ranked.filter(x => x.city.br && x.score < 54).slice(-4).reverse();
  const sunSign = L.signOf(r.natalP.sol.lon);
  const hl = ['sol', 'jupiter'];
  const wheel = C.mandala({ planets: r.rsP, houses: best.houses, highlight: hl, label: `Mandala da Revolução Solar em ${best.city.name}` });
  const casaSol = best.casaSol;
  const tema = TR.solCasa[casaSol];
  const ascSign = L.signOf(best.houses.asc);
  const el = TR.elemento[ascSign];
  const intent = state.intencao ? RS.INTENCOES[state.intencao].nome.toLowerCase() : null;

  const trans = r.transitos.map(t => {
    const tx = TR.transito[t.planeta];
    const fam = t.aspecto === 'conjuncao' ? 'conj' : t.aspecto === 'trigono' ? 'harm' : 'tens';
    return `<div class="t"><span class="g">${C.vs(C.GL[t.planeta])}${TR.aspGlifo[t.aspecto]}${PONTO_GL[t.ponto].length > 1 ? `<small style="font:600 22px Cinzel,serif">${PONTO_GL[t.ponto]}</small>` : C.vs(PONTO_GL[t.ponto])}</span><h3>${RS.NOMES[t.planeta]} ${TR.aspNome[t.aspecto]} ${PONTO_CURTO[t.ponto]}</h3><p class="tag">${tx.titulo}</p><p>${tx[fam]}, tocando ${TR.ponto[t.ponto]}.</p></div>`;
  }).join('') || `<div class="t"><h3>Um ano sem grandes trânsitos</h3><p>Nenhum planeta lento toca com força os pontos principais do seu mapa neste retorno. É um ano para consolidar e escolher com liberdade.</p></div>`;

  const home = r.home;
  const homeBad = home.score < 54;

  $('#v-rel').innerHTML = `
<header class="band hero" id="topo">
 <div class="in">
  <div>
   <p class="small" style="color:#c9d0f0;margin:0 0 6px">Onde o Sol renasce · ${r.when.getUTCFullYear()}${nome ? ' · ' + nome : ''}</p>
   <h1>${casaSol === 10 ? 'Seu Sol ao meio‑dia' : esc(tema.tema)}</h1>
   <p class="lead">Para o seu ano solar começar com ${casaSol === 10 ? 'o Sol no alto do mapa' : 'o melhor céu possível'}, esteja em <strong>${esc(best.city.name)}</strong>${second.length ? ` ou em <strong>${second.map(x => esc(x.city.name)).join('</strong> ou <strong>')}</strong>` : ''} no instante em que o Sol volta ao seu grau natal.</p>
   <div class="when">
    <div><b>${fmtDate(r.when, userTz, { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ de /g, ' ').replace('.', '')}</b><span>${fmtDate(r.when, userTz, { weekday: 'long' })}, o seu aniversário solar</span></div>
    <div><b>${fmtDate(r.when, userTz, { hour: '2-digit', minute: '2-digit' }).replace(':', 'h')}</b><span>${tzName(userTz)} (${fmtDate(r.when, 'UTC', { hour: '2-digit', minute: '2-digit' })} UTC)</span></div>
   </div>
   <p class="small" style="color:#c9d0f0">Sol natal a ${L.fmt(r.natalP.sol.lon)} · nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${String(b.local.hh).padStart(2, '0')}h${String(b.local.mm).padStart(2, '0')}, ${esc(b.city.name)}.</p>
  </div>
  <div>${wheel}</div>
 </div>
</header>
<nav class="navr" aria-label="Seções"><a href="#ano">O ano</a><a href="#cidades">Cidades</a><a href="#casa">Se ficar em casa</a><a href="#mundo">No mundo</a><a href="#alma">A alma do ano</a><a href="#ritual">O ritual</a><a href="#metodo">Método</a></nav>

<section class="band" id="ano"><div class="in">
 <h2>Os céus do ano que vão com você a qualquer lugar</h2>
 <p>O lugar escolhe a casa onde cada tema acontece. Os temas em si chegam de todo modo.</p>
 <div class="three">${trans}</div>
</div></section>

<section class="band" id="cidades" style="padding-top:0"><div class="in">
 <h2>As melhores cidades${intent ? ' para ' + esc(intent) : ''}</h2>
 <p>Cada cidade recebe uma nota de 0 a 100 conforme as regras da Revolução Solar relocada: onde caem o Sol, Júpiter e Vênus, onde ficam Marte e Saturno, e em que casa do seu mapa natal cai o Ascendente do ano.</p>
 <div class="cols">
  <div><h3>No Brasil</h3><div class="rank">${br.map(cityLine).join('')}</div></div>
  <div><h3>No mundo</h3><div class="rank">${mundo.map(cityLine).join('')}</div></div>
 </div>
 ${evitar.length ? `<h3 style="margin-top:32px">Pontos de atenção</h3><p>Lugares que a tradição pede para evitar neste aniversário. Não é proibição: é um céu mais exigente.</p><div class="rank">${evitar.map((x, i) => cityLine(x, i)).join('').replace(/class="n">\d+/g, 'class="n">·')}</div>` : ''}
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
 <div class="legend"><span style="--c:#ffd56a">Excelente e muito bom</span><span style="--c:#8fa8ff">Bom</span><span style="--c:#4a5a9a">Com ressalvas</span><span style="--c:#e0614a">Evitar</span></div>
</div></section>

<section class="band soul" id="alma"><div class="in">
 <div>
  <h2>A alma do ano</h2>
  <p><strong>${esc(tema.tema)}.</strong> ${esc(tema.texto)}</p>
  <p>${esc(TR.ascSigno[ascSign])}</p>
  <p>${esc(TR.almaAno[TR.elemento[sunSign]])}</p>
 </div>
 <blockquote>${esc(tema.semente)}<cite>Frase-semente para guardar durante o ano</cite></blockquote>
</div></section>

<section class="band" id="ritual" style="padding-top:0"><div class="in">
 <h2>O ritual do instante</h2>
 <p>O Ascendente do seu ano em ${esc(best.city.name)} é ${L.SIGNS[ascSign]}, signo de ${el === 'agua' ? 'água' : el}. Por isso o ritual usa ${el === 'fogo' ? 'a chama' : el === 'terra' ? 'a terra' : el === 'ar' ? 'a palavra e o sopro' : 'a água'}. Faça-o às ${fmtDate(r.when, best.city.tz, { hour: '2-digit', minute: '2-digit' }).replace(':', 'h')} no horário local.</p>
 <div class="rit">${TR.ritual[el].map((t, i) => `<div><b>${i + 1}</b><p>${esc(t)}</p></div>`).join('')}</div>
</div></section>

<section class="band meth" id="metodo"><div class="in cols">
 <div>
  <h2>Método</h2>
  <ul>
   <li>Revolução Solar relocada: o mapa do instante exato em que o Sol volta ao grau do seu nascimento, calculado para cada cidade.</li>
   <li>Regras de escolha de Alexandre Volguine e Ciro Discepolo, usadas no Brasil por Maricy Vogel: evitar Ascendente do ano nas casas 1, 6 e 12 natais, evitar Sol, Marte e Saturno nas casas 1, 6 e 12, buscar Sol e Júpiter nos ângulos.</li>
   <li>Posições planetárias pelo Astronomy Engine (teorias VSOP87 e ELP), conferidas contra a Swiss Ephemeris com diferença menor que um minuto de arco.</li>
   <li>Casas de Plácido, zodíaco tropical, Nodo verdadeiro. Fusos e horários de verão históricos da base oficial do seu navegador.</li>
  </ul>
 </div>
 <div>
  <h2>Leituras para ir além</h2>
  <ul>
   <li>Liz Greene, <em>Saturno</em> e <em>Os astros e o amor</em></li>
   <li>Stephen Arroyo, <em>Astrologia, psicologia e os quatro elementos</em></li>
   <li>Howard Sasportas, <em>As doze casas</em></li>
   <li>Alice Bailey, <em>Astrologia esotérica</em></li>
   <li>Ciro Discepolo, <em>Tratado prático de Revoluções Solares</em></li>
  </ul>
  <p class="small">A astrologia descreve tendências e convites. As escolhas continuam sendo suas.</p>
 </div>
</div></section>

<section class="band endbar"><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o relatório completo em PDF para guardar, imprimir ou mandar para quem você ama.</p>
 <div class="btns"><button class="cta" type="button" id="pdf">Baixar PDF</button><button class="ghost" type="button" id="to-alma">Fazer meu Mapa da Alma</button></div>
</div></section>`;
  document.querySelector('#v-rel .endbar .cta').onclick = () => downloadPdf(`Onde o Sol renasce ${r.when.getUTCFullYear()}${b.nome ? ' - ' + b.nome : ''}.pdf`);
  $('#to-alma').onclick = () => { state.kind = 'alma'; compute(); };
}

function worldDots(ranked) {
  const X = lon => (lon + 180) / 360 * 1000, Y = lat => (75 - lat) / 135 * 470;
  const col = s => s >= 68 ? '#ffd56a' : s >= 54 ? '#8fa8ff' : s >= 38 ? '#4a5a9a' : '#e0614a';
  let s = '<g opacity=".25" stroke="#8fa8ff" stroke-width=".6">';
  for (let la = -60; la <= 75; la += 15) s += `<line x1="0" x2="1000" y1="${Y(la).toFixed(1)}" y2="${Y(la).toFixed(1)}"/>`;
  for (let lo = -180; lo <= 180; lo += 30) s += `<line y1="0" y2="470" x1="${X(lo).toFixed(1)}" x2="${X(lo).toFixed(1)}"/>`;
  s += '</g>';
  const dots = [...ranked].reverse();
  for (const x of dots) s += `<circle cx="${X(x.city.lon).toFixed(1)}" cy="${Y(x.city.lat).toFixed(1)}" r="${x.score >= 68 ? 5 : 3.6}" fill="${col(x.score)}"><title>${esc(x.city.name)}: ${x.score}</title></circle>`;
  const top = [];
  for (const x of ranked) { if (top.length >= 5) break; if (top.every(t => Math.hypot(X(t.city.lon) - X(x.city.lon), Y(t.city.lat) - Y(x.city.lat)) > 70)) top.push(x); }
  for (const x of top) s += `<circle cx="${X(x.city.lon).toFixed(1)}" cy="${Y(x.city.lat).toFixed(1)}" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>`;
  for (const x of top) s += `<text x="${(X(x.city.lon) + 8).toFixed(1)}" y="${(Y(x.city.lat) + 4).toFixed(1)}" fill="#fff" font-size="15" font-family="EB Garamond, serif">${esc(x.city.name)}</text>`;
  return s;
}

/* ---------- PDF ---------- */
let pdfLib = null;
const loadScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
function loadPdfLib() {
  if (!pdfLib) pdfLib = Promise.all([loadScript('js/vendor/html2canvas.min.js'), loadScript('js/vendor/jspdf.umd.min.js')]);
  return pdfLib;
}
function toast(msg, ms = 3000) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); return t; }
/* Captura cada seção do relatório numa largura fixa de 900 px e monta um A4. */
async function downloadPdf(filename) {
  const btn = document.querySelector('#v-rel .endbar .cta'); const old = btn.textContent; btn.disabled = true; btn.textContent = 'Gerando PDF…';
  const box = document.createElement('div');
  box.className = 'pdf'; box.style.cssText = 'position:absolute;left:-10000px;top:0;width:900px;background:#fff';
  try {
    await loadPdfLib(); await document.fonts.ready;
    for (const sec of document.querySelectorAll('#v-rel > header, #v-rel > section')) box.appendChild(sec.cloneNode(true));
    document.body.appendChild(box);
    const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const PW = 210, PH = 297; let y = 0, first = true;
    for (const sec of box.children) {
      const cv = await window.html2canvas(sec, { scale: 2, backgroundColor: '#ffffff', windowWidth: 900, logging: false });
      const hmm = cv.height * PW / cv.width;
      if (hmm <= PH) {
        if (!first && y + hmm > PH) { pdf.addPage(); y = 0; }
        pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 0, y, PW, hmm); y += hmm; first = false;
      } else { // seção mais alta que a página: fatia
        if (!first) { pdf.addPage(); y = 0; }
        const slice = Math.floor(cv.width * PH / PW);
        for (let top = 0; top < cv.height; top += slice) {
          const c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = Math.min(slice, cv.height - top);
          const g = c2.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c2.width, c2.height); g.drawImage(cv, 0, -top);
          if (top > 0) pdf.addPage();
          const h = c2.height * PW / c2.width; pdf.addImage(c2.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, PW, h); y = h;
        }
        first = false;
      }
    }
    pdf.save(filename);
  } catch (e) { console.error(e); toast('Não consegui gerar o PDF. Tente de novo em um computador.'); }
  finally { box.remove(); btn.disabled = false; btn.textContent = old; }
}
window.LapisUI = { downloadPdf, esc, show, state, toast };
}
