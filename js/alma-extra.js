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

  /* Retrato: o desenho da carta contado em parágrafos (Jones, Rudhyar, a tradição helenística). */
  function retratoTexto(r, X, ctx) {
    const { L, T2 } = ctx, pd = X.padrao, ps = [];
    ps.push(`O desenho da sua carta se chama <b>${pd.nome}</b>: ${pd.txt}.${pd.nome !== 'Respingo' ? ` O espaço vazio fica ${/^entre /.test(pd.vazio) ? pd.vazio : 'em ' + pd.vazio}, e é para lá que você tem o que crescer.` : ''}`);
    if (r.H) ps.push(T2.seita[r.diurno ? 'dia' : 'noite']);
    if (r.fortuna) ps.push(`Os antigos também calculavam a <b>Parte da Fortuna</b>, um ponto que une o Sol, a Lua e o Ascendente. O seu cai em ${L.SIGNS[L.signOf(r.fortuna.lon)]}, na casa ${r.fortuna.casa}. ${T2.fortuna[r.fortuna.casa]}`);
    return ps.map(p => `<p>${p}</p>`).join('');
  }

  root.LapisAlmaExtra = { analisar, quadro, desenhoSvg, hb, retratoTexto };
})(typeof window !== 'undefined' ? window : globalThis);
