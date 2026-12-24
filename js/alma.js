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
    const xctx = { L, NOMES, T, T2, S, sS, sL, sA, glyph: k => C.vs(C.GL[k]), sg: i => C.vs(C.SG[i]) };
    const MI = root.LapisMito; const lista2 = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
    const TS = XA.tensoes(r, X, xctx); const sgG = k => C.vs(C.SG[sign(k)]);
    const R0 = r; const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2), domCtx = { L, NM: C.NM, gl: k => C.vs(C.GL[k]), TA: root.LapisTextosAlma };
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
      else onde = `No seu mapa, ${NOMES[eso.regente]} está em <b>${L.SIGNS[sign(eso.regente)]}, na sala ${r.casa[eso.regente]}</b> (${T.casa[r.casa[eso.regente]].campo}). É ali que a alma pede para trabalhar.`;
      const MODS2 = ['cardinal', 'fixo', 'mutavel'];
      const cS = T2.cruz[MODS2[sS % 3]], cA = T2.cruz[MODS2[sA % 3]];
      esoTxt = `<p>${T2.lema[sA]}</p><p>${T2.possivel}</p><ul class="pontos"><li><b>O seu Sol, na ${cS.nome}:</b> ${cS.texto}.</li>${cS === cA ? '<li><b>O seu Ascendente, na mesma cruz:</b> a alma e a personalidade falam a mesma língua.</li>' : `<li><b>O seu Ascendente, na ${cA.nome}:</b> ${cA.texto}. A alma pede que você aprenda essa segunda língua.</li>`}</ul><p>Alice Bailey lê o Ascendente como a intenção da alma e o Sol como a personalidade. Para o Ascendente em ${L.SIGNS[sA]}, o regente esotérico é ${eso.texto}</p><p>${onde}</p>`;
    } else esoTxt = '<p>O caminho da alma, na leitura de Alice Bailey, parte do Ascendente, que depende da hora de nascimento. Com a hora, esta parte se completa.</p>';

    // nodos
    const nn = sign('nodoNorte');
    const eixo = H ? (() => { const h = r.casa.nodoNorte, o = (h + 5) % 12 + 1, a = Math.min(h, o), c = Math.max(h, o); return T.eixoNodal[`${a}-${c}`] + ` O Nodo Norte está na sala ${h} (${T.casa[h].campo}); o Nodo Sul, na sala ${o}.`; })() : '';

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
      return `<div class="sala${dentro.length >= 2 ? ' cheia' : ''}"><div class="sala-h"><b>${n}</b><div><h3>${c.nome}</h3><p class="tag">${c.campo}</p>${dentro.length >= 2 ? '<span class="hot">sala em destaque</span>' : ''}</div><span class="door" title="Signo na porta: ${L.SIGNS[porta]}">${C.vs(C.SG[porta])}</span></div>${dentro.length ? `<ul class="plist">${dentro.map(k => `<li><span class="pg">${glyph(k)}</span><span><b>${NOMES[k]} em ${L.SIGNS[sign(k)]}</b> · ${T.planetaPapel[k]}</span></li>`).join('')}</ul>` : `<p class="small">${S[porta].nome} na porta: aqui a vida pede ${S[porta].oferece}.</p>`}</div>`;
    }).join('') : T.casa.slice(1).map((c, i) => `<div class="sala"><div class="sala-h"><b>${i + 1}</b><div><h3>${c.nome}</h3><p class="tag">${c.campo}</p></div></div></div>`).join('');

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
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra Ascendente, casas e o caminho da alma por Bailey, e a Lua pode estar no signo vizinho.</p>' : ''}

<section class="band" id="retrato"><div class="in">
 <h2>O retrato da carta</h2>
 <p>Antes dos detalhes, o conjunto. Como um rosto, a carta tem uma expressão geral que se percebe de longe: onde os planetas se juntam, onde deixam espaço vazio, de que lado do céu está a maior parte deles.</p>
 ${XA.quadro(r, X, xctx, true)}
 <div class="dgrid" style="margin-top:26px">
  <figure class="dfig">${XA.desenhoSvg(r, X, xctx)}<figcaption><b>${X.padrao.nome}</b>. O arco dourado mostra onde estão os planetas; o tracejado, o espaço vazio.${X.tq.length ? ' O triângulo vermelho é a T-quadrada.' : ''}${H ? ' As linhas cruzadas são o horizonte (AC–DC) e o meridiano (MC–FC).' : ''}</figcaption></figure>
  <div>${XA.retratoTexto(r, X, xctx)}</div>
 </div>
 <h3 style="margin-top:28px">O planeta que domina a carta</h3>
 <p>${root.LapisDom.INTRO}</p>
 ${root.LapisDom.bloco(DOM, r, domCtx)}
