/* Lápis — Mapa da Alma: quadro resumo, campos ativados, dons, desafios e síntese.
   Segue o modelo de leitura do projeto (quadro de dados + interpretação em tópicos). */
(function (root) {
  const ELS = ['fogo', 'terra', 'ar', 'agua'], MODS = ['cardinal', 'fixo', 'mutavel'];
  const DEZ = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
  const ELN = { fogo: 'Fogo', terra: 'Terra', ar: 'Ar', agua: 'Água' };
  const MDN = { cardinal: 'Cardinal', fixo: 'Fixo', mutavel: 'Mutável' };
  const GLA = { conjuncao: '☌', oposicao: '☍', quadratura: '□', trigono: '△', sextil: '⚹' };
  const NOMEASP = { conjuncao: 'conjunção', oposicao: 'oposição', quadratura: 'quadratura', trigono: 'trígono', sextil: 'sextil' };
  /* Funções psicológicas de Jung por elemento (como em Liz Greene e Stephen Arroyo). */
  const FUNC = { fogo: 'intuição', terra: 'sensação', ar: 'pensamento', agua: 'sentimento' };
  const pct = (o, tot) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v / tot * 100)]));
  const ordem = o => Object.keys(o).sort((a, b) => o[b] - o[a]);

  function analisar(r, L) {
    const { P, H, sign } = r;
    const T2 = root.LapisTextosAlma2;
    // elementos, ritmos e polaridade com os dez planetas, peso igual
    const el = { fogo: 0, terra: 0, ar: 0, agua: 0 }, md = { cardinal: 0, fixo: 0, mutavel: 0 };
    for (const k of DEZ) { el[ELS[sign(k) % 4]]++; md[MODS[sign(k) % 3]]++; }
    const yang = el.fogo + el.ar;
    // elementos por casa (casas 1,5,9 fogo; 2,6,10 terra; 3,7,11 ar; 4,8,12 água)
    let elc = null;
    if (H) { elc = { fogo: 0, terra: 0, ar: 0, agua: 0 }; for (const k of DEZ) elc[ELS[(r.casa[k] - 1) % 4]]++; }
    // hemisférios
    let hemi = null;
    if (H) {
      const leste = DEZ.filter(k => [10, 11, 12, 1, 2, 3].includes(r.casa[k])).length;
      const acima = DEZ.filter(k => r.casa[k] >= 7).length;
      const porCasa = {}; for (const k of DEZ) (porCasa[r.casa[k]] = porCasa[r.casa[k]] || []).push(k);
      const cheias = Object.entries(porCasa).filter(([, v]) => v.length >= 2).sort((a, b) => b[1].length - a[1].length);
      hemi = { leste, oeste: 10 - leste, acima, abaixo: 10 - acima, cheias };
    }
    // configuração (padrões de Marc Edmund Jones, simplificados pelo maior vazio)
    const lons = DEZ.map(k => P[k].lon).sort((a, b) => a - b);
    let gap = 0, gi = 0;
    for (let i = 0; i < 10; i++) { const g = (lons[(i + 1) % 10] - lons[i] + 360) % 360; if (g > gap) { gap = g; gi = i; } }
    const ocup = 360 - gap;
    let padrao;
    if (ocup <= 125) padrao = { nome: 'Feixe', txt: 'os planetas se concentram num terço do céu. É uma vida focada, especializada, que se aprofunda em poucos temas' };
    else if (ocup <= 185) padrao = { nome: 'Tigela', txt: 'os planetas ocupam metade do céu e deixam a outra metade vazia. Há uma sensação de missão, de buscar o que falta' };
    else if (ocup <= 245) padrao = { nome: 'Locomotiva', txt: 'os planetas ocupam dois terços do céu e deixam um terço vazio. É uma energia de motor, que avança com força e persistência' };
    else padrao = { nome: 'Respingo', txt: 'os planetas se espalham por todo o céu. São muitos interesses e uma capacidade de se adaptar a tudo' };
    // signos inteiramente vazios dentro do maior intervalo
    const ini = lons[gi], vaz = [];
    for (let sgn = 0; sgn < 12; sgn++) { const a = (sgn * 30 - ini + 360) % 360, b = a + 30; if (a > 0 && b < gap) vaz.push(sgn); }
    vaz.sort((x, y) => ((x * 30 - ini + 360) % 360) - ((y * 30 - ini + 360) % 360));
    padrao.vazio = vaz.length ? vaz.map(i => L.SIGNS[i]).join(vaz.length > 2 ? ', ' : ' e ').replace(/, ([^,]*)$/, ' e $1') : 'entre ' + L.SIGNS[L.signOf(ini)] + ' e ' + L.SIGNS[L.signOf(lons[(gi + 1) % 10])];
    // aspectos de maior peso (inclui Quíron, Nodo e ângulos)
    const pts = [...DEZ, 'quiron', 'nodoNorte'].filter(k => P[k]).map(k => [k, P[k].lon]);
    if (H) pts.push(['asc', H.asc], ['mc', H.mc]);
    const asp = [];
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const [a, la] = pts[i], [b, lb] = pts[j];
      if ((a === 'asc' && b === 'mc') || (a === 'nodoNorte' && ['asc', 'mc'].includes(b))) continue;
      const lento = ['urano', 'netuno', 'plutao', 'quiron', 'nodoNorte'];
      if (lento.includes(a) && lento.includes(b)) continue;
      const x = L.aspect(la, lb, 0.75);
      if (x) asp.push({ a, b, key: x.key, orb: x.orb });
    }
    asp.sort((x, y) => x.orb - y.orb);
    // T-quadradas: oposição + um planeta em quadratura com as duas pontas
    const tq = [];
    const pessoais = DEZ.concat(['quiron']);
    for (const o of asp.filter(x => x.key === 'oposicao' && pessoais.includes(x.a) && pessoais.includes(x.b))) {
      for (const k of pessoais) {
        if (k === o.a || k === o.b) continue;
        const q1 = L.aspect(P[k].lon, P[o.a].lon, 0.9), q2 = L.aspect(P[k].lon, P[o.b].lon, 0.9);
        if (q1 && q2 && q1.key === 'quadratura' && q2.key === 'quadratura' && !tq.some(t => t.apice === k && (t.a === o.a || t.a === o.b || t.b === o.a || t.b === o.b))) tq.push({ a: o.a, b: o.b, apice: k, livre: L.norm(P[k].lon + 180) });
      }
    }
    // dons: dignidades fortes e aspectos harmônicos fechados
    const fortes = r.dign.filter(d => d.t === 'dom' || d.t === 'exa');
    const fracos = r.dign.filter(d => d.t === 'exi' || d.t === 'que');
    const harm = asp.filter(x => ['trigono', 'sextil'].includes(x.key) && x.orb <= 3 && !['nodoNorte'].includes(x.a)).slice(0, 4);
    const regAsc = H ? T2.regente[L.signOf(H.asc)] : null;
    return { el: pct(el, 10), elc: elc && pct(elc, 10), md: pct(md, 10), yang: yang * 10, hemi, padrao, asp: asp.slice(0, 12), tq, fortes, fracos, harm, regAsc };
  }

  function quadro(r, X, ctx) {
    const { L, NOMES, T2 } = ctx; const { P, H, sign } = r;
    const g = k => ctx.glyph(k);
    const nomeP = k => k === 'asc' ? 'Ascendente' : k === 'mc' ? 'Meio do Céu' : NOMES[k];
    const gP = k => k === 'asc' ? 'AC' : k === 'mc' ? 'MC' : g(k);
    const fmtEl = o => ordem(o).map(k => `<b>${ELN[k]}</b> ${o[k]}%`).join(' · ');
    const linha = (rot, dado) => `<tr><th scope="row">${rot}</th><td>${dado}</td></tr>`;
    const casaDe = k => H ? ` · sala ${r.casa[k]}` : '';
    const lunar = r.fase ? ` · ${r.fase.nome}` : '';
    const dig = [...X.fortes.map(d => `${nomeP(d.k)} em ${L.SIGNS[sign(d.k)]} <b>${d.t === 'dom' ? 'em domicílio' : (['lua', 'venus'].includes(d.k) ? 'exaltada' : 'exaltado')}</b>`), ...X.fracos.map(d => `${nomeP(d.k)} em ${L.SIGNS[sign(d.k)]} <b>${d.t === 'exi' ? 'em exílio' : 'em queda'}</b>`)].join(' · ') || 'Nenhum planeta pessoal em domicílio, exaltação, exílio ou queda';
    return `<section class="band" id="quadro"><div class="in">
 <h2>Quadro resumo do mapa</h2>
 <p>Os dados essenciais da sua carta, num só lugar. A leitura de cada um vem nas seções seguintes.</p>
 <div class="qtab-wrap"><table class="qtab">
  ${linha(`<span class="qg">${g('sol')}</span>Sol`, `<b>${L.fmt(P.sol.lon)}</b>${casaDe('sol')}`)}
  ${linha(`<span class="qg">${g('lua')}</span>Lua`, `<b>${L.fmt(P.lua.lon)}</b>${casaDe('lua')}${lunar}`)}
  ${H ? linha('<span class="qg">AC</span>Ascendente', `<b>${L.fmt(H.asc)}</b>${X.regAsc ? ` · regente: ${NOMES[X.regAsc]}` : ''}`) : ''}
  ${H ? linha('<span class="qg">MC</span>Meio do Céu', `<b>${L.fmt(H.mc)}</b>`) : ''}
  ${linha('<span class="qg">△</span>Elementos (por signo)', fmtEl(X.el))}
  ${X.elc ? linha('<span class="qg">⌂</span>Elementos (por sala)', fmtEl(X.elc)) : ''}
  ${linha('<span class="qg">✦</span>Ritmo dominante', ordem(X.md).map(k => `<b>${MDN[k]}</b> ${X.md[k]}%`).join(' · '))}
  ${linha('<span class="qg">☯</span>Polaridade', `<b>Yang</b> ${X.yang}% · <b>Yin</b> ${100 - X.yang}%`)}
  ${linha('<span class="qg">♛</span>Dignidades', dig)}
  ${linha('<span class="qg">◔</span>Configuração', `<b>${X.padrao.nome}</b>: ${X.padrao.txt}.${X.padrao.nome !== 'Respingo' ? ` O espaço vazio fica ${/^entre /.test(X.padrao.vazio) ? X.padrao.vazio : 'em ' + X.padrao.vazio}.` : ''}${X.tq.length ? ` Há ${X.tq.length === 1 ? 'uma T-quadrada' : X.tq.length + ' T-quadradas'}.` : ''}`)}
  ${linha('<span class="qg">☌</span>Aspectos de maior peso', `<span class="asps">${X.asp.slice(0, 10).map(a => `<span>${gP(a.a)} ${GLA[a.key]}&#xFE0E; ${gP(a.b)} <small>${(() => { const m = Math.round(a.orb * 60); return Math.floor(m / 60) + '°' + String(m % 60).padStart(2, '0') + "'"; })()}</small></span>`).join('')}</span>`)}
 </table></div>
</div></section>`;
  }

  const bul = items => `<ul class="bul">${items.filter(Boolean).map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul>`;

  function campos(r, X, ctx) {
    const { L, NOMES, T } = ctx; const { H } = r;
    const e1 = ordem(X.el)[0], e4 = ordem(X.el)[3];
    const itens = [
      ['Função mais forte:', `${FUNC[e1]} (${ELN[e1].toLowerCase()}, ${X.el[e1]}%). Na linguagem de Jung, é por ela que você percebe o mundo primeiro e com mais confiança.`],
      ['Função menos natural:', `${FUNC[e4]} (${ELN[e4].toLowerCase()}, ${X.el[e4]}%). É a porta da sombra e também do crescimento: o que vem com esforço amadurece com o tempo.`],
      ['Polaridade:', X.yang >= 60 ? `${X.yang}% Yang. A energia sai para fora: agir, falar, iniciar.` : X.yang <= 40 ? `${100 - X.yang}% Yin. A energia circula primeiro por dentro: sentir, guardar, consolidar.` : 'equilíbrio entre Yin e Yang, entre agir e receber.']
    ];
    if (X.elc) {
      const ec = ordem(X.elc)[0];
      if (X.elc[e4] >= 30) itens.push(['Compensação:', `o elemento que falta no temperamento aparece nas salas da vida (${ELN[e4].toLowerCase()} ${X.elc[e4]}% por sala). O que não vem por natureza é aprendido pela experiência.`]);
      else itens.push(['Onde a vida acontece:', `as salas de ${ELN[ec].toLowerCase()} concentram ${X.elc[ec]}% dos planetas.`]);
    }
    if (X.hemi) {
      const h = X.hemi;
      itens.push(['Hemisfério:', h.leste >= 6 ? `${h.leste} de 10 planetas no lado leste. Você se autodetermina e faz o próprio caminho.` : h.oeste >= 6 ? `${h.oeste} de 10 planetas no lado oeste. A vida se faz no encontro e na resposta aos outros.` : 'os planetas se dividem entre o leste e o oeste: autonomia e encontro em equilíbrio.']);
      itens.push(['Céu de cima ou de baixo:', h.acima >= 6 ? `${h.acima} planetas acima do horizonte. A vida pede presença no mundo, nos outros e na sociedade.` : h.abaixo >= 6 ? `${h.abaixo} planetas abaixo do horizonte. A vida se constrói por dentro, no pessoal e no íntimo, antes de aparecer.` : 'equilíbrio entre a vida interior e a vida pública.']);
      for (const [c, ks] of h.cheias.slice(0, 3)) itens.push([`Sala ${c}, ${T.casa[c].nome.toLowerCase()}:`, `${ks.map(k => NOMES[k]).join(', ')}. Um campo muito ativado: ${T.casa[c].campo}.`]);
    }
    itens.push([`Configuração ${X.padrao.nome}:`, `${X.padrao.txt}.${X.padrao.nome !== 'Respingo' ? ` O vazio fica ${/^entre /.test(X.padrao.vazio) ? X.padrao.vazio : 'em ' + X.padrao.vazio}, e é para lá que a vida empurra você a se desenvolver.` : ''}`]);
    return `<section class="band" id="campos" style="padding-top:0"><div class="in">
 <h2>O modo de perceber e os campos ativados</h2>
 ${bul(itens)}
</div></section>`;
  }

  function desafiosDons(r, X, ctx) {
    const { L, NOMES, T, T2 } = ctx; const { P, H, sign } = r;
    const desaf = X.tq.slice(0, 2).map(t => [`T-quadrada ${NOMES[t.a]}–${NOMES[t.b]} com ${NOMES[t.apice]} no ápice:`, `a tensão entre ${T.planetaPapel[t.a]} e ${T.planetaPapel[t.b]} se resolve pelo ponto do ápice, ${T.planetaPapel[t.apice]}. O ponto de liberação fica em ${L.SIGNS[L.signOf(t.livre)]}${H ? `, na sala ${L.houseOf(t.livre, H.cusps)} (${T.casa[L.houseOf(t.livre, H.cusps)].campo})` : ''}: desenvolver essa área alivia o peso.`]);
    for (const d of X.fracos) desaf.push([`${NOMES[d.k]} em ${L.SIGNS[sign(d.k)]}, ${d.t === 'exi' ? 'em exílio' : 'em queda'}`, `(${T.planetaPapel[d.k]}). ${T2.dignTexto[d.t]}`]);
    const tens = r.motores.filter(m => m.fam === 'tens').slice(0, 2);
    for (const m of tens) desaf.push([`${NOMES[m.p]} ${NOMEASP[m.key]} ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    const dons = [];
    for (const d of X.fortes) dons.push([`${NOMES[d.k]} em ${L.SIGNS[sign(d.k)]}, ${d.t === 'dom' ? 'em domicílio' : 'em exaltação'}`, `(${T.planetaPapel[d.k]}): um recurso natural, que funciona com força e sem esforço.`]);
    if (X.regAsc && P[X.regAsc] && H) {
      const c = r.casa[X.regAsc] || L.houseOf(P[X.regAsc].lon, H.cusps);
      dons.push([`${NOMES[X.regAsc]}, regente do mapa, na sala ${c}:`, `o planeta que governa o Ascendente mostra onde a vida encontra força e direção: ${T.casa[c].campo}.`]);
    }
    for (const m of r.motores.filter(m => m.fam === 'harm').slice(0, 2)) dons.push([`${NOMES[m.p]} ${NOMEASP[m.key]} ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    if (r.finais.length) dons.push(['Quem sustenta a carta:', r.finais.map(k => T2.dispositor[k]).join(' ')]);
    return `<section class="band" id="desafios" style="background:var(--card)"><div class="in cols">
 <div><h2>Os desafios centrais</h2>${desaf.length ? bul(desaf) : '<p>Não há tensões fortes concentradas na sua carta. Os desafios vêm mais das escolhas do que do destino.</p>'}</div>
 <div><h2>Os dons</h2>${bul(dons)}</div>
</div></section>`;
  }

  function sintese(r, X, ctx) {
    const { L, NOMES, T, T2, S, sS, sL, sA } = ctx;
    const e1 = ordem(X.el)[0];
    const tq = X.tq[0], m = r.motores.find(x => x.fam === 'tens'), d = X.fortes[0] || r.motores.find(x => x.fam === 'harm');
    const itens = [
      ['Quem é:', `uma alma de ${ELN[e1].toLowerCase()}, com o Sol em ${S[sS].nome}${sA !== null ? ` e o Ascendente em ${S[sA].nome}` : ''}. ${S[sS].oferece[0].toUpperCase() + S[sS].oferece.slice(1)}.`],
      ['O que sente:', `a Lua em ${S[sL].nome} pede ${S[sL].pede}.${r.fase ? ` Nasceu na ${r.fase.nome}.` : ''}`],
      ['O que pesa:', tq ? `a cruz formada por ${NOMES[tq.a]}, ${NOMES[tq.b]} e ${NOMES[tq.apice]}.` : m ? `${NOMES[m.p]} em ${NOMEASP[m.key]} com ${NOMES[m.o]}.` : 'poucas tensões fortes: a vida dá liberdade de escolha.'],
      ['O que sustenta:', d ? (d.k ? `${NOMES[d.k]} em ${L.SIGNS[r.sign(d.k)]}, um ponto de força natural.` : `${NOMES[d.p]} em ${NOMEASP[d.key]} com ${NOMES[d.o]}.`) : 'a própria capacidade de escolher e construir.'],
      ['Para onde vai:', `do Nodo Sul em ${L.SIGNS[(r.sign('nodoNorte') + 6) % 12]} para o Nodo Norte em ${L.SIGNS[r.sign('nodoNorte')]}.`],
      ['A frase da alma:', `«${T.semente[sS]}»`]
    ];
    return `<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese integradora</h2>
 ${bul(itens)}
</div></section>`;
  }

  root.LapisAlmaExtra = { analisar, quadro, campos, desafiosDons, sintese };
})(typeof window !== 'undefined' ? window : globalThis);
