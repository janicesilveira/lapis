/* Lápis — relatório Mapa da Alma. */
(function (root) {
  const ELS = ['fogo', 'terra', 'ar', 'agua'], MODS = ['cardinal', 'fixo', 'mutavel'];
  const PESO = { sol: 3, lua: 3, asc: 3, mercurio: 2, venus: 2, marte: 2, jupiter: 1, saturno: 1, mc: 1 };
  const NOMES = { sol: 'Sol', lua: 'Lua', mercurio: 'Mercúrio', venus: 'Vênus', marte: 'Marte', jupiter: 'Júpiter', saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron', nodoNorte: 'Nodo Norte', asc: 'Ascendente', mc: 'Meio do Céu' };
  const ORDEM = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'quiron', 'nodoNorte'];

  function compute(b) {
    const L = root.LapisAstro;
    const P = L.planets(b.date);
    const H = b.semhora ? null : L.houses(b.date, b.lat, b.lon);
    const sign = k => L.signOf(k === 'asc' ? H.asc : k === 'mc' ? H.mc : P[k].lon);
    // elementos e ritmos
    const el = { fogo: 0, terra: 0, ar: 0, agua: 0 }, md = { cardinal: 0, fixo: 0, mutavel: 0 };
    for (const k in PESO) { if ((k === 'asc' || k === 'mc') && !H) continue; const s = sign(k); el[ELS[s % 4]] += PESO[k]; md[MODS[s % 3]] += PESO[k]; }
    const elOrd = ELS.slice().sort((a, c) => el[c] - el[a]);
    const total = Object.values(el).reduce((a, c) => a + c, 0);
    const falta = ELS.filter(e => el[e] / total < 0.12);
    const mdOrd = MODS.slice().sort((a, c) => md[c] - md[a]);
    // casas dos planetas
    const casa = {};
    if (H) for (const k of ORDEM) if (P[k]) casa[k] = L.houseOf(P[k].lon, H.cusps);
    // aspectos
    const pts = ORDEM.filter(k => k !== 'nodoNorte' && k !== 'quiron').map(k => [k, P[k].lon]);
    if (H) { pts.push(['asc', H.asc]); pts.push(['mc', H.mc]); }
    const asp = [];
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      if ((pts[i][0] === 'asc' && pts[j][0] === 'mc')) continue;
      const a = L.aspect(pts[i][1], pts[j][1], 0.85);
      if (a) asp.push({ a: pts[i][1], b: pts[j][1], p1: pts[i][0], p2: pts[j][0], key: a.key, orb: a.orb, tipo: ['trigono', 'sextil'].includes(a.key) ? 'harm' : a.key === 'conjuncao' ? 'conj' : 'tens' });
    }
    const pessoais = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'asc'];
    const pesados = ['saturno', 'urano', 'netuno', 'plutao'];
    const tensao = asp.filter(x => x.tipo === 'tens' && ((pessoais.includes(x.p1) && pesados.includes(x.p2)) || (pessoais.includes(x.p2) && pesados.includes(x.p1)))).sort((a, c) => a.orb - c.orb)[0] || null;
    // aprofundamento
    const T2 = root.LapisTextosAlma2;
    const ang = L.norm(P.lua.lon - P.sol.lon);
    const fase = T2.fase.find(f => ang < f.ate);
    const diurno = H ? [7, 8, 9, 10, 11, 12].includes(L.houseOf(P.sol.lon, H.cusps)) : null;
    const motores = [];
    const lentos = ['jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'quiron'];
    for (const p of ['sol', 'lua', 'mercurio', 'venus', 'marte']) for (const o of lentos) {
      if (!P[o]) continue;
      const a = L.aspect(P[p].lon, P[o].lon, 0.8);
      if (!a || a.key === 'sextil' && a.orb > 3) continue;
      const fam = ['trigono', 'sextil'].includes(a.key) ? 'harm' : a.key === 'conjuncao' ? 'conj' : 'tens';
      const peso = (p === 'sol' || p === 'lua' ? 1.6 : 1) * (['saturno', 'plutao'].includes(o) ? 1.2 : 1) * (fam === 'tens' || fam === 'conj' ? 1.15 : 1) / (a.orb + 0.6);
      motores.push({ p, o, key: a.key, orb: a.orb, fam, peso });
    }
    motores.sort((a, c) => c.peso - a.peso);
    const sl = L.aspect(P.sol.lon, P.lua.lon, 0.8);
    const dign = [];
    for (const k of Object.keys(T2.dign)) { const s = sign(k), d = T2.dign[k]; for (const t of ['dom', 'exa', 'exi', 'que']) if (d[t].includes(s)) { dign.push({ k, t }); break; } }
    // dispositor final: segue a cadeia de regentes
    const disp = {};
    for (const k of ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno']) { let x = k, seen = new Set(); while (!seen.has(x)) { seen.add(x); const nx = T2.regente[sign(x)]; if (nx === x) break; x = nx; } disp[k] = T2.regente[sign(x)] === x ? x : null; }
    const finais = [...new Set(Object.values(disp).filter(Boolean))];
    const donoUnico = finais.length === 1 && Object.values(disp).every(Boolean); // só há dono final quando todas as cadeias terminam no mesmo planeta
    let fortuna = null;
    if (H) { const lon = diurno ? L.norm(H.asc + P.lua.lon - P.sol.lon) : L.norm(H.asc + P.sol.lon - P.lua.lon); fortuna = { lon, casa: L.houseOf(lon, H.cusps) }; }
    return { P, H, sign, el, md, elOrd, falta, mdOrd, casa, asp, tensao, total, fase, diurno, motores: motores.slice(0, 5), sl: sl && { key: sl.key, orb: sl.orb, fam: ['trigono', 'sextil'].includes(sl.key) ? 'harm' : sl.key === 'conjuncao' ? 'conj' : 'tens' }, dign, finais, donoUnico, fortuna };
  }

  function render(b, u) {
    const { $, esc, L, C } = u;
    const T = root.LapisTextosAlma, T2 = root.LapisTextosAlma2, UI = root.LapisUI;
    const r = compute(b);
    const { P, H, sign } = r;
    const sS = sign('sol'), sL = sign('lua'), sA = H ? sign('asc') : null, sM = H ? sign('mc') : null;
    const S = T.signo;
    const nome = b.nome ? esc(b.nome) : '';
    const e1 = r.elOrd[0], e2 = r.elOrd[1];
    const E = T.elemento;
    const parKey = [e1, e2].sort((a, c) => ELS.indexOf(a) - ELS.indexOf(c)).join('+');
    const tempNome = `${E[e1].temp}-${E[e2].temp.toLowerCase()}`;
    const XA = root.LapisAlmaExtra, X = XA.analisar(r, L);
    const xctx = { L, NOMES, T, T2, S, sS, sL, sA, glyph: k => C.vs(C.GL[k]), sg: i => C.vs(C.SG[i]) };
    const MI = root.LapisMito; const lista2 = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
    const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    const CH = H && root.LapisChaves ? root.LapisChaves.calcular(L, b.date, P, H) : null;
    const mais = (titulo, html) => `<details class="mais"><summary>${titulo}</summary>${html}</details>`; // detalhe para quem quer: fechado na tela, inteiro no PDF
    const R0 = r; const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2);
    const wheel = UI.wheelBlock(P, H, { aspects: r.asp.filter(x => x.tipo !== 'conj'), label: 'Mandala do mapa natal' });
    UI.setCtx({ planets: P, houses: H, rs: false, file: `Mapa da Alma${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Mapa da Alma', nome: b.nome, title: `${S[sS].nome} · ${S[sL].nome}${H ? ' · ' + S[sA].nome : ''}`, sub: `Sol, Lua${H ? ' e Ascendente' : ''} · alma de ${E[e1].nome.toLowerCase()}`, seed: H ? T2.lema[sA] : T.semente[sS], planets: P, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    // a conversa: casas, retrato e nodos em texto corrido
    const nn = sign('nodoNorte');
    const FALA = root.LapisConversa.criar(r, { L, NOMES, T, T2, eso: T.esoterico.map(e => e.regente), chave: CH, no: CH ? root.LapisChaves.no(r) : null, hemi: X.hemi });

    const ELG = { fogo: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 3L18 17H2Z" fill="none" stroke="#d2552c" stroke-width="2"/></svg>', terra: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 17L18 3H2Z M4.5 9H15.5" fill="none" stroke="#6f8a3a" stroke-width="2"/></svg>', ar: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 3L18 17H2Z M4.5 11H15.5" fill="none" stroke="#c9a227" stroke-width="2"/></svg>', agua: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 17L18 3H2Z" fill="none" stroke="#2f6fd0" stroke-width="2"/></svg>' };
    const bar = (lbl, v, max, cls = '') => `<div class="ebar"><span>${ELG[cls.replace('el-', '')] || ''}${lbl}</span><div class="bar"><i class="${cls}" style="width:${Math.round(v / max * 100)}%"></i></div><b>${Math.round(v / r.total * 100)}%</b></div>`;
    const maxEl = Math.max(...Object.values(r.el));
    const corpoIdx = [...new Set([sS, sA].filter(x => x !== null))];

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Mapa da Alma${nome ? ' · ' + nome : ''}</p>
   <h1>Sol em ${esc(S[sS].nome)}, Lua em ${esc(S[sL].nome)}${H ? `, Ascendente em ${esc(S[sA].nome)}` : ''}</h1>
   <p class="lead">Você é ${esc(tempNome.toLowerCase())}: uma alma de <strong>${E[e1].nome.toLowerCase()}</strong> com traço de <strong>${E[e2].nome.toLowerCase()}</strong>.</p>
   <div class="big3">${['sol', 'lua'].map(k => `<button type="button" data-k="${k}"><span class="g">${C.vs(C.GL[k])}</span>${NOMES[k]} em ${esc(S[sign(k)].nome)}</button>`).join('')}${H ? `<span class="chip"><b>AC</b> Ascendente em ${esc(S[sA].nome)}</span>` : ''}</div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}${b.semhora ? ', hora desconhecida' : `, ${String(b.local.hh).padStart(2, '0')}h${String(b.local.mm).padStart(2, '0')}`}, ${esc(b.city.name)}.${H ? ` Ascendente ${L.fmt(H.asc)}, Meio do Céu ${L.fmt(H.mc)}.` : ''}</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>O que você oferece</h3><p>${cap(S[sS].oferece)}.</p></div>
 <div><h3>${H ? 'Para onde a alma chama' : 'O que a alma pede'}</h3><p>${cap(H && sA !== sS ? S[sA].oferece : S[sL].pede)}.</p></div>
 ${CH ? `<div><h3>Por onde tudo passa</h3><p>${cap(root.LapisTextosChaves.via[CH.via].nome)}.</p></div>` : `<div><h3>Para onde você caminha</h3><p>${cap(S[nn].oferece)}.</p></div>`}
</div></div>
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra Ascendente, casas e o caminho da alma por Bailey, e a Lua pode estar no signo vizinho.</p>' : ''}

<section class="band" id="retrato"><div class="in">
 <h2>O retrato</h2>
 ${FALA.retrato(nome, DOM)}
 ${mais('Ver o desenho e a ficha técnica da carta', `<div class="dgrid"><figure class="dfig">${XA.desenhoSvg(r, X, xctx)}<figcaption>O arco dourado mostra onde estão os planetas; o tracejado, o espaço vazio.${X.tq.length ? ' O triângulo vermelho é a T-quadrada, onde três planetas se pressionam.' : ''}${H ? ' As linhas cruzadas são o horizonte (AC–DC) e o meridiano (MC–FC).' : ''}</figcaption></figure><div>${XA.retratoTexto(r, X, xctx)}</div></div>${XA.quadro(r, X, xctx, true)}`)}
</div></section>

${H && root.LapisChaves ? root.LapisChaves.secao(r, { L, NOMES, T, X: root.LapisTextosChaves, date: b.date }) : ''}

${H ? `<section class="band" id="casas" style="background:var(--card)"><div class="in">
 <h2>As casas da sua vida</h2>
 ${FALA.casas()}
</div></section>` : `<section class="band" id="casas" style="background:var(--card)"><div class="in">
 <h2>Os seus planetas</h2>
 ${FALA.semHora()}
</div></section>`}

<section class="band" id="tonica"><div class="in">
 <h2>O temperamento</h2>
 <div class="cols">
  <div>
   ${bar('Fogo · colérico', r.el.fogo, maxEl, 'el-fogo')}${bar('Terra · melancólico', r.el.terra, maxEl, 'el-terra')}${bar('Ar · sanguíneo', r.el.ar, maxEl, 'el-ar')}${bar('Água · fleumático', r.el.agua, maxEl, 'el-agua')}
  </div>
  <div><p>Os antigos diziam que cada pessoa é feita de quatro elementos, em medidas diferentes. No seu mapa há mais <b>${E[e1].nome.toLowerCase()}</b> e, em seguida, <b>${E[e2].nome.toLowerCase()}</b>: é o temperamento ${esc(tempNome.toLowerCase())}. ${T.mistura[parKey]} ${T.modalidade[r.mdOrd[0]].texto}</p></div>
 </div>
 ${(() => { const a = T2.ambelain[e1], o = T2.ambelain[T2.ambelain.oposto[e1]], e4 = r.elOrd[3]; return `<p style="margin-top:18px">Robert Ambelain lista os dons do ${a.nome.toLowerCase()}: ${a.dons}. Em excesso, eles viram ${a.excesso}. O que equilibra é aprender um pouco com o temperamento oposto, o ${o.nome.toLowerCase()}, que tem ${o.dons}.</p>
 <p>${T.jung[e1][0]} ${r.falta.includes(e4) ? '' : T.jung[e4][1]}${r.falta.map(f => ' ' + E[f].falta).join('')}</p>`; })()}
 <p>${T2.comunica[e1].fala} ${T2.comunica[e1].ouvir}</p><p>${T2.comunica[e1].cuida}</p>
</div></section>

<section class="band soul" id="caminho"><div class="in" style="display:block">
 <h2>O caminho da alma</h2>
 ${FALA.nodos()}
 ${H ? '' : '<p>A leitura esotérica de Alice Bailey parte do Ascendente, que depende da hora de nascimento. Se você descobrir a sua hora, volte aqui: a leitura fica muito mais completa.</p>'}
 <p>Os gregos contavam cada signo por meio de uma história. ${MI.simples[sS]} ${MI.casaLua[sL]}</p>
 ${(() => { const q = [[sS, 'o Sol'], [sL, 'a Lua']].concat(H ? [[sA, 'o Ascendente']] : []), em = n => q.filter(x => x[0] === n).map(x => x[1]), c = em(3), k = em(9); return c.length || k.length ? `<p>${MI.portas}${c.length ? ` Você tem ${lista2(c)} em Câncer: ${MI.portaDe[3]}.` : ''}${k.length ? ` Você tem ${lista2(k)} em Capricórnio: ${MI.portaDe[9]}.` : ''}</p>` : ''; })()}
 <p>O corpo também conta essa história. Cada signo corresponde a uma parte dele, e Annick de Souzenelle via em cada parte um sentido. ${corpoIdx.map((i, n) => `${n ? 'E' : 'No seu caso,'} ${S[i].nome} cuida d${T.corpo[i].parte}. ${T.corpo[i].texto}`).join(' ')}</p>
 <p>A astrologia mostra tendências, e quem escolhe é você. Para terminar, algumas perguntas para responder com calma:</p>
 <ol class="perguntas"><li>${S[sS].pergunta}</li>${sL !== sS ? `<li>${S[sL].pergunta}</li>` : ''}${H && sA !== sS && sA !== sL ? `<li>${S[sA].pergunta}</li>` : ''}${nn !== sS && nn !== sL && nn !== sA ? `<li>${S[nn].pergunta}</li>` : ''}</ol>
 <blockquote>${H ? `${T2.lema[sA]}<cite>Lema da alma para o seu Ascendente, a partir de Alice Bailey</cite>` : `${esc(T.semente[sS])}<cite>Frase-semente do seu Sol em ${S[sS].nome}</cite>`}</blockquote>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o seu Mapa da Alma em PDF para guardar e reler, ou compartilhe o cartão da sua alma.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" id="to-sol">Onde passar meu aniversário</button></div>
</div></section>`;
    // o quadro das doze casas leva à casa tocada e a abre
    document.querySelectorAll('.pano a').forEach(a => { a.onclick = e => { e.preventDefault(); const c = document.getElementById('casa-' + a.dataset.casa); c.open = true; c.scrollIntoView({ behavior: 'smooth', block: 'start' }); c.querySelector('summary').focus({ preventScroll: true }); }; });
    document.querySelector('#to-sol').onclick = () => UI.startForm('sol');
  }

  root.LapisAlma = { render, compute };
})(window);