</div></section>

<section class="band" id="tonica" style="background:var(--card)"><div class="in">
 <h2>O temperamento</h2>
 <p>Os quatro elementos são as <b>quatro energias da vida</b>, como ensina Stephen Arroyo:</p>
 <ul class="pontos duas">${ELS.map(e => `<li><b>${E[e].nome}:</b> ${E[e].funcao}</li>`).join('')}</ul>
 <p>Hipócrates descreveu os quatro humores do corpo, e Galeno, séculos depois, os <b>quatro temperamentos</b> que nascem deles.</p>
 <p>A contagem abaixo pesa mais o Sol, a Lua e o Ascendente.</p>
 <div class="cols">
  <div>
   ${bar('Fogo · colérico', r.el.fogo, maxEl, 'el-fogo')}${bar('Terra · melancólico', r.el.terra, maxEl, 'el-terra')}${bar('Ar · sanguíneo', r.el.ar, maxEl, 'el-ar')}${bar('Água · fleumático', r.el.agua, maxEl, 'el-agua')}
   <div style="margin-top:14px">${bar('Cardinal', r.md.cardinal, maxMd)}${bar('Fixo', r.md.fixo, maxMd)}${bar('Mutável', r.md.mutavel, maxMd)}</div>
   <p class="small" style="margin-top:8px">${T.modalidade[r.mdOrd[0]].texto}</p>
  </div>
  <div class="t"><span class="tag">Seu temperamento</span><h3 style="font-size:26px">${esc(tempNome)}</h3><p>${E[e1].tempTexto}</p><p style="margin-top:10px">${T.mistura[parKey]}</p></div>
 </div>
 ${(() => { const a = T2.ambelain[e1], o = T2.ambelain[T2.ambelain.oposto[e1]]; return `<p style="margin-top:22px">Robert Ambelain, no <em>Scala Philosophorum</em>, liga o <b>${a.nome.toLowerCase()}</b> ao humor da ${a.humor} (${a.q}):</p>
 <ul class="pontos"><li><b>Os seus dons:</b> ${a.dons}.</li><li><b>No excesso, aparecem:</b> ${a.excesso}.</li><li><b>O que equilibra:</b> cultivar as qualidades do temperamento oposto, o ${o.nome.toLowerCase()} (${o.dons}).</li>${r.falta.map(f => `<li><b>Um elemento quase ausente (${E[f].nome.toLowerCase()}):</b> ${E[f].falta.charAt(0).toLowerCase() + E[f].falta.slice(1)}</li>`).join('')}</ul>`; })()}
 ${XA.perceberTexto(r, X)}
 <div class="com">
  <div class="t"><h3>Para se expressar melhor</h3><p>${T2.comunica[e1].fala}</p></div>
  <div class="t"><h3>Como chegar até você</h3><p>${T2.comunica[e1].ouvir}</p></div>
  <div class="t"><h3>O seu jeito de cuidar</h3><p>${T2.comunica[e1].cuida}</p></div>
 </div>
 <p class="small">A doutrina dos temperamentos vem de Hipócrates e Galeno, passou pela medicina medieval e pela tradição hermética (Ambelain) e foi popularizada no século XX por Tim LaHaye, em <em>Temperamentos transformados</em>.</p>
</div></section>

