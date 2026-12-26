/* Lápis — relatório Vocação da Alma: o chamado (MC e casa 10), os talentos, onde florescer (relocação), quando agir e o caminho da alma. */
(function (root) {
  const DAY = 864e5, YEAR = 365.2425 * DAY;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const ORDEM = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'quiron', 'nodoNorte'];
  const OW = { sol: 3, jupiter: 3, venus: 2.5, mercurio: 1.5, lua: 1.5, saturno: 1, marte: 1 };

  /* Cidades onde os planetas de vocação ficam no alto do céu (relocação do mapa natal). */
  function onde(L, P, date, cands) {
    return cands.map(c => {
      const H = L.houses(date, c.lat, c.lon);
      let score = 0; const pl = [];
      for (const k in OW) {
        const d = Math.abs(L.diff(P[k].lon, H.mc));
        if (d <= 8) { score += OW[k] * (1.2 - d / 10); pl.push({ k, d, onde: 'mc' }); }
        else if (L.houseOf(P[k].lon, H.cusps) === 10) { score += OW[k] * 0.45; pl.push({ k, d, onde: 'c10' }); }
        else if (Math.abs(L.diff(P[k].lon, H.asc)) <= 5) { score += OW[k] * 0.4; pl.push({ k, d: Math.abs(L.diff(P[k].lon, H.asc)), onde: 'asc' }); }
      }
      return { c, score, pl: pl.sort((a, b) => OW[b.k] - OW[a.k]) };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  }

  function quando(L, P, H, reg, start, end) {
    const alvos = [['mc', H.mc], ['sol', P.sol.lon]];
    if (reg !== 'sol') alvos.push([reg, P[reg].lon]);
    const ANG = [[0, 'conjuncao', 'conj'], [90, 'quadratura', 'tens'], [120, 'trigono', 'harm'], [180, 'oposicao', 'tens'], [240, 'trigono', 'harm'], [270, 'quadratura', 'tens']];
    const out = [];
    for (const [pl, step] of [['jupiter', 2], ['saturno', 3], ['urano', 5], ['netuno', 6], ['plutao', 6]]) {
      const tg = []; for (const [k, lon] of alvos) for (const [a, key, fam] of ANG) tg.push({ k, key, fam, lon: L.norm(lon + a) });
      const h = L.hits(pl, tg.map(t => t.lon), start, end, step);
      tg.forEach((t, i) => {
        const gs = []; for (const d of h[i]) { const g = gs[gs.length - 1]; if (g && d - g[g.length - 1] < YEAR) g.push(d); else gs.push([d]); }
        for (const g of gs) out.push({ pl, pt: t.k, key: t.key, fam: t.fam, datas: g });
      });
    }
    return out.sort((a, b) => a.datas[0] - b.datas[0]);
  }

  /* A vocação vista pela alma: o Ascendente (o que a alma veio ser) encontra o seu destino no Meio do Céu, e as relações
     mais fortes da carta são citadas com signo e casa; o grau só entra quando a ligação é quase exata. */
  const LENTOS = ['jupiter', 'saturno', 'urano', 'netuno', 'plutao'], NUM = ['', '', '', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez'];
  function pelaAlma(r, L, T, TA, NM, sA, sM, sS) {
    const { P, H, casa } = r, S = L.SIGNS, F = root.LapisFiguras;
    const ART = { sol: 'o Sol', lua: 'a Lua', terra: 'a Terra', vulcano: 'Vulcano', nodoNorte: 'o Nodo Norte', asc: 'o Ascendente', mc: 'o Meio do Céu' };
    const com = k => ART[k] || NM[k], cap = s => s[0].toUpperCase() + s.slice(1);
    const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
    const ao = s => s.startsWith('o ') ? 'ao ' + s.slice(2) : s.startsWith('a ') ? 'à ' + s.slice(2) : 'a ' + s;
    const lon = k => k === 'terra' ? L.norm(P.sol.lon + 180) : k === 'vulcano' ? P.sol.lon : P[k].lon;
    const ceu = k => k === 'vulcano' || k === 'terra' ? 'sol' : k; // Vulcano e a Terra são lidos pelo Sol
    const casaDe = k => L.houseOf(lon(k), H.cusps), em = k => `em ${S[L.signOf(lon(k))]}, na casa ${casaDe(k)}`;
    const alma = T.guia[sA][0], obra = T.guia[sM][0], comum = root.LapisTextosAlma2.regente[sM];

    // os dois regentes do Meio do Céu
    const guardas = obra === comum
      ? `Aqui o regente comum e o esotérico são o mesmo: <b>${com(obra)}</b>, ${em(obra)}. A profissão e o sentido dela passam pela mesma porta, e o que muda é a intenção com que você a abre. O sentido da sua obra ${T.sentido[casaDe(obra)]}.`
      : `<b>${cap(com(comum))}</b>, o regente comum, está ${em(comum)}: por ali a profissão ganha forma. <b>${cap(com(obra))}</b>, o regente esotérico, ${obra === 'vulcano' ? `caminha junto do Sol, ${em(obra)}` : `está ${em(obra)}`}: por ali ela ganha alma.${Math.abs(casaDe(obra) - casaDe(comum)) === 6 ? ' As duas casas ficam frente a frente no mapa: o que se vê em uma se alimenta do que se prepara na outra.' : ''} O sentido da sua obra ${T.sentido[casaDe(obra)]}.`;
    let tipo = 'mesma';
    if (lon(alma) !== lon(obra)) { const a = L.aspect(lon(alma), lon(obra)); tipo = !a ? 'nenhuma' : ['trigono', 'sextil'].includes(a.key) ? 'fluida' : a.key; }
    const encontro = T.encontro[tipo].replace('{A}', cap(com(alma))).replace('{b}', com(obra));

    // relações que marcam a carta
    const itens = [], DEZ = ['sol', 'lua', 'mercurio', 'venus', 'marte', ...LENTOS];
    const cheias = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => [n, DEZ.filter(k => casa[k] === n)]).filter(x => x[1].length > 2).sort((a, b) => b[1].length - a[1].length);
    const cheia = cheias[0];
    if (cheia) itens.push(`<b>${NUM[cheia[1].length]} planetas na casa ${cheia[0]}: ${lista(cheia[1].map(com))}.</b> ${T.oficina[cheia[0]]}`);
    const alto = [...DEZ, 'quiron', 'nodoNorte'].filter(k => casa[k] === 10).slice(0, 4);
    if (alto.length) itens.push(`<b>No alto do mapa, na casa 10: ${lista(alto.map(com))}.</b> ${alto.map(k => `${alto.length > 1 ? cap(com(k)) + ' traz' : 'Traz'} ${T.alto[k]}.`).join(' ')}`);
    const peso = k => k === ceu(alma) ? 3 : k === ceu(obra) || k === comum ? 2.5 : ['sol', 'lua', 'asc', 'mc'].includes(k) ? 2 : k === 'saturno' ? 1.5 : 1;
    const junto = (a, b) => [ceu(alma), ceu(obra)].includes(a) && [ceu(alma), ceu(obra)].includes(b) && a !== b; // já dito acima
    const NOMEASP = { conjuncao: 'em conjunção', sextil: 'em sextil', quadratura: 'em quadratura', trigono: 'em trígono', oposicao: 'em oposição' };
    const usados = {}, linhas = []; let citados = 0;
    for (const x of r.asp.map(x => ({ x, p: (peso(x.p1) + peso(x.p2)) / (x.orb + 1) * (x.tipo === 'tens' ? 1.2 : 1) })).sort((a, b) => b.p - a.p).map(o => o.x)) {
      if (citados === 4) break;
      const { p1, p2, key } = x, ang = ['asc', 'mc'].includes(p2) ? p2 : null, flui = x.tipo !== 'tens';
      let txt;
      if (ang) {
        if (usados[ang] || (ang === 'mc' && casa[p1] === 10)) continue;
        const modo = key === 'oposicao' ? (ang === 'asc' ? 'oposicaoAsc' : 'oposicaoMc') : x.tipo === 'harm' ? 'fluida' : key;
        txt = `${ang === 'asc' ? T.rumo[p1] : `${cap(com(p1))} traz ${T.alto[p1]}.`}${usados[modo] ? '' : ' ' + T.angulo[modo]}`; usados[ang] = usados[modo] = 1;
      } else {
        const t = T.liga[`${p1}+${p2}`]; // pares de planetas lentos são da geração e ficam de fora
        if (!t || junto(p1, p2) || (key === 'conjuncao' && cheia && casa[p1] === cheia[0] && casa[p2] === cheia[0])) continue;
        txt = t[flui ? 1 : 0];
      }
      const alvo = com(p2) + (ang ? ` em ${S[L.signOf(H[ang])]}` : '');
      itens.push(`<b>${cap(com(p1))} ${NOMEASP[key]} ${key === 'oposicao' ? ao(alvo) : 'com ' + alvo}</b> (${ang ? `${NM[p1]} ${em(p1)}` : `${NM[p1]} ${em(p1)}; ${NM[p2]} ${em(p2)}`}). ${x.orb < 1 ? 'É uma ligação quase exata, das mais fortes da carta. ' : ''}${txt}`); citados++; linhas.push([p1, p2, flui]);
    }

    const naRoda = {}; // só o que o texto cita
    for (const k of [...(cheia ? cheia[1] : []), ...alto, ...linhas.flat().filter(k => typeof k === 'string')]) naRoda[k] = ['asc', 'mc'].includes(k) ? H[k] : P[k].lon;
    const reg = k => ({ k, nome: cap(com(k)), signo: L.signOf(lon(k)), casa: casaDe(k) });
    const na4 = DEZ.filter(k => casa[k] === 4), pd = T.pedra[casa.saturno];
    const antes = `<h3>O destino dessa essência: Meio do Céu em ${S[sM]}</h3>
 <p>Na astrologia esotérica, a essência que nasce na casa 1 encontra o seu melhor destino na casa 10. O seu Ascendente em ${S[sA]} diz o que a alma veio ser. O seu Meio do Céu em ${S[sM]} diz em que obra isso pode tomar corpo.</p>
 ${F.destino(S, sA, sM)}
 <ul class="pontos"><li><b>Quando a ambição conduz:</b> ${T.obra[sM][0]}.</li><li><b>Quando a alma conduz:</b> ${T.obra[sM][1]}.</li></ul>
 <h3>Quem cuida da sua obra</h3>
 ${F.guardas(S, sM, reg(comum), reg(obra))}
 <p>${guardas}</p>
 <p>${encontro}</p>
 <h3>Da raiz ao fruto</h3>
 ${F.arvore(S, (sM + 6) % 12, sM)}
 <p>A casa 4 guarda o talento que veio com você, e a casa 10 faz dele uma ação consciente. ${T.raiz[sM]}${na4.length ? ` Na sua casa 4 ${na4.length > 1 ? 'estão' : 'está'} ${lista(na4.map(com))}: também essa herança pede para virar obra.` : ''}</p>
 ${itens.length ? `<h3>As relações que marcam a sua carta</h3>
 ${F.relacoes(H, naRoda, linhas, [...(cheia ? [cheia[0]] : []), ...(alto.length ? [10] : [])])}
 <ul class="pontos relacoes">${itens.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
 <h3>A pedra angular: Saturno na casa ${casa.saturno}</h3>
 ${F.arco(casa.saturno)}
 <p>Saturno é o regente natural da vocação, e a dificuldade que ele traz é uma oportunidade de parar e escutar o coração antes de seguir. Costumamos ver nos outros o que ele guarda em nós.</p>
 <ul class="pontos"><li><b>O que pode aparecer fora:</b> ${pd[0]}.</li><li><b>O que é seu e quer nascer:</b> ${pd[1]}.</li></ul>`;
    const quem = (T.serve[sA].match(/<b>(.*?)<\/b>/) || [])[1];
    const fim = `Vista pela alma, a sua vocação é servir <b>${quem}</b>, ${T.obra[sM][2]}, com ${T.jeito[sS]}. O Ascendente em ${S[sA]} dá o <b>para quê</b>, o Meio do Céu em ${S[sM]} dá <b>a obra</b>, e o Sol em ${S[sS]} dá <b>o modo</b> de fazê-la.`;
    return { antes, fim };
  }

  function render(b, u) {
    const { $, esc, L, C } = u;
    const T = root.LapisTextosVocacao, TA = root.LapisTextosAlma, T2 = root.LapisTextosAlma2, TY = root.LapisTextosAno, UI = root.LapisUI;
    const r = root.LapisAlma.compute(b);
    const { P, H, sign } = r;
    const F = root.LapisFiguras;
    const NM = C.NM, gl = k => C.vs(C.GL[k]), S = TA.signo;
    const sM = L.signOf(H.mc), sS = sign('sol'), sA = L.signOf(H.asc);
    const reg = T2.regente[sM], casaReg = r.casa[reg];
    const na10 = ORDEM.filter(k => r.casa[k] === 10);
    const s6 = L.signOf(H.cusps[5]), s2 = L.signOf(H.cusps[1]);
    const EL = ['fogo', 'terra', 'ar', 'agua'];
    const e1 = r.elOrd[0];
    const nome = b.nome ? esc(b.nome) : '';
    const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '';
    const art = k => ({ sol: 'o Sol', lua: 'a Lua', mc: 'o Meio do Céu' })[k] || NM[k];
    const mesAno = d => `${MES[d.getUTCMonth()]}/${d.getUTCFullYear()}`;

    // campos de trabalho: MC, Sol e regente do MC
    const camposSet = [];
    for (const [s, n] of [[sM, 3], [sS, 2], [sign(reg), 1]]) for (const c of T.campos[s].slice(0, n)) if (!camposSet.includes(c)) camposSet.push(c);
    const campos10 = { sol: 'liderança e visibilidade', lua: 'atendimento ao público e cuidado', mercurio: 'comunicação e ensino', venus: 'arte, beleza e relações', marte: 'empreendedorismo e ação', jupiter: 'ensino, direito e orientação', saturno: 'gestão e carreiras de autoridade', urano: 'tecnologia e inovação', netuno: 'arte, cura e espiritualidade', plutao: 'psicologia, pesquisa e transformação', quiron: 'terapias e cura' };
    for (const k of na10) if (campos10[k] && !camposSet.includes(campos10[k])) camposSet.push(campos10[k]);

    // onde
    const rel = onde(L, P, b.date, u.cands || []);
    const br = rel.filter(x => x.c.br).slice(0, 5), mundo = rel.filter(x => !x.c.br).slice(0, 5);
    const onPl = x => x.pl.slice(0, 3).map(p => `${gl(p.k)}\u00a0${p.onde === 'mc' ? `${NM[p.k]} no Meio do Céu` : p.onde === 'c10' ? `${NM[p.k]} na casa 10` : `${NM[p.k]} no Ascendente`}`).join(' · ');
    const cityCard = (x, i) => `<li><span class="tl-age">${i + 1}</span><div><b>${esc(x.c.name)}</b> <span class="tl-q">${esc(x.c.label)}</span><br><span class="small">${onPl(x)}</span></div></li>`;

    // a quem o trabalho serve: Ascendente e regente esotérico (Vulcano anda com o Sol; a Terra é o ponto oposto a ele)
    const [gk, gNome] = T.guia[sA];
    const casaGuia = gk === 'vulcano' ? r.casa.sol : gk === 'terra' ? L.houseOf(L.norm(P.sol.lon + 180), H.cusps) : r.casa[gk];
    const visao = pelaAlma(r, L, T, TA, NM, sA, sM, sS);

    // quando
    const now = new Date(), end = new Date(now.getTime() + 5 * YEAR);
    const qd = quando(L, P, H, reg, now, end);
    const qPt = k => k === 'mc' ? 'o seu Meio do Céu' : k === 'sol' ? 'o seu Sol' : `${NM[k]}, regente do seu Meio do Céu`;
    const qList = qd.map(q => `<li class="${q.fam === 'harm' ? 'maior' : q.fam === 'tens' ? 'breve' : 'agora'}"><span class="tl-age">${q.datas[0].getUTCFullYear()}</span><span class="tl-gl">${gl(q.pl)}</span><div><b>${NM[q.pl]} ${TY.asp[q.key]} ${qPt(q.pt)}</b>`.replace(' a o ', ' ao ') + ` <span class="tl-q">${q.datas.length > 1 && q.datas[q.datas.length - 1] - q.datas[0] > 40 * DAY ? `de ${mesAno(q.datas[0])} a ${mesAno(q.datas[q.datas.length - 1])}` : `em ${mesAno(q.datas[0])}`}</span><br><span class="small">${T.quando[q.pl][q.fam][0].toUpperCase() + T.quando[q.pl][q.fam].slice(1)}</span></div></li>`).join('');
    // Júpiter e Saturno na casa 10
    const passa10 = ['jupiter', 'saturno'].map(pl => {
      const inn = L.hits(pl, [H.cusps[9]], now, end, 2)[0].filter(d => L.diff(L.lonAt(pl, new Date(d.getTime() + 3 * DAY)), H.cusps[9]) > 0);
      const ja = L.houseOf(L.lonAt(pl, now), H.cusps) === 10;
      return ja ? `${NM[pl]} já está passando pela sua casa 10 agora.` : inn.length ? `${NM[pl]} entra na sua casa 10 em ${mesAno(inn[0])}.` : '';
    }).filter(Boolean).join(' ');

    const R0 = r; const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2), domCtx = { L, NM: C.NM, gl: k => C.vs(C.GL[k]), TA: root.LapisTextosAlma };
    const wheel = UI.wheelBlock(P, H, { aspects: r.asp.filter(x => x.tipo !== 'conj'), label: 'Mandala do mapa natal' });
    UI.setCtx({ planets: P, houses: H, rs: false, file: `Vocação da Alma${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Vocação da Alma', nome: b.nome, title: `Meio do Céu em ${S[sM].nome}`, sub: camposSet.slice(0, 2).join(' · '), seed: T.semente.replace(/ \(.*\)$/, ''), planets: P, houses: H } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Vocação da Alma${nome ? ' · ' + nome : ''}</p>
   <h1>Chamado para ${camposSet[0]}</h1>
   <p class="lead">${TA.mc[sM]}</p>
   <div class="big3"><span class="chip"><b class="chip-g">MC</b> ${S[sM].nome}</span><span class="chip"><b class="chip-g">${gl(reg)}</b> regente na casa ${casaReg}</span>${na10.length ? `<span class="chip"><b class="chip-g">${na10.map(gl).join('')}</b> na casa 10</span>` : ''}</div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${String(b.local.hh).padStart(2, '0')}h${String(b.local.mm).padStart(2, '0')}, ${esc(b.city.name)}. Meio do Céu ${L.fmt(H.mc)}.</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>O chamado</h3><p>${lista(camposSet.slice(0, 3))}.</p></div>
 <div><h3>Onde florescer</h3><p>${br.length ? `No Brasil, ${lista(br.slice(0, 3).map(x => esc(x.c.name)))}.` : ''} ${mundo.length ? `No mundo, ${lista(mundo.slice(0, 2).map(x => esc(x.c.name)))}.` : ''}</p></div>
 <div><h3>Quando</h3><p>${qd.find(q => q.fam !== 'tens') ? `A próxima janela é em ${mesAno(qd.find(q => q.fam !== 'tens').datas[0])}: ${T.quando[qd.find(q => q.fam !== 'tens').pl][qd.find(q => q.fam !== 'tens').fam]}.` : 'Os próximos anos pedem paciência e preparo.'}</p></div>
</div></div>

<section class="band" id="chamado"><div class="in">
 <h2>O chamado</h2>
 <p>${T.intro}</p>
 <ul class="pontos">${T.introPontos.map(([a, t]) => `<li><b>${a}</b> ${t}</li>`).join('')}</ul>
 ${F.trabalho(L.SIGNS, sM, s6, s2)}
 <p>${T.introFim}</p>
 <h3 style="margin-top:24px">O que o seu mapa mostra</h3>
 <p>${TA.mc[sM]}</p>
 <p>${T.regCasa[casaReg]}</p>
 <p>No seu mapa, o regente é <b>${NM[reg]}</b>, em ${L.SIGNS[sign(reg)]}: <b>${S[sign(reg)].oferece}</b> são as qualidades que ele traz para o seu trabalho.</p>
 ${na10.length ? `<ul class="pontos">${na10.map(k => T.na10[k]).filter(Boolean).map(t => `<li>${t}</li>`).join('')}</ul>` : `<p>A sua casa 10 está vazia de planetas, o que não é falta: o chamado fala pelo signo na porta e pelo regente, e a carreira tem mais liberdade para ser construída do seu jeito.</p>`}
 <h3 style="margin-top:24px">O planeta que domina e o mais alto do céu</h3>
 <p>Na astrologia de vocação, o planeta mais alto do céu, perto do Meio do Céu, mostra o que o mundo vê em você; o planeta que domina a carta mostra a força que você leva para qualquer trabalho.</p>
 ${root.LapisDom.bloco(DOM, r, domCtx)}
 <p><b class="rot">Onde você precisa brilhar.</b> O Sol, na casa ${r.casa.sol}, mostra onde você precisa brilhar para sentir a vida pulsar por dentro: <b>${TA.casa[r.casa.sol].campo}</b>. ${S[sS].sol}</p>
 <h3 style="margin-top:24px">Caminhos possíveis</h3>
 <p>Somando o Meio do Céu, o Sol, o regente e os planetas do alto do céu, estes são os campos onde a sua vocação tende a se reconhecer:</p>
 <ul class="campos">${camposSet.map(c => `<li>${c}</li>`).join('')}</ul>
 <p class="small">São direções, não profissões fechadas. Cada campo pode ser vivido de muitos jeitos.</p>
</div></section>

<section class="band" id="talentos" style="background:var(--card)"><div class="in">
 <h2>Talentos e jeito de trabalhar</h2>
 <p><b class="rot">O seu modo.</b> ${T.modo[e1]} ${TA.marte[sign('marte')]}</p>
 <p><b class="rot">O trabalho de cada dia.</b> ${T.casa6[s6]}${ORDEM.filter(k => r.casa[k] === 6).length ? ` Na sua casa 6 moram ${lista(ORDEM.filter(k => r.casa[k] === 6).map(k => NM[k]))}: o ofício diário é um lugar central da sua vida.` : ''}</p>
 <p><b class="rot">Talentos e dinheiro.</b> Com ${L.SIGNS[s2]} na porta da casa 2: ${T.casa2[EL[s2 % 4]].charAt(0).toLowerCase() + T.casa2[EL[s2 % 4]].slice(1)}${ORDEM.filter(k => r.casa[k] === 2).length ? ` ${lista(ORDEM.filter(k => r.casa[k] === 2).map(k => NM[k]))} na casa 2 ${ORDEM.filter(k => r.casa[k] === 2).length > 1 ? 'reforçam' : 'reforça'} esse tema.` : ''}</p>
 <p><b class="rot">O mestre do ofício.</b> Saturno, na casa ${r.casa.saturno}, mostra onde a maestria se constrói com o tempo: <b>${TA.casa[r.casa.saturno].campo}</b>. Liz Greene lembra que é ali, no ponto mais difícil, que se forma a verdadeira autoridade.</p>
</div></section>

<section class="band" id="onde"><div class="in">
 <h2>Onde florescer</h2>
 <p>${T.ondeIntro}</p>
 <div class="cols2">
  <div><h3>No Brasil</h3><ol class="tl cidades-v">${br.map(cityCard).join('') || '<li>Nenhuma cidade com destaque forte.</li>'}</ol></div>
  <div><h3>No mundo</h3><ol class="tl cidades-v">${mundo.map(cityCard).join('') || '<li>Nenhuma cidade com destaque forte.</li>'}</ol></div>
 </div>
 ${br.length && br[0].score < 1.6 ? '<p class="small">Dentro do Brasil o seu céu muda pouco de uma cidade para outra, porque as longitudes são próximas: as diferenças maiores aparecem fora do país.</p>' : ''}
 <p class="small">A relocação não substitui a escolha do coração: é um mapa de onde o céu ajuda. Também vale para trabalhar à distância com pessoas desses lugares.</p>
</div></section>

<section class="band" id="quando" style="background:var(--card)"><div class="in">
 <h2>Quando agir</h2>
 <p>${T.quandoIntro} ${passa10}</p>
 ${qList ? `<ol class="tl">${qList}</ol>` : '<p>Nenhum trânsito lento forte toca esses pontos nos próximos cinco anos: é tempo de construir com constância.</p>'}
</div></section>

<section class="band soul" id="caminho"><div class="in" style="display:block">
 <h2>A vocação da alma</h2>
 <p>${T.transformar}</p>
 <h3>A quem o seu trabalho serve</h3>
 <p>${T.serve[sA]}</p>
 <p>Essa é a chave da alma, que vem do seu Ascendente em ${L.SIGNS[sA]}. Para Alice Bailey, quem a guarda é ${gNome}, e no seu mapa ela trabalha na casa ${casaGuia}, ${T.serveSala[casaGuia]}.</p>
 ${visao.antes}
 <h3>Para onde a alma caminha</h3>
 ${F.nodos(L.SIGNS, (sign('nodoNorte') + 6) % 12, (r.casa.nodoNorte + 5) % 12 + 1, sign('nodoNorte'), r.casa.nodoNorte)}
 <p>O Nodo Norte em ${L.SIGNS[sign('nodoNorte')]}, na casa ${r.casa.nodoNorte} (${TA.casa[r.casa.nodoNorte].campo}). ${TA.nodo[sign('nodoNorte')]}</p>
 ${P.quiron ? `<h3>A ferida que vira ofício</h3><p>${TA.quiron[r.casa.quiron]} Muitos encontram a vocação justamente aí, como o centauro Quíron, que curava os outros com a sabedoria da própria dor.</p>` : ''}
 <h3>Como se transformar</h3>
 <p>Plutão, na casa ${r.casa.plutao}, mostra onde a carreira passa por mortes e renascimentos: <b>${TA.casa[r.casa.plutao].campo}</b>. Quando algo acaba ali, não é fracasso, é muda de pele.</p>
 <h3>Onde tudo se encontra</h3>
 ${F.encontro(L.SIGNS, sA, sM, sS)}
 <p>${visao.fim}</p>
 <p>${T2.lema[sA]}</p>
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese e perguntas para crescer</h2>
 <ul class="pontos"><li><b>O seu chamado</b> aponta para ${lista(camposSet.slice(0, 3))}.</li><li><b>Você trabalha melhor</b> ${({ fogo: 'com entusiasmo e autonomia', terra: 'com método e resultado concreto', ar: 'com troca de ideias e variedade', agua: 'com vínculo e sentido' })[e1]}.</li><li><b>O céu favorece</b> ${br.length ? esc(br[0].c.name) : 'a sua cidade'}${mundo.length ? ` e, fora do Brasil, ${esc(mundo[0].c.name)}` : ''}.</li>${qd.find(q => q.fam !== 'tens') ? `<li><b>A próxima janela</b> abre em ${mesAno(qd.find(q => q.fam !== 'tens').datas[0])}.</li>` : ''}</ul>
 <h3 style="margin-top:28px">Perguntas chave para crescer</h3>
 <ol class="perguntas">${T.perguntas.map(q => `<li>${q}</li>`).join('')}</ol>
 <blockquote>${T.semente.replace(/ \(.*\)$/, '')}<cite>Khalil Gibran, O Profeta</cite></blockquote>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe a sua Vocação da Alma em PDF e volte a ela quando estiver diante de uma escolha.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisVocacao = { render, onde, quando };
})(window);
