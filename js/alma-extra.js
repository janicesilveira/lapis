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
  const PELA = { fogo: 'pela', terra: 'pela', ar: 'pelo', agua: 'pelo' }, ART = { fogo: 'a', terra: 'a', ar: 'o', agua: 'o' };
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
    padrao.gapIni = ini; padrao.gap = gap;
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

  function quadro(r, X, ctx, soTab) {
    const { L, NOMES, T2 } = ctx; const { P, H, sign } = r;
    const g = k => ctx.glyph(k);
    const nomeP = k => k === 'asc' ? 'Ascendente' : k === 'mc' ? 'Meio do Céu' : NOMES[k];
    const gP = k => k === 'asc' ? 'AC' : k === 'mc' ? 'MC' : g(k);
    const fmtEl = o => ordem(o).map(k => `<b>${ELN[k]}</b> ${o[k]}%`).join(' · ');
    const linha = (rot, dado) => `<tr><th scope="row">${rot}</th><td>${dado}</td></tr>`;
    const casaDe = k => H ? ` · casa ${r.casa[k]}` : '';
    const lunar = r.fase ? ` · ${r.fase.nome}` : '';
    const dig = [...X.fortes.map(d => `${nomeP(d.k)} em ${L.SIGNS[sign(d.k)]} <b>${d.t === 'dom' ? 'em domicílio' : (['lua', 'venus'].includes(d.k) ? 'exaltada' : 'exaltado')}</b>`), ...X.fracos.map(d => `${nomeP(d.k)} em ${L.SIGNS[sign(d.k)]} <b>${d.t === 'exi' ? 'em exílio' : 'em queda'}</b>`)].join(' · ') || 'Nenhum planeta pessoal em domicílio, exaltação, exílio ou queda';
    const tab = `<div class="qtab-wrap"><table class="qtab">
  ${linha(`<span class="qg">${g('sol')}</span>Sol`, `<b>${L.fmt(P.sol.lon)}</b>${casaDe('sol')}`)}
  ${linha(`<span class="qg">${g('lua')}</span>Lua`, `<b>${L.fmt(P.lua.lon)}</b>${casaDe('lua')}${lunar}`)}
  ${H ? linha('<span class="qg">AC</span>Ascendente', `<b>${L.fmt(H.asc)}</b>${X.regAsc ? ` · regente: ${NOMES[X.regAsc]}` : ''}`) : ''}
  ${H ? linha('<span class="qg">MC</span>Meio do Céu', `<b>${L.fmt(H.mc)}</b>`) : ''}
  ${linha('<span class="qg">△</span>Elementos (dez planetas, com o mesmo peso)', fmtEl(X.el))}
  ${X.elc ? linha('<span class="qg">⌂</span>Elementos das casas', fmtEl(X.elc)) : ''}
  ${linha('<span class="qg">✦</span>Ritmo dominante', ordem(X.md).map(k => `<b>${MDN[k]}</b> ${X.md[k]}%`).join(' · '))}
  ${linha('<span class="qg">☯</span>Polaridade', `<b>Yang</b> ${X.yang}% · <b>Yin</b> ${100 - X.yang}%`)}
  ${linha('<span class="qg">♛</span>Dignidades', dig)}
  ${linha('<span class="qg">☌</span>Aspectos de maior peso', `<span class="asps">${X.asp.slice(0, 10).map(a => `<span>${gP(a.a)} ${GLA[a.key]}&#xFE0E; ${gP(a.b)} <small>${(() => { const m = Math.round(a.orb * 60); return Math.floor(m / 60) + '°' + String(m % 60).padStart(2, '0') + "'"; })()}</small></span>`).join('')}</span>`)}
 </table></div>`;
    if (soTab) return tab;
    return `<section class="band" id="quadro"><div class="in">
 <h2>Quadro resumo do mapa</h2>
 <p>Os dados essenciais da sua carta, num só lugar.</p>
 ${tab}
</div></section>`;
  }

  const bul = items => `<ul class="bul">${items.filter(Boolean).map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul>`;

  function campos(r, X, ctx) {
    const { L, NOMES, T } = ctx; const { H } = r;
    const e1 = ordem(X.el)[0], e4 = ordem(X.el)[3];
    const itens = [
      ['Função mais forte:', `${FUNC[e1]} (${ELN[e1].toLowerCase()}). Na linguagem de Jung, é por ela que você percebe o mundo primeiro e com mais confiança.`],
      ['Função menos natural:', `${FUNC[e4]} (${ELN[e4].toLowerCase()}). É a porta da sombra e também do crescimento: o que vem com esforço amadurece com o tempo.`],
      ['Polaridade:', X.yang >= 60 ? `${X.yang}% Yang. A energia sai para fora: agir, falar, iniciar.` : X.yang <= 40 ? `${100 - X.yang}% Yin. A energia circula primeiro por dentro: sentir, guardar, consolidar.` : 'equilíbrio entre Yin e Yang, entre agir e receber.']
    ];
    if (X.elc) {
      const ec = ordem(X.elc)[0];
      if (X.elc[e4] >= 30) itens.push(['Compensação:', `o elemento que falta no temperamento aparece nas casas da vida (${ELN[e4].toLowerCase()} ${X.elc[e4]}% por casa). O que não vem por natureza é aprendido pela experiência.`]);
      else itens.push(['Onde a vida acontece:', `as casas de ${ELN[ec].toLowerCase()} concentram ${X.elc[ec]}% dos planetas.`]);
    }
    if (X.hemi) {
      const h = X.hemi;
      itens.push(['Hemisfério:', h.leste >= 6 ? `${h.leste} de 10 planetas no lado leste. Você se autodetermina e faz o próprio caminho.` : h.oeste >= 6 ? `${h.oeste} de 10 planetas no lado oeste. A vida se faz no encontro e na resposta aos outros.` : 'os planetas se dividem entre o leste e o oeste: autonomia e encontro em equilíbrio.']);
      itens.push(['Céu de cima ou de baixo:', h.acima >= 6 ? `${h.acima} planetas acima do horizonte. A vida pede presença no mundo, nos outros e na sociedade.` : h.abaixo >= 6 ? `${h.abaixo} planetas abaixo do horizonte. A vida se constrói por dentro, no pessoal e no íntimo, antes de aparecer.` : 'equilíbrio entre a vida interior e a vida pública.']);
      for (const [c, ks] of h.cheias.slice(0, 3)) itens.push([`Casa ${c}, ${T.casa[c].nome.toLowerCase()}:`, `${ks.map(k => NOMES[k]).join(', ')}. Um campo muito ativado: ${T.casa[c].campo}.`]);
    }
    itens.push([`Configuração ${X.padrao.nome}:`, `${X.padrao.txt}.${X.padrao.nome !== 'Respingo' ? ` O vazio fica ${/^entre /.test(X.padrao.vazio) ? X.padrao.vazio : 'em ' + X.padrao.vazio}, e é para lá que a vida empurra você a se desenvolver.` : ''}`]);
    return `<section class="band" id="campos" style="padding-top:0"><div class="in">
 <h2>O modo de perceber e os campos ativados</h2>
 ${bul(itens)}
</div></section>`;
  }

  function desafiosDons(r, X, ctx) {
    const { L, NOMES, T, T2 } = ctx; const { P, H, sign } = r;
    const desaf = X.tq.slice(0, 2).map(t => [`T-quadrada ${NOMES[t.a]}–${NOMES[t.b]} com ${NOMES[t.apice]} no ápice:`, `A tensão entre ${T.planetaPapel[t.a]} e ${T.planetaPapel[t.b]} se resolve pelo ponto do ápice, ${T.planetaPapel[t.apice]}. O ponto de liberação fica em ${L.SIGNS[L.signOf(t.livre)]}${H ? `, na casa ${L.houseOf(t.livre, H.cusps)} (${T.casa[L.houseOf(t.livre, H.cusps)].campo})` : ''}: desenvolver essa área alivia o peso.`]);
    for (const d of X.fracos) desaf.push([`${NOMES[d.k]} em ${L.SIGNS[sign(d.k)]}, ${d.t === 'exi' ? 'em exílio' : 'em queda'}`, `(${T.planetaPapel[d.k]}). ${T2.dignTexto[d.t]}`]);
    const tens = r.motores.filter(m => m.fam === 'tens').slice(0, 2);
    for (const m of tens) desaf.push([`${NOMES[m.p]} ${NOMEASP[m.key]} ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    const dons = [];
    for (const d of X.fortes) dons.push([`${NOMES[d.k]} em ${L.SIGNS[sign(d.k)]}, ${d.t === 'dom' ? 'em domicílio' : 'em exaltação'}`, `(${T.planetaPapel[d.k]}): um recurso natural, que funciona com força e sem esforço.`]);
    if (X.regAsc && P[X.regAsc] && H) {
      const c = r.casa[X.regAsc] || L.houseOf(P[X.regAsc].lon, H.cusps);
      dons.push([`${NOMES[X.regAsc]}, regente do mapa, na casa ${c}:`, `O planeta que governa o Ascendente mostra onde a vida encontra força e direção: ${T.casa[c].campo}.`]);
    }
    for (const m of r.motores.filter(m => m.fam === 'harm').slice(0, 2)) dons.push([`${NOMES[m.p]} ${NOMEASP[m.key]} ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    if (r.finais.length) dons.push(['Quem sustenta a carta:', T2.sustenta(r.finais, r.donoUnico)]);
    return `<section class="band" id="desafios" style="background:var(--card)"><div class="in cols">
 <div><h2>Os desafios centrais</h2>${desaf.length ? bul(desaf) : '<p>Não há tensões fortes concentradas na sua carta. Os desafios vêm mais das escolhas do que do destino.</p>'}</div>
 <div><h2>Os dons</h2>${bul(dons)}</div>
</div></section>`;
  }


  /* Lista em tópicos com selo de símbolos à esquerda (aspecto, planeta, signo). */
  const hb = items => `<ul class="bul hb">${items.filter(Boolean).map(([sel, b, t]) => `<li><span class="ab" aria-hidden="true">${sel}</span><div><b>${b}</b> ${t}</div></li>`).join('')}</ul>`;
  const lista = arr => arr.length > 2 ? arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1] : arr.join(' e ');

  /* Figura do desenho da carta: arco ocupado, vazio, horizonte, meridiano e T-quadradas. */
  function desenhoSvg(r, X, ctx) {
    const { L } = ctx; const { P, H } = r;
    const S = 420, c = S / 2, R = 128;
    const asc = H ? H.asc : 0;
    const th = lon => (180 + (lon - asc)) * Math.PI / 180;
    const pt = (lon, rr) => [c + rr * Math.cos(th(lon)), c - rr * Math.sin(th(lon))];
    const f = n => n.toFixed(1);
    const arc = (a, span, rr) => { const [x1, y1] = pt(a, rr), [x2, y2] = pt(a + span, rr); return `M${f(x1)} ${f(y1)}A${rr} ${rr} 0 ${span > 180 ? 1 : 0} 0 ${f(x2)} ${f(y2)}`; };
    const pd = X.padrao;
    let s = `<svg class="dsvg" viewBox="0 0 ${S} ${S}" role="img" aria-label="Desenho da carta: configuração ${pd.nome}">`;
    s += `<circle cx="${c}" cy="${c}" r="${R}" class="d-c"/>`;
    // signos discretos no anel
    for (let i = 0; i < 12; i++) { const [x, y] = pt(i * 30 + 15, R + 34); s += `<text x="${f(x)}" y="${f(y)}" class="d-sg" text-anchor="middle" dominant-baseline="central">${ctx.sg(i)}</text>`; const [a1, b1] = pt(i * 30, R + 22), [a2, b2] = pt(i * 30, R + 46); s += `<line x1="${f(a1)}" y1="${f(b1)}" x2="${f(a2)}" y2="${f(b2)}" class="d-tk"/>`; }
    // vazio e arco ocupado
    s += `<path d="${arc(pd.gapIni, pd.gap, R + 12)}" class="d-vz"/>`;
    s += `<path d="${arc(pd.gapIni + pd.gap, 360 - pd.gap, R + 12)}" class="d-oc"/>`;
    if (pd.nome !== 'Respingo') { const [vx, vy] = pt(pd.gapIni + pd.gap / 2, R - 26); s += `<text x="${f(vx)}" y="${f(vy)}" class="d-vt" text-anchor="middle" dominant-baseline="central">vazio</text>`; }
    // horizonte e meridiano
    if (H) {
      const [ax, ay] = pt(H.asc, R), [dx, dy] = pt(H.asc + 180, R), [mx, my] = pt(H.mc, R), [ix, iy] = pt(H.mc + 180, R);
      s += `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(dx)}" y2="${f(dy)}" class="d-ax"/><line x1="${f(mx)}" y1="${f(my)}" x2="${f(ix)}" y2="${f(iy)}" class="d-ax"/>`;
      const lab = (lon, t) => { const [x, y] = pt(lon, R + 60); return `<text x="${f(x)}" y="${f(y)}" class="d-lb" text-anchor="middle" dominant-baseline="central">${t}</text>`; };
      s += lab(H.asc, 'AC') + lab(H.asc + 180, 'DC') + lab(H.mc, 'MC') + lab(H.mc + 180, 'FC');
    }
    // T-quadradas
    for (const t of X.tq.slice(0, 2)) {
      const [a1, b1] = pt(P[t.a].lon, R - 6), [a2, b2] = pt(P[t.b].lon, R - 6), [a3, b3] = pt(P[t.apice].lon, R - 6);
      s += `<path d="M${f(a1)} ${f(b1)}L${f(a2)} ${f(b2)}L${f(a3)} ${f(b3)}Z" class="d-tq"/>`;
    }
    // planetas, afastados para não sobrepor
    const KS = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
    const it = KS.map(k => ({ k, lon: P[k].lon, pos: P[k].lon })).sort((a, b) => a.lon - b.lon);
    for (let n = 0; n < 40; n++) { let mv = false; for (let i = 0; i < it.length; i++) { const a = it[i], b = it[(i + 1) % it.length]; const g = ((b.pos - a.pos) % 360 + 360) % 360; if (g < 11) { a.pos -= (11 - g) / 2; b.pos += (11 - g) / 2; mv = true; } } if (!mv) break; }
    for (const p of it) {
      const [x0, y0] = pt(p.lon, R), [gx, gy] = pt(p.pos, R - 20);
      s += `<circle cx="${f(x0)}" cy="${f(y0)}" r="4" class="d-pt"/><text x="${f(gx)}" y="${f(gy)}" class="d-pl" text-anchor="middle" dominant-baseline="central">${ctx.glyph(p.k)}</text>`;
    }
    return s + '</svg>';
  }

  /* Bullets do desenho: configuração, hemisférios, fase da Lua, seita e Fortuna. */
  function desenhoItens(r, X, ctx) {
    const { L, T2 } = ctx; const pd = X.padrao;
    const it = [[`Configuração ${pd.nome}:`, `${pd.txt}.${pd.nome !== 'Respingo' ? ` O vazio fica ${/^entre /.test(pd.vazio) ? pd.vazio : 'em ' + pd.vazio}, e é para lá que a vida convida você a crescer.` : ''}`]];
    if (X.hemi) {
      const h = X.hemi;
      it.push(['Leste ou oeste:', h.leste >= 6 ? `${h.leste} de 10 planetas no lado do Ascendente. Você se autodetermina e faz o próprio caminho.` : h.oeste >= 6 ? `${h.oeste} de 10 planetas no lado do Descendente. A vida se faz no encontro e na resposta aos outros.` : 'os planetas se dividem entre os dois lados: autonomia e encontro em equilíbrio.']);
      it.push(['Acima ou abaixo:', h.acima >= 6 ? `${h.acima} planetas acima do horizonte. A vida pede presença no mundo e na sociedade.` : h.abaixo >= 6 ? `${h.abaixo} planetas abaixo do horizonte. A vida se constrói por dentro, no íntimo, antes de aparecer.` : 'equilíbrio entre a vida interior e a vida pública.']);
    }
    if (r.fase) it.push([`${r.fase.nome}:`, r.fase.texto]);
    if (r.H) it.push([r.diurno ? 'Carta diurna:' : 'Carta noturna:', T2.seita[r.diurno ? 'dia' : 'noite']]);
    if (r.fortuna) it.push(['Parte da Fortuna:', `em ${L.SIGNS[L.signOf(r.fortuna.lon)]}, na casa ${r.fortuna.casa}. ${T2.fortuna[r.fortuna.casa]}`]);
    return bul(it);
  }

  /* Modo de perceber (Jung) e polaridade, para a seção do temperamento. */
  function perceber(r, X) {
    const e1 = ordem(X.el)[0], e4 = ordem(X.el)[3];
    return bul([
      ['Por onde você percebe primeiro:', `${PELA[e1]} ${FUNC[e1]} (${ELN[e1].toLowerCase()}, ${X.el[e1]}% dos planetas). Na linguagem de Jung, é a função em que você mais confia.`],
      ['O que pede esforço:', `${ART[e4]} ${FUNC[e4]} (${ELN[e4].toLowerCase()}). É a porta da sombra e também do crescimento: o que não vem por natureza amadurece com o tempo.`],
      ['Polaridade:', X.yang >= 60 ? `${X.yang}% Yang. A energia sai para fora: agir, falar, iniciar.` : X.yang <= 40 ? `${100 - X.yang}% Yin. A energia circula primeiro por dentro: sentir, guardar, consolidar.` : 'equilíbrio entre Yin e Yang, entre agir e receber.']
    ]);
  }

  /* Texto de abertura das casas: onde a vida acontece (elementos por casa). */
  /* Casas ligadas em caminhos (blog LOGOS): escolhe o que reúne mais planetas em pelo menos duas das suas casas. */
  const CAMINHOS = [
    { c: [4, 8, 12], n: 'o rio da emoção', t: 'Na casa 4 a emoção nasce, na 8 ela é posta à prova e na 12 se dissolve em algo maior, como um rio que chega ao mar.' },
    { c: [4, 5, 10], n: 'a parábola dos talentos', t: 'Na casa 4 se herda um dom, na 5 se toma consciência dele e na 10 ele é oferecido aos outros.' },
    { c: [8, 9, 10], n: 'a subida', t: 'Na casa 8 se solta o que pesa, na 9 a mente fica livre e na 10 a alma põe a sua obra no mundo.' },
    { c: [5, 11], n: 'o movimento do coração', t: 'Na casa 5 a luz se recolhe e se reconhece, e na 11 ela se abre para muitos. Um movimento não existe sem o outro.' },
    { c: [1, 7], n: 'o eu e o tu', t: 'A casa 1 diz "eu sou", e a casa 7 pergunta "e tu?". Uma amadurece a outra.' }
  ];
  function salasIntro(r, X, ctx) {
    if (!X.elc) return '';
    const cam = CAMINHOS.map(x => ({ ...x, por: x.c.map(n => [n, DEZ.filter(k => r.casa[k] === n)]).filter(p => p[1].length) }))
      .map(x => ({ ...x, q: x.por.reduce((s, p) => s + p[1].length, 0) })).filter(x => x.por.length > 1 && x.q > 2)
      .sort((a, b) => b.por.length / b.c.length - a.por.length / a.c.length || b.q - a.q)[0];
    if (cam) return `<p>Algumas casas se ligam em <b>caminhos</b>. Na sua carta, o mais percorrido é este: <b>${cam.n}</b> (casas ${lista(cam.c)}). ${cam.t}</p>
 <p class="small"><b>Quem passa por ele:</b> ${cam.por.map(([n, ks]) => `${lista(ks.map(k => ctx.NOMES[k]))} na casa ${n}`).join('; ')}.</p>`;
    const e4 = ordem(X.el)[3], ec = ordem(X.elc)[0];
    return X.elc[e4] >= 30
      ? `<p>O elemento que falta no temperamento aparece nas casas da vida: ${ELN[e4].toLowerCase()} reúne ${X.elc[e4]}% dos planetas por casa. O que não vem por natureza, a experiência ensina.</p>`
      : `<p>As casas de ${ELN[ec].toLowerCase()} concentram ${X.elc[ec]}% dos planetas: é nesse tipo de experiência que a sua vida mais acontece.</p>`;
  }

  /* Desafios, dons e mestres com selo de símbolos. */
  /* no: o aspecto que "Análise esotérica" já explica; aqui ele não se repete. */
  function tensoes(r, X, ctx, no) {
    const { L, NOMES, T, T2 } = ctx; const { P, H, sign } = r;
    const g = k => ctx.glyph(k), sg = k => ctx.sg(sign(k)), A = k => GLA[k] + '&#xFE0E;';
    const desaf = X.tq.slice(0, 2).map(t => [`${g(t.a)}${A('oposicao')}${g(t.b)}<br>${A('quadratura')}${g(t.apice)}`, `T-quadrada ${NOMES[t.a]}, ${NOMES[t.b]} e ${NOMES[t.apice]}:`, `Três forças que se apertam: ${T.planetaPapel[t.a]}, ${T.planetaPapel[t.b]} e ${T.planetaPapel[t.apice]}. O ponto de liberação fica em ${L.SIGNS[L.signOf(t.livre)]}${H ? `, na casa ${L.houseOf(t.livre, H.cusps)} (${T.casa[L.houseOf(t.livre, H.cusps)].campo})` : ''}: desenvolver essa área alivia o peso.`]);
    const usados = new Set(X.tq.slice(0, 2).flatMap(t => [[t.a, t.b].sort().join(), [t.a, t.apice].sort().join(), [t.b, t.apice].sort().join()]));
    if (no) usados.add([no.p, no.o].sort().join());
    for (const m of r.motores.filter(m => m.fam === 'tens' && !usados.has([m.p, m.o].sort().join())).slice(0, 2)) desaf.push([`${g(m.p)}${A(m.key)}${g(m.o)}`, `${NOMES[m.p]} em ${NOMEASP[m.key]} com ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    for (const tp of ['exi', 'que']) {
      const ks = X.fracos.filter(d => d.t === tp && d.k !== 'saturno').map(d => d.k);
      if (ks.length) desaf.push([ks.map(k => g(k) + sg(k)).join(' '), `${lista(ks.map(k => `${NOMES[k]} em ${L.SIGNS[sign(k)]}`))}, ${tp === 'exi' ? 'em exílio' : 'em queda'}:`, T2.dignTexto[tp]]);
    }
    const dons = [];
    for (const tp of ['dom', 'exa']) {
      const ks = X.fortes.filter(d => d.t === tp).map(d => d.k);
      if (ks.length) dons.push([ks.map(k => g(k) + sg(k)).join(' '), `${lista(ks.map(k => `${NOMES[k]} em ${L.SIGNS[sign(k)]}`))}, ${tp === 'dom' ? 'em domicílio' : 'em exaltação'}:`, T2.dignTexto[tp]]);
    }
    for (const m of r.motores.filter(m => m.fam === 'harm').slice(0, 2)) dons.push([`${g(m.p)}${A(m.key)}${g(m.o)}`, `${NOMES[m.p]} em ${NOMEASP[m.key]} com ${NOMES[m.o]}:`, T2.par[m.p][m.o]]);
    if (r.finais.length) dons.push([r.finais.map(g).join(' '), 'Quem sustenta a carta:', T2.sustenta(r.finais, r.donoUnico)]);
    return { desaf, dons };
  }


  /* Retrato: o desenho da carta contado em parágrafos (Jones, Rudhyar, a tradição helenística). */
  function retratoTexto(r, X, ctx) {
    const { L, T2 } = ctx; const pd = X.padrao;
    const ps = []; let hemi = '';
    let p1 = `O desenho da sua carta é ${/a$/.test(pd.nome) ? 'uma' : 'um'} <b>${pd.nome}</b>: ${pd.txt}.`;
    if (pd.nome !== 'Respingo') p1 += ` O vazio fica <b>${/^entre /.test(pd.vazio) ? pd.vazio : 'em ' + pd.vazio}</b>, e é para lá que a vida convida você a crescer.`;
    if (X.hemi) {
      const h = X.hemi;
      const lo = h.leste >= 6 ? `${h.leste} dos 10 planetas estão do lado do Ascendente, sinal de quem <b>se autodetermina e abre o próprio caminho</b>` : h.oeste >= 6 ? `${h.oeste} dos 10 planetas estão do lado do Descendente, sinal de que a vida se faz <b>no encontro e na resposta aos outros</b>` : 'os planetas se dividem entre o lado do eu e o lado do outro, em <b>equilíbrio entre autonomia e encontro</b>';
      const ab = h.acima >= 6 ? `${h.acima} dos 10 planetas estão acima do horizonte, pedindo <b>presença no mundo</b>` : h.abaixo >= 6 ? `${h.abaixo} dos 10 planetas estão abaixo do horizonte, numa vida que <b>se constrói por dentro</b> antes de aparecer` : 'a vida interior e a pública pesam <b>quase o mesmo</b>';
      hemi = `<ul class="pontos"><li><b>Entre o eu e o outro:</b> ${lo}.</li><li><b>Entre o íntimo e o público:</b> ${ab}.</li></ul>`;
    }
    ps.push(p1);
    if (r.fase) ps.push(`<b class="rot">${r.fase.nome}.</b> ${r.fase.texto}`);
    if (r.H) ps.push(`<b class="rot">${r.diurno ? 'Uma carta diurna.' : 'Uma carta noturna.'}</b> ${T2.seita[r.diurno ? 'dia' : 'noite']}`);
    if (r.fortuna) ps.push(`<b class="rot">A Parte da Fortuna.</b> O ponto que os antigos calculavam (unindo Sol, Lua e Ascendente) cai em <b>${L.SIGNS[L.signOf(r.fortuna.lon)]}, na casa ${r.fortuna.casa}</b>. ${T2.fortuna[r.fortuna.casa]}`);
    return ps.map((p, i) => `<p>${p}</p>${i ? '' : hemi}`).join('');
  }

  /* Modo de perceber (Jung) e polaridade em um parágrafo. */
  function perceberTexto(r, X) {
    const e1 = ordem(X.el)[0], e4 = ordem(X.el)[3];
    const pol = X.yang >= 60 ? `com ${X.yang}% de signos Yang, a energia <b>sai para fora</b>: agir, falar, iniciar.` : X.yang <= 40 ? `com ${100 - X.yang}% de signos Yin, a energia <b>circula primeiro por dentro</b>: sentir, guardar, consolidar.` : 'Yin e Yang estão <b>em equilíbrio</b>, entre agir e receber.';
    return `<p>Jung chamaria isso de <b>modo de perceber</b>. Aqui os dez planetas valem o mesmo:</p>
 <ul class="pontos"><li><b>Como você conhece o mundo primeiro:</b> ${PELA[e1]} <b>${FUNC[e1]}</b> (${ELN[e1].toLowerCase()}), a função em que mais confia.</li><li><b>O que pede esforço:</b> ${ART[e4]} <b>${FUNC[e4]}</b> (${ELN[e4].toLowerCase()}), a porta da sombra e também do crescimento.</li><li><b>Para onde vai a energia:</b> ${pol}</li></ul>`;
  }

  function sintese(r, X, ctx, soLista) {
    const { L, NOMES, T, T2, S, sS, sL, sA } = ctx;
    const e1 = ordem(X.el)[0];
    const tq = X.tq[0], m = r.motores.find(x => x.fam === 'tens'), d = X.fortes[0] || r.motores.find(x => x.fam === 'harm');
    const itens = [
      ['Quem é:', `uma alma de ${ELN[e1].toLowerCase()}, com o Sol em ${S[sS].nome}${sA !== null ? ` e o Ascendente em ${S[sA].nome}` : ''}. ${S[sS].oferece[0].toUpperCase() + S[sS].oferece.slice(1)}.`],
      ['O que sente:', `a Lua em ${S[sL].nome} pede ${S[sL].pede}.${r.fase ? ` Fase da Lua ao nascer: ${r.fase.nome}.` : ''}`],
      ['O que pesa:', tq ? `a cruz formada por ${NOMES[tq.a]}, ${NOMES[tq.b]} e ${NOMES[tq.apice]}.` : m ? `${NOMES[m.p]} em ${NOMEASP[m.key]} com ${NOMES[m.o]}.` : 'poucas tensões fortes: a vida dá liberdade de escolha.'],
      ['O que sustenta:', d ? (d.k ? `${NOMES[d.k]} em ${L.SIGNS[r.sign(d.k)]}, onde a força já está pronta.` : `${NOMES[d.p]} em ${NOMEASP[d.key]} com ${NOMES[d.o]}.`) : 'a própria capacidade de escolher e construir.'],
      root.LapisMito ? ['O mito:', `${root.LapisMito.heroi[sS].mito}. A jornada volta sempre para Ítaca, a Lua em ${S[sL].nome}.`] : null,
      ['Para onde vai:', `do Nodo Sul em ${L.SIGNS[(r.sign('nodoNorte') + 6) % 12]} para o Nodo Norte em ${L.SIGNS[r.sign('nodoNorte')]}.`],
      soLista ? null : ['A frase da alma:', `«${T.semente[sS]}»`]
    ];
    if (soLista) return bul(itens);
    return `<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese integradora</h2>
 ${bul(itens)}
</div></section>`;
  }

  root.LapisAlmaExtra = { analisar, quadro, campos, desafiosDons, sintese, desenhoSvg, desenhoItens, perceber, salasIntro, tensoes, hb, retratoTexto, perceberTexto };
})(typeof window !== 'undefined' ? window : globalThis);
