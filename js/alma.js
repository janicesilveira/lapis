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
    let fortuna = null;
    if (H) { const lon = diurno ? L.norm(H.asc + P.lua.lon - P.sol.lon) : L.norm(H.asc + P.sol.lon - P.lua.lon); fortuna = { lon, casa: L.houseOf(lon, H.cusps) }; }
    return { P, H, sign, el, md, elOrd, falta, mdOrd, casa, asp, tensao, total, fase, diurno, motores: motores.slice(0, 5), sl: sl && { key: sl.key, orb: sl.orb, fam: ['trigono', 'sextil'].includes(sl.key) ? 'harm' : sl.key === 'conjuncao' ? 'conj' : 'tens' }, dign, finais, fortuna };
  }

  function render(b, u) {
    const { $, esc, L, C } = u;
    const T = root.LapisTextosAlma, T2 = root.LapisTextosAlma2, UI = root.LapisUI;
    const r = compute(b);
    const { P, H, sign } = r;
    const sS = sign('sol'), sL = sign('lua'), sA = H ? sign('asc') : null, sM = H ? sign('mc') : null;
    const S = T.signo;
    const nome = b.nome ? esc(b.nome) : '';
    const casaTxt = k => H ? `, na sala ${r.casa[k]} (${T.casa[r.casa[k]].nome.toLowerCase()})` : '';
    const posTxt = k => `${NOMES[k]} em ${L.SIGNS[sign(k)]}${casaTxt(k)}`;
    const glyph = k => C.vs(C.GL[k]);
    const e1 = r.elOrd[0], e2 = r.elOrd[1];
    const E = T.elemento;
    const parKey = [e1, e2].sort((a, c) => ELS.indexOf(a) - ELS.indexOf(c)).join('+');
    const tempNome = `${E[e1].temp}-${E[e2].temp.toLowerCase()}`;
    const XA = root.LapisAlmaExtra, X = XA.analisar(r, L);
    const xctx = { L, NOMES, T, T2, S, sS, sL, sA, glyph: k => C.vs(C.GL[k]) };
    const wheel = UI.wheelBlock(P, H, { aspects: r.asp.filter(x => x.tipo !== 'conj'), label: 'Mandala do mapa natal' });
    UI.setCtx({ planets: P, houses: H, rs: false, file: `Mapa da Alma${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Mapa da Alma', nome: b.nome, title: `${S[sS].nome} · ${S[sL].nome}${H ? ' · ' + S[sA].nome : ''}`, sub: `Sol, Lua${H ? ' e Ascendente' : ''} · alma de ${E[e1].nome.toLowerCase()}`, seed: T.semente[sS], planets: P, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    // caminho da alma (Bailey)
    let esoTxt = '';
    if (H) {
      const eso = T.esoterico[sA];
      let onde = '';
      if (eso.regente === 'vulcano') onde = 'Vulcano não é um planeta visível: trabalha escondido, junto do Sol, como o fogo da forja.';
      else if (eso.regente === 'terra') { const t = L.norm(P.sol.lon + 180); onde = `No seu mapa, a Terra está sempre oposta ao Sol: em ${L.SIGNS[L.signOf(t)]}, na sala ${L.houseOf(t, H.cusps)}.`; }
      else onde = `No seu mapa, ${NOMES[eso.regente]} está em ${L.SIGNS[sign(eso.regente)]}, na sala ${r.casa[eso.regente]}, ${T.casa[r.casa[eso.regente]].campo}. É ali que a alma pede para trabalhar.`;
      const MODS2 = ['cardinal', 'fixo', 'mutavel'];
      const cS = T2.cruz[MODS2[sS % 3]], cA = T2.cruz[MODS2[sA % 3]];
      esoTxt = `<p>${T2.lema[sA]}</p><p>${T2.possivel}</p><p>O seu Sol está na ${cS.nome}, ${cS.texto}. ${cS === cA ? 'O Ascendente está na mesma cruz, e por isso a alma e a personalidade falam a mesma língua.' : `O seu Ascendente está na ${cA.nome}, ${cA.texto}. A alma pede que você aprenda essa segunda língua.`}</p><p>Alice Bailey lê o Ascendente como a intenção da alma e o Sol como a personalidade. Para o Ascendente em ${L.SIGNS[sA]}, o regente esotérico é ${eso.texto}</p><p>${onde}</p>`;
    } else esoTxt = '<p>O caminho da alma, na leitura de Alice Bailey, parte do Ascendente, que depende da hora de nascimento. Com a hora, esta parte se completa.</p>';

    // nodos
    const nn = sign('nodoNorte');
    const eixo = H ? (() => { const h = r.casa.nodoNorte, o = (h + 5) % 12 + 1, a = Math.min(h, o), c = Math.max(h, o); return T.eixoNodal[`${a}-${c}`] + ` O Nodo Norte está na sala ${h}, ${T.casa[h].campo}; o Nodo Sul, na sala ${o}.`; })() : '';

    // sombra
    const na12 = H ? ORDEM.filter(k => r.casa[k] === 12 && k !== 'nodoNorte') : [];
    const elRel = (a, c) => a === c ? 'igual' : ([a, c].sort().join() === 'ar,fogo' || [a, c].sort().join() === 'agua,terra') ? 'amigo' : 'tenso';
    const PAPEL = T.planetaPapel;
    const dignTxt = d => T2.dignTexto[d.t];
    const ASP = { conjuncao: 'em conjunção com', oposicao: 'em oposição a', quadratura: 'em quadratura com', trigono: 'em trígono com', sextil: 'em sextil com' };

    // salas
    const salas = H ? T.casa.slice(1).map((c, i) => {
      const n = i + 1;
      const dentro = ORDEM.filter(k => r.casa[k] === n);
      const porta = L.signOf(H.cusps[i]);
      return `<div class="sala"><div class="sala-h"><b>${n}</b><div><h3>${c.nome}</h3><p class="tag">${c.campo}</p></div><span class="door" title="Signo na porta: ${L.SIGNS[porta]}">${C.vs(C.SG[porta])}</span></div><p>${c.texto}</p><p class="tech">Signo na porta: ${L.SIGNS[porta]}</p>${dentro.length ? `<ul class="plist">${dentro.map(k => `<li><span class="pg">${glyph(k)}</span><span><b>${NOMES[k]} em ${L.SIGNS[sign(k)]}</b>: ${T.planetaPapel[k]} se vive aqui.</span></li>`).join('')}</ul>` : '<p class="small">Sala sem planetas: o tema é vivido pelo regente do signo na porta.</p>'}</div>`;
    }).join('') : T.casa.slice(1).map((c, i) => `<div class="sala"><div class="sala-h"><b>${i + 1}</b><div><h3>${c.nome}</h3><p class="tag">${c.campo}</p></div></div><p>${c.texto}</p></div>`).join('');

    const ELG = { fogo: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 3L18 17H2Z" fill="none" stroke="#d2552c" stroke-width="2"/></svg>', terra: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 17L18 3H2Z M4.5 9H15.5" fill="none" stroke="#6f8a3a" stroke-width="2"/></svg>', ar: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 3L18 17H2Z M4.5 11H15.5" fill="none" stroke="#c9a227" stroke-width="2"/></svg>', agua: '<svg class="elg" viewBox="0 0 20 20"><path d="M10 17L18 3H2Z" fill="none" stroke="#2f6fd0" stroke-width="2"/></svg>' };
    const bar = (lbl, v, max, cls = '') => `<div class="ebar"><span>${ELG[cls.replace('el-', '')] || ''}${lbl}</span><div class="bar"><i class="${cls}" style="width:${Math.round(v / max * 100)}%"></i></div><b>${Math.round(v / r.total * 100)}%</b></div>`;
    const maxEl = Math.max(...Object.values(r.el)), maxMd = Math.max(...Object.values(r.md));
    const corpoIdx = [...new Set([sS, sA].filter(x => x !== null))];

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Mapa da Alma${nome ? ' · ' + nome : ''}</p>
   <h1>${esc(S[sS].nome)} no Sol, ${esc(S[sL].nome)} na Lua${H ? `, ${esc(S[sA].nome)} na porta` : ''}</h1>
   <p class="lead">Você é ${esc(tempNome.toLowerCase())}: uma alma de <strong>${E[e1].nome.toLowerCase()}</strong> com traço de <strong>${E[e2].nome.toLowerCase()}</strong>.</p>
   <div class="big3">${['sol', 'lua'].map(k => `<button type="button" data-k="${k}"><span class="g">${C.vs(C.GL[k])}</span>${NOMES[k]} em ${esc(S[sign(k)].nome)}</button>`).join('')}${H ? `<span class="chip"><b>AC</b> Ascendente em ${esc(S[sA].nome)}</span>` : ''}</div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}${b.semhora ? ', hora desconhecida' : `, ${String(b.local.hh).padStart(2, '0')}h${String(b.local.mm).padStart(2, '0')}`}, ${esc(b.city.name)}.${H ? ` Ascendente ${L.fmt(H.asc)}, Meio do Céu ${L.fmt(H.mc)}.` : ''}</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>Quem você é</h3><p>${esc(S[sS].sol)}</p></div>
 <div><h3>O que nutre você</h3><p>${esc(S[sL].lua)}</p></div>
 <div><h3>A pergunta da alma</h3><p>${esc(S[sS].pergunta)}</p></div>
</div></div>
<nav class="navr" aria-label="Seções"><a href="#quadro">Resumo</a><a href="#tonica">Temperamento</a><a href="#triade">A tríade</a><a href="#desenho">O desenho</a><a href="#campos">Os campos</a><a href="#motores">Os motores</a><a href="#desafios">Desafios e dons</a><a href="#caminho">O caminho</a><a href="#mestres">Os mestres</a><a href="#sombra">A sombra</a><a href="#vocacao">Vocação e amor</a><a href="#corpo">O corpo</a><a href="#salas">As 12 salas</a><a href="#sintese">Síntese</a><a href="#semente">Semente</a></nav>
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra Ascendente, casas e o caminho da alma por Bailey, e a Lua pode estar no signo vizinho.</p>' : ''}

${XA.quadro(r, X, xctx)}

<section class="band" id="tonica"><div class="in">
 <h2>A tônica e o seu temperamento</h2>
 <p>Os quatro elementos são as quatro energias da vida, como ensina Stephen Arroyo: o <b>fogo</b> é ${E.fogo.funcao}; a <b>terra</b>, ${E.terra.funcao}; o <b>ar</b>, ${E.ar.funcao}; a <b>água</b>, ${E.agua.funcao}. A medicina antiga ligou cada um a um temperamento. A contagem abaixo pesa mais o Sol, a Lua e o Ascendente.</p>
 <div class="cols">
  <div>
   <h3>Os elementos</h3>
   ${bar('Fogo · colérico', r.el.fogo, maxEl, 'el-fogo')}${bar('Terra · melancólico', r.el.terra, maxEl, 'el-terra')}${bar('Ar · sanguíneo', r.el.ar, maxEl, 'el-ar')}${bar('Água · fleumático', r.el.agua, maxEl, 'el-agua')}
   <h3 style="margin-top:22px">Os ritmos</h3>
   ${bar('Cardinal', r.md.cardinal, maxMd)}${bar('Fixo', r.md.fixo, maxMd)}${bar('Mutável', r.md.mutavel, maxMd)}
   <p class="small" style="margin-top:8px">${T.modalidade[r.mdOrd[0]].texto}</p>
  </div>
  <div>
   <div class="t"><span class="tag">Seu temperamento</span><h3 style="font-size:26px">${esc(tempNome)}</h3><p>${E[e1].tempTexto}</p><p style="margin-top:10px">${T.mistura[parKey]}</p>${r.falta.map(f => `<p style="margin-top:10px"><b>O elemento que pede atenção: ${E[f].nome.toLowerCase()}.</b> ${E[f].falta}</p>`).join('')}</div>
  </div>
 </div>
</div></section>

<section class="band" id="triade" style="padding-top:0"><div class="in">
 <h2>A tríade: propósito, alma e porta</h2>
 <div class="three">
  <div class="t"><span class="g">${glyph('sol')}</span><h3>O Sol em ${S[sS].nome}</h3><p class="tag">o propósito consciente${casaTxt('sol')}</p><p>${S[sS].sol}</p><p class="tech" style="margin-top:10px">Oferece ${S[sS].oferece}. Pede ${S[sS].pede}.</p></div>
  <div class="t"><span class="g">${glyph('lua')}</span><h3>A Lua em ${S[sL].nome}</h3><p class="tag">a memória e o que nutre${casaTxt('lua')}</p><p>${S[sL].lua}</p><p class="tech" style="margin-top:10px">Oferece ${S[sL].oferece}. Pede ${S[sL].pede}.</p>${(P.lua.lon % 30 < 1.5 || P.lua.lon % 30 > 28.5) ? `<p class="small" style="margin-top:10px">A Lua está quase na troca de signo, perto de ${S[(P.lua.lon % 30 < 15 ? sL + 11 : sL + 1) % 12].nome}. Leia também esse signo: os dois falam de você.</p>` : ''}</div>
  ${H ? `<div class="t"><span class="g" style="font:600 30px Cinzel,serif">AC</span><h3>O Ascendente em ${S[sA].nome}</h3><p class="tag">a porta de entrada</p><p>${S[sA].asc}</p><p class="tech" style="margin-top:10px">Oferece ${S[sA].oferece}. Pede ${S[sA].pede}.</p></div>` : ''}
 </div>
</div></section>

<section class="band" id="desenho" style="padding-top:0"><div class="in">
 <h2>O desenho da sua carta</h2>
 <p>Antes dos detalhes, o conjunto. Assim como um rosto, a carta tem uma expressão geral que se percebe de longe.</p>
 <div class="cols">
  <div>
   <h3>${r.fase.nome}</h3>
   <p>${r.fase.texto}</p>
   <h3 style="margin-top:22px">O casamento interior</h3>
   <p>${T2.casamento[elRel(ELS[sS % 4], ELS[sL % 4])]}${r.sl ? ' ' + T2.solLua[r.sl.fam] : ''}</p>
  </div>
  <div>
   ${H ? `<h3>${r.diurno ? 'Uma carta diurna' : 'Uma carta noturna'}</h3><p>${T2.seita[r.diurno ? 'dia' : 'noite']}</p>` : ''}
   ${r.finais.length ? `<h3 style="margin-top:22px">Quem governa a carta</h3><p>${r.finais.map(k => T2.dispositor[k]).join(' ')}${r.finais.length > 1 ? ' Com mais de um governante, a vida oscila entre esses dois mundos, e a maturidade está em deixar que conversem.' : ''}</p>` : ''}
   ${r.fortuna ? `<h3 style="margin-top:22px">A Parte da Fortuna</h3><p>Em ${L.SIGNS[L.signOf(r.fortuna.lon)]}, na sala ${r.fortuna.casa}. ${T2.fortuna[r.fortuna.casa]}</p>` : ''}
  </div>
 </div>
 ${r.dign.length ? `<h3 style="margin-top:28px">Planetas em casa e planetas em viagem</h3><p>A astrologia tradicional observa se cada planeta está num signo que o fortalece ou que o desafia.</p><div class="three">${r.dign.map(d => `<div class="t"><span class="g">${glyph(d.k)}</span><h3>${NOMES[d.k]} em ${L.SIGNS[sign(d.k)]}</h3><p class="tag">${{ dom: 'em domicílio', exa: 'em exaltação', exi: 'em exílio', que: 'em queda' }[d.t]} · ${PAPEL[d.k]}</p><p>${dignTxt(d)}</p></div>`).join('')}</div>` : ''}
</div></section>

${XA.campos(r, X, xctx)}

<section class="band" id="motores" ><div class="in">
 <h2>Os motores da carta</h2>
 <p>Os aspectos são as conversas entre os planetas. Os mais fortes funcionam como motores: mostram onde a vida te empurra, te testa e te dá presentes. Liz Greene ensinava que as tensões não são defeitos, e sim o lugar por onde a alma cresce.</p>
 <div class="three">${r.motores.map(m => `<div class="t"><span class="g">${glyph(m.p)} ${({ conjuncao: '☌', oposicao: '☍', quadratura: '□', trigono: '△', sextil: '⚹' })[m.key]}&#xFE0E; ${glyph(m.o)}</span><h3>${NOMES[m.p]} ${ASP[m.key]} ${NOMES[m.o]}</h3><p class="tag">${m.fam === 'harm' ? 'um presente' : m.fam === 'tens' ? 'uma prova que amadurece' : 'uma fusão'} · orbe de ${m.orb.toFixed(1).replace('.', ',')}°</p><p>${T2.par[m.p][m.o]} ${T2.familia[m.o][m.fam]}</p></div>`).join('') || '<div class="t"><p>O seu mapa não tem aspectos fortes entre os planetas pessoais e os lentos. É uma alma com mais liberdade de escolha e menos destino marcado.</p></div>'}</div>
</div></section>

${XA.desafiosDons(r, X, xctx)}

<section class="band soul" id="caminho" style="background:var(--card)"><div class="in">
 <div>
  <h2>O caminho da alma</h2>
  ${esoTxt}
  <h3 style="margin-top:24px">O que a alma já sabe e para onde caminha</h3>
  <p>O Nodo Sul, em ${L.SIGNS[(nn + 6) % 12]}, é a bagagem: talentos que você já traz e que, por serem fáceis, podem prender. O Nodo Norte, em ${L.SIGNS[nn]}, é a direção do crescimento.</p>
  <p>${T.nodo[nn]}</p>
  <p>${T2.complementar.replace('{sol}', S[sS].nome).replace('{oposto}', S[(sS + 6) % 12].nome).replace('{oferece}', S[sS].oferece).replace('{ofereceOposto}', S[(sS + 6) % 12].oferece)}</p>
  ${na12.length ? `<p>${T2.casa12}</p>` : ''}
  ${eixo ? `<p>${eixo}</p>` : ''}
 </div>
 <blockquote>${esc(T.semente[sS])}<cite>Frase-semente do seu Sol em ${S[sS].nome}</cite></blockquote>
</div></section>

<section class="band" id="mestres"><div class="in cols">
 <div>
  <h2>Os mestres</h2>
  <p>Liz Greene mostrou que Saturno não é o planeta do castigo, e sim do mestre que inicia. Onde ele está, a vida é mais lenta e mais exigente, e é ali que se forma a sua verdadeira autoridade.</p>
  <p><b>${posTxt('saturno')}.</b> ${T.saturno[sign('saturno')]}${H ? ' ' + T.saturnoCasa.replace('{campo}', T.casa[r.casa.saturno].campo) : ''}</p>
  <p class="tech">Os planetas lentos falam mais da sua geração do que de você: ${['urano', 'netuno', 'plutao'].map(posTxt).join('; ')}.</p>
 </div>
 <div id="sombra">
  <h2>A sombra e a ferida que cura</h2>
  <p>${T.sombraIntro}</p>
  ${H ? `<p><b>${posTxt('plutao')}.</b> ${T.plutaoCasa[r.casa.plutao]}</p>` : ''}
  ${na12.length ? `<p>No santuário, a sala 12, moram ${na12.map(k => NOMES[k]).join(', ')}. São forças que você sente mas nem sempre mostra, e que pedem tempo de silêncio para se revelarem.</p>` : ''}
  ${r.tensao ? `<p>A tensão mais forte do seu mapa é ${NOMES[r.tensao.p1]} ${ASP[r.tensao.key]} ${NOMES[r.tensao.p2]}. É um nó que acompanha a vida inteira e que, trabalhado, vira força.</p>` : ''}
  ${P.quiron ? `<p><b>${posTxt('quiron')}.</b> ${H ? T.quiron[r.casa.quiron] : 'Quíron mostra a ferida que se torna sabedoria. Com a hora de nascimento, a leitura indica em que área da vida ela se manifesta.'}</p>` : ''}
 </div>
</div></section>

<section class="band" id="vocacao" style="padding-top:0"><div class="in cols">
 <div>
  <h2>Vocação e trabalho</h2>
  ${H ? `<p>${T.mc[sM]}</p>${ORDEM.filter(k => r.casa[k] === 10).length ? `<p>No alto da torre estão ${ORDEM.filter(k => r.casa[k] === 10).map(k => NOMES[k]).join(', ')}: ${ORDEM.filter(k => r.casa[k] === 10).map(k => T.planetaPapel[k]).join(', ')} se mostram na vida pública.</p>` : ''}<p>A oficina diária, a sala 6, tem ${L.SIGNS[L.signOf(H.cusps[5])]} na porta: o seu jeito de trabalhar pede ${S[L.signOf(H.cusps[5])].oferece}.</p>` : '<p>A vocação se lê no Meio do Céu, que depende da hora de nascimento.</p>'}
  <p>Howard Sasportas lembrava que a vocação não é só profissão: é o ponto em que o que você faz e quem você é passam a ser a mesma coisa.</p>
 </div>
 <div>
  <h2>Amor e encontro</h2>
  <p>${T.venus[sign('venus')]} ${T.marte[sign('marte')]}</p>
  ${H ? `<p>O Descendente, a porta da sala de encontro, está em ${L.SIGNS[(sA + 6) % 12]}. Você tende a buscar no outro ${S[(sA + 6) % 12].oferece}, qualidades que também são suas e esperam ser reconhecidas.</p>` : ''}
 </div>
</div></section>

<section class="band" id="corpo" style="background:var(--card)"><div class="in">
 <h2>O corpo que fala</h2>
 <p>Annick de Souzenelle ensina que o corpo humano é um texto sagrado, em que cada parte guarda um sentido. Os signos mais fortes do seu mapa apontam onde o seu corpo fala mais alto.</p>
 <div class="three">${corpoIdx.map(i => `<div class="t"><span class="g">${C.vs(C.SG[i])}</span><h3>${S[i].nome}: ${T.corpo[i].parte}</h3><p>${T.corpo[i].texto}</p></div>`).join('')}</div>
</div></section>

<section class="band" id="salas"><div class="in">
 <h2>As 12 salas da vida</h2>
 <p>As casas do mapa são como as salas de uma casa: cada uma é um campo de experiência. O signo na porta mostra o clima da sala, e os planetas que moram nela mostram que forças agem ali.</p>
 <div class="salas">${salas}</div>
</div></section>

${XA.sintese(r, X, xctx)}

<section class="band soul" id="semente"><div class="in">
 <div>
  <h2>Para levar no diário</h2>
  <ol class="perguntas"><li>${S[sS].pergunta}</li><li>${S[sL].pergunta}</li>${H ? `<li>${S[sA].pergunta}</li>` : ''}</ol>
  <p class="small">A astrologia descreve tendências e convites. A alma escolhe o caminho.</p>
 </div>
 <blockquote>${esc(T.semente[sS])}<cite>Sua frase-semente</cite></blockquote>
</div></section>

<section class="band meth" id="metodo"><div class="in cols">
 <div><h2>Método</h2><ul><li>Posições pelo Astronomy Engine, conferidas contra a Swiss Ephemeris com diferença menor que um minuto de arco.</li><li>Casas de Plácido, zodíaco tropical, Nodo verdadeiro, Quíron pela Swiss Ephemeris.</li><li>Temperamento: Sol, Lua e Ascendente valem 3 pontos; Mercúrio, Vênus e Marte, 2; Júpiter, Saturno e Meio do Céu, 1.</li><li>Regentes esotéricos segundo Alice Bailey, <em>Astrologia Esotérica</em>.</li></ul></div>
 <div><h2>Leituras para ir além</h2><ul><li>Liz Greene, <em>Saturno</em></li><li>Howard Sasportas, <em>As doze casas</em></li><li>Stephen Arroyo, <em>Astrologia, psicologia e os quatro elementos</em></li><li>Alice Bailey, <em>Astrologia esotérica</em></li><li>Annick de Souzenelle, <em>O simbolismo do corpo humano</em></li><li>C. G. Jung, <em>O homem e seus símbolos</em></li></ul></div>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o seu Mapa da Alma em PDF para guardar e reler, ou compartilhe o cartão da sua alma.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" id="to-sol">Onde passar meu aniversário</button></div>
</div></section>`;
    document.querySelector('#to-sol').onclick = () => UI.startForm('sol');
  }

  root.LapisAlma = { render, compute };
})(window);