<section class="band" id="triade"><div class="in">
 <h2>Propósito, alma e porta</h2>
 <div class="three">
  <div class="t"><span class="g">${glyph('sol')}</span><h3>O Sol em ${S[sS].nome}</h3><p class="tag">o propósito consciente${casaTxt('sol')}</p><p>${S[sS].sol}</p></div>
  <div class="t"><span class="g">${glyph('lua')}</span><h3>A Lua em ${S[sL].nome}</h3><p class="tag">a memória e o que nutre${casaTxt('lua')}</p><p>${S[sL].lua}</p>${(P.lua.lon % 30 < 1.5 || P.lua.lon % 30 > 28.5) ? `<p class="small" style="margin-top:10px">A Lua está quase na troca de signo, perto de ${S[(P.lua.lon % 30 < 15 ? sL + 11 : sL + 1) % 12].nome}. Leia também esse signo: os dois falam de você.</p>` : ''}</div>
  ${H ? `<div class="t"><span class="g" style="font:600 30px Cinzel,serif">AC</span><h3>O Ascendente em ${S[sA].nome}</h3><p class="tag">a porta de entrada</p><p>${S[sA].asc}</p></div>` : ''}
 </div>
 <h3 style="margin-top:28px">O casamento interior</h3>
 <p>Liz Greene e Howard Sasportas dedicaram um livro inteiro, <em>The Luminaries</em>, ao diálogo entre o Sol e a Lua dentro de cada pessoa. ${T2.casamento[elRel(ELS[sS % 4], ELS[sL % 4])]}${r.sl ? ' ' + T2.solLua[r.sl.fam] : ''}</p>
 <h3>A imagem mítica</h3>
 <p>${MI.heroi[sS].txt.replace('O seu Sol encena', `É o mito de ${MI.heroi[sS].mito}, e o seu Sol encena`)}</p>
 <p>E toda viagem tem a sua <b>Ítaca</b>, como na <i>Odisseia</i>: na sua carta, a casa para onde a alma volta é a Lua em ${S[sL].nome}. ${MI.itaca[sL]}</p>
</div></section>

<section class="band" id="desafios" style="background:var(--card)"><div class="in">
 <h2>Desafios e dons</h2>
 <p>Liz Greene mostrou que Saturno não é o planeta do castigo, e sim do mestre que inicia: onde a vida é mais lenta e exigente, forma-se a verdadeira autoridade. Os pontos de tensão são o lugar desse aprendizado, e os dons são os recursos para atravessá-lo.</p>
 <h3>Os desafios</h3>
 ${XA.hb([
  ...TS.desaf.slice(0, 2),
  [glyph('saturno') + sgG('saturno'), `O mestre — ${posTxt('saturno')}:`, `${T.saturno[sign('saturno')]}${H ? ' ' + T.saturnoCasa.replace('{campo}', T.casa[r.casa.saturno].campo) : ''}${(() => { const d = X.fracos.find(d => d.k === 'saturno'); return d ? ` Aqui ele está ${d.t === 'exi' ? 'em exílio, longe de casa' : 'em queda'}, e o aprendizado é mais lento, porém mais profundo.` : ''; })()}`],
  H && !X.tq.some(t => [t.a, t.b, t.apice].includes('plutao')) ? [glyph('plutao') + sgG('plutao'), `A sombra — ${posTxt('plutao')}:`, T.plutaoCasa[r.casa.plutao]] : null,
  P.quiron ? [glyph('quiron') + sgG('quiron'), `A ferida que cura — ${posTxt('quiron')}:`, H ? T.quiron[r.casa.quiron] : 'Quíron mostra a ferida que se torna sabedoria. Com a hora de nascimento, a leitura indica em que área da vida ela se manifesta.'] : null
 ])}
 <h3 style="margin-top:26px">Os dons</h3>
 ${TS.dons.length ? XA.hb(TS.dons.slice(0, 3)) : '<p>Os dons desta carta vêm menos de posições fortes e mais do que você constrói com escolhas e prática.</p>'}
</div></section>

<section class="band" id="vida"><div class="in">
 <h2>As áreas da vida</h2>
 <p>As casas do mapa são como as salas de uma casa, cada uma um campo de experiência, como ensina Howard Sasportas. O signo na porta mostra o clima da sala, e os planetas que moram nela mostram que forças agem ali.</p>
 ${XA.salasIntro(r, X)}
 <div class="salas compact">${salas}</div>
 <h3 style="margin-top:28px">Vocação e trabalho</h3>
 ${H ? `<ul class="pontos"><li><b>O chamado (Meio do Céu):</b> ${T.mc[sM].charAt(0).toLowerCase() + T.mc[sM].slice(1)}</li>${ORDEM.filter(k => r.casa[k] === 10).length ? `<li><b>No alto da torre (sala 10):</b> ${ORDEM.filter(k => r.casa[k] === 10).map(k => NOMES[k]).join(', ')}: ${ORDEM.filter(k => r.casa[k] === 10).map(k => T.planetaPapel[k]).join(', ')} se mostram na vida pública.</li>` : ''}<li><b>No dia a dia (sala 6):</b> com ${L.SIGNS[L.signOf(H.cusps[5])]} na porta, o seu jeito de trabalhar pede <b>${S[L.signOf(H.cusps[5])].oferece}</b>.</li></ul>
 <p>Sasportas lembrava que a vocação não é só profissão: é o ponto em que <b>o que você faz e quem você é</b> passam a ser a mesma coisa.</p>` : '<p>A vocação se lê no Meio do Céu, que depende da hora de nascimento.</p>'}
 <h3>Amor e encontro</h3>
 <ul class="pontos"><li><b>Como você ama:</b> ${T.venus[sign('venus')]}</li><li><b>Como você age e deseja:</b> ${T.marte[sign('marte')]}</li>${H ? `<li><b>O que você busca no outro:</b> o Descendente (a porta da sala do encontro) está em ${L.SIGNS[(sA + 6) % 12]}. Você tende a buscar no outro <b>${S[(sA + 6) % 12].oferece}</b>, qualidades que também são suas e esperam ser reconhecidas.</li>` : ''}</ul>
 <h3>O corpo que fala</h3>
 <p>Para Annick de Souzenelle, o corpo é um texto sagrado em que cada parte guarda um sentido:</p>
 <ul class="pontos">${corpoIdx.map(i => `<li><b>${S[i].nome} (${T.corpo[i].parte}):</b> ${T.corpo[i].texto}</li>`).join('')}</ul>
</div></section>

<section class="band soul" id="caminho"><div class="in" style="display:block">
 <h2>O caminho da alma</h2>
 ${esoTxt}
 ${(() => { const q = [[sS, 'o Sol'], [sL, 'a Lua']].concat(H ? [[sA, 'o Ascendente']] : []); const em = n => q.filter(x => x[0] === n).map(x => x[1]); const c = em(3), k = em(9); if (!c.length && !k.length) return ''; let t = MI.portas; if (c.length) t += ' ' + MI.portaLuminar[3].replace('{quem}', lista2(c)); if (k.length) t += ' ' + MI.portaLuminar[9].replace('{quem}', lista2(k)); if ((sS === 3 && sL === 9) || (sS === 9 && sL === 3)) t += ' ' + MI.duasPortas; return `<p>${t}</p>`; })()}
 <h3 style="margin-top:24px">O que a alma já sabe e para onde caminha</h3>
 <p>Liz Greene, em <em>A astrologia do destino</em>, lembra que o destino não é uma sentença: é um padrão que se repete até ser compreendido, e que se transforma quando ganha consciência.</p>
 <ul class="pontos"><li><b>A bagagem (Nodo Sul em ${L.SIGNS[(nn + 6) % 12]}):</b> talentos que você já traz e que, por serem fáceis, podem prender.</li><li><b>A direção do crescimento (Nodo Norte em ${L.SIGNS[nn]}):</b> ${T.nodo[nn].charAt(0).toLowerCase() + T.nodo[nn].slice(1)}</li>${eixo ? `<li><b>${eixo.replace(':', ':</b>')}</li>` : ''}</ul>
 <p>${T2.complementar.replace('{sol}', S[sS].nome).replace('{oposto}', S[(sS + 6) % 12].nome).replace('{oferece}', S[sS].oferece).replace('{ofereceOposto}', S[(sS + 6) % 12].oferece)}</p>${na12.length ? `<p>${T2.casa12} Na sua sala 12 ${na12.length > 1 ? 'moram' : 'mora'} <b>${lista2(na12.map(k => NOMES[k]))}</b>.</p>` : ''}
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese e perguntas para crescer</h2>
 ${XA.sintese(r, X, xctx, true)}
 <h3 style="margin-top:28px">Perguntas chave para crescer</h3>
 <ol class="perguntas"><li><b>${glyph('sol')} Sol em ${S[sS].nome}.</b> ${S[sS].pergunta}</li><li><b>${glyph('lua')} Lua em ${S[sL].nome}.</b> ${S[sL].pergunta}</li>${H ? `<li><b>AC em ${S[sA].nome}.</b> ${S[sA].pergunta}</li>` : ''}${nn !== sS && nn !== sL && nn !== sA ? `<li><b>${glyph('nodoNorte')} Nodo Norte em ${S[nn].nome}.</b> ${S[nn].pergunta}</li>` : ''}</ol>
 <blockquote>${esc(T.semente[sS])}<cite>Frase-semente do seu Sol em ${S[sS].nome}</cite></blockquote>
 <p class="small">A astrologia descreve tendências e convites. A alma escolhe o caminho.</p>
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
