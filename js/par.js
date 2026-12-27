/* Lápis — relatório Encontro de almas: sinastria (o que um desperta no outro), casas sobrepostas, laços nodais e mapa composto. */
(function (root) {
  const PTS = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'];
  const W = { sol: 3, lua: 3, venus: 2.5, marte: 2.3, asc: 2, mercurio: 1.5, saturno: 1.8, jupiter: 1.2 };
  const EL = ['fogo', 'terra', 'ar', 'agua'];

  function sinastria(L, A, B) {
    const pa = PTS.map(k => [k, A.P[k].lon]).concat(A.H ? [['asc', A.H.asc]] : []);
    const pb = PTS.map(k => [k, B.P[k].lon]).concat(B.H ? [['asc', B.H.asc]] : []);
    const out = [];
    for (const [ka, la] of pa) for (const [kb, lb] of pb) {
      if (ka === 'asc' && kb === 'asc') continue;
      const a = L.aspect(la, lb, 0.75); if (!a) continue;
      const fam = ['trigono', 'sextil'].includes(a.key) ? 'harm' : a.key === 'conjuncao' ? 'conj' : 'tens';
      out.push({ a: ka, b: kb, key: a.key, orb: a.orb, fam, w: W[ka] * W[kb] * (a.key === 'sextil' ? 0.6 : 1) / (a.orb + 0.8) });
    }
    return out.sort((x, y) => y.w - x.w);
  }
  const mid = (L, a, b) => L.norm(a + L.diff(b, a) / 2);

  function render(b, u) {
    const { $, esc, L, C } = u;
    const b2 = u.b2;
    const T = root.LapisTextosPar, TA = root.LapisTextosAlma, UI = root.LapisUI;
    const A = root.LapisAlma.compute(b), B = root.LapisAlma.compute(b2);
    const NM = C.NM, gl = k => C.vs(C.GL[k]), S = TA.signo;
    const nA = b.nome ? esc(b.nome) : 'Você', nB = b2.nome ? esc(b2.nome) : 'a outra pessoa';
    const NB = b2.nome ? esc(b2.nome) : 'A outra pessoa';
    const de = (k, who) => who === 'A' && !b.nome ? (({ sol: 'o seu Sol', lua: 'a sua Lua', asc: 'o seu Ascendente', venus: 'a sua Vênus' })[k] || `o seu ${NM[k]}`) : `${k === 'asc' ? 'o Ascendente' : ({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k]} de ${who === 'A' ? nA : nB}`;
    const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '';
    const elRel = (x, y) => x === y ? 'igual' : ([x, y].sort().join() === 'ar,fogo' || [x, y].sort().join() === 'agua,terra') ? 'amigo' : 'tenso';
    const sA = k => A.sign(k), sB = k => B.sign(k);

    // o que um desperta no outro
    const sin = sinastria(L, A, B);
    const top = sin.slice(0, 8);
    const harm = sin.filter(x => x.fam !== 'tens').length, tens = sin.filter(x => x.fam === 'tens').length;
    const parTxt = x => {
      const key = [x.a, x.b].sort().join('-'), t = T.par[key], f = x.fam === 'tens' ? 'tens' : 'harm';
      if (t) return t[f];
      const papel = k => (k === 'asc' ? 'a presença e a imagem' : TA.planetaPapel[k] || NM[k]).replace(/\b(seu|sua|seus|suas) /g, '');
      return `Em ${nA === 'Você' ? 'você' : nA}, ${papel(x.a)}; em ${nB}, ${papel(x.b)}. ${T.generico[f]}`;
    };
    const aspCard = x => `<li><span class="ab" aria-hidden="true">${x.a === 'asc' ? 'AC' : gl(x.a)}${x.b === 'asc' ? 'AC' : gl(x.b)}</span><div><b>${de(x.a, 'A').replace(/^./, c => c.toUpperCase())} ${T.asp[x.key]} ${de(x.b, 'B')}.</b>`.replace(' a o ', ' ao ').replace(' a a ', ' à ') + ` ${parTxt(x)}</div></li>`;

    // casas sobrepostas
    const sobre = (P, H, quem) => H ? ['sol', 'lua', 'venus', 'marte', 'jupiter', 'saturno'].map(k => ({ k, casa: L.houseOf(P[k].lon, H.cusps), quem })) : [];
    const BemA = sobre(B.P, A.H), AemB = sobre(A.P, B.H);
    const casaLi = (x, dono, hospede) => `<li><span class="ab" aria-hidden="true">${gl(x.k)}</span><div><b>${({ sol: 'O Sol', lua: 'A Lua' })[x.k] || NM[x.k]} de ${hospede} ${T.casaPl[x.k]} a casa ${x.casa} de ${dono}.</b> ${TA.casa[x.casa].campo.replace(/^./, c => c.toUpperCase())}.</div></li>`;

    // laços nodais
    const lacos = [];
    for (const [X, Y, nx, ny] of [[A, B, nA, nB], [B, A, nB, nA]]) {
      const nn = X.P.nodoNorte.lon, ns = L.norm(nn + 180);
      for (const k of ['sol', 'lua', 'venus', 'marte', 'saturno']) {
        if (Math.abs(L.diff(nn, Y.P[k].lon)) <= 4) lacos.push(`O Nodo Norte de ${nx} toca ${({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k]} de ${ny}: a relação aponta para o futuro de ${nx}, para aquilo que a alma veio aprender.`);
        if (Math.abs(L.diff(ns, Y.P[k].lon)) <= 4) lacos.push(`O Nodo Sul de ${nx} toca ${({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k]} de ${ny}: há uma familiaridade antiga, como um reencontro. O convite é não repetir o passado, e sim completá-lo.`);
      }
    }

    // composto
    const cSol = mid(L, A.P.sol.lon, B.P.sol.lon), cLua = mid(L, A.P.lua.lon, B.P.lua.lon), cVen = mid(L, A.P.venus.lon, B.P.venus.lon);
    const sc = L.signOf(cSol), lc = L.signOf(cLua), vc = L.signOf(cVen);

    const elA = A.elOrd[0], elB = B.elOrd[0];
    const T2x = root.LapisTextosAlma2, domCtx = { L, NM, gl, TA }, DA = root.LapisDom.calc(L, A, T2x), DB = root.LapisDom.calc(L, B, T2x);
    const domRel = DA.d1 === DB.d1 ? `Os dois têm ${NM[DA.d1]} dominando a carta: vocês vibram no mesmo tom, para o bem e para o excesso.` : (() => { const asp = L.aspect(A.P[DA.d1].lon, B.P[DB.d1].lon, 0.8); return `O planeta que domina a carta de ${nA === 'Você' ? 'você' : nA} é ${NM[DA.d1]}, e o de ${nB}, ${NM[DB.d1]}.${asp ? ` Eles se tocam ${({ conjuncao: "em conjunção", oposicao: "em oposição", quadratura: "em quadratura", trigono: "em trígono", sextil: "em sextil" })[asp.key]} entre os mapas: ${['trigono', 'sextil'].includes(asp.key) ? 'as duas forças centrais se ajudam' : asp.key === 'conjuncao' ? 'as duas forças centrais se fundem' : 'as duas forças centrais se provocam e se lapidam'}.` : ' Cada um traz ao encontro um tom diferente.'}`; })();
    const E = TA.elemento;
    const wheelA = UI.wheelBlock(A.P, A.H, { label: 'Mapa de ' + nA });
    UI.setCtx({ planets: A.P, houses: A.H, rs: false, file: `Encontro de almas${b.nome || b2.nome ? ' - ' + [b.nome, b2.nome].filter(Boolean).join(' e ') : ''}.pdf`,
      card: { kicker: 'Encontro de almas', nome: [b.nome, b2.nome].filter(Boolean).join(' e '), title: `Sol composto em ${S[sc].nome}`, sub: `${S[sA('sol')].nome} e ${S[sB('sol')].nome}`, seed: T.semente, planets: A.P, houses: A.H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    // sóis em signos opostos: cada um tem o que falta ao outro (os seis pares, blog LOGOS)
    const eixoCura = (sA('sol') + 6) % 12 === sB('sol') ? `<p><b class="rot">Dois signos que se curam.</b> ${S[sA('sol')].nome} e ${S[sB('sol')].nome} ficam frente a frente no zodíaco, e cada um guarda o que falta ao outro. ${root.LapisTextosChaves.eixo[sA('sol') % 6].join(' ')}</p>` : '';

    const pessoa = (X, bb, nm) => `<div class="t"><h3>${nm.replace(/^./, c => c.toUpperCase())}</h3><p class="tag">${gl('sol')} ${S[X.sign('sol')].nome} · ${gl('lua')} ${S[X.sign('lua')].nome}${X.H ? ` · AC ${S[X.sign('asc')].nome}` : ''} · alma de ${E[X.elOrd[0]].nome.toLowerCase()}</p><ul class="pontos"><li><b>Traz para a relação:</b> ${S[X.sign('sol')].oferece}.</li><li><b>Aprende com ela:</b> ${S[X.sign('sol')].pede}.</li><li><b>Precisa, pela Lua, para se sentir em casa:</b> ${S[X.sign('lua')].oferece}.</li></ul></div>`;

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Encontro de almas</p>
   <h1>${nA} e ${nB}</h1>
   <p class="lead">${S[sA('sol')].nome} e ${S[sB('sol')].nome} no Sol. Juntos, vocês formam uma relação com o Sol em <strong>${S[sc].nome}</strong>: ${S[sc].oferece}.</p>
   <div class="big3"><span class="chip"><b class="chip-g">${gl('sol')}</b> ${S[sA('sol')].nome} · ${S[sB('sol')].nome}</span><span class="chip"><b class="chip-g">${gl('lua')}</b> ${S[sA('lua')].nome} · ${S[sB('lua')].nome}</span><span class="chip"><b class="chip-g">☌</b> ${harm} laços de fluxo · ${tens} de desafio</span></div>
   <p class="meta">${nA}: ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. ${NB}: ${String(b2.local.d).padStart(2, '0')}/${String(b2.local.m).padStart(2, '0')}/${b2.local.y}, ${esc(b2.city.name)}.${b.semhora || b2.semhora ? ' Sem a hora de um dos dois, a leitura das casas fica de fora.' : ''}</p>
  </div>
  ${wheelA}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>O que une</h3><p>${top.find(x => x.fam !== 'tens') ? parTxt(top.find(x => x.fam !== 'tens')) : T.el[elRel(elA, elB)]}</p></div>
 <div><h3>O que desafia</h3><p>${top.find(x => x.fam === 'tens') ? parTxt(top.find(x => x.fam === 'tens')) : 'Poucos atritos fortes: a relação flui. O risco é a acomodação.'}</p></div>
 <div><h3>O propósito</h3><p>Uma relação com o Sol em ${S[sc].nome}, que pergunta: ${S[sc].pergunta.charAt(0).toLowerCase() + S[sc].pergunta.slice(1)}</p></div>
</div></div>

<section class="band" id="encontro"><div class="in">
 <h2>O encontro</h2>
 <p>${T.intro}</p>
 <div class="duo">${pessoa(A, b, nA)}${pessoa(B, b2, nB)}</div>
 <p style="margin-top:20px"><b class="rot">Os elementos.</b> ${nA.replace(/^./, c => c.toUpperCase())} ${b.nome ? 'tem' : 'tem'} uma alma de ${E[elA].nome.toLowerCase()}, e ${nB}, de ${E[elB].nome.toLowerCase()}. ${T.el[elRel(elA, elB)]}</p>
 ${eixoCura}
 <p><b class="rot">O planeta que domina cada carta.</b> ${domRel}</p>
 <div class="duo">${root.LapisDom.bloco(DA, A, domCtx, { quem: nA, semAlto: true, curto: true })}${root.LapisDom.bloco(DB, B, domCtx, { quem: NB, semAlto: true, curto: true })}</div>
 <p><b class="rot">O casamento interior.</b> Na tradição de Jung, o Sol é o princípio que age e a Lua, o que acolhe. ${elRel(EL[sA('sol') % 4], EL[sB('lua') % 4]) !== 'tenso' ? `O Sol de ${nA === 'Você' ? 'você' : nA} combina com a Lua de ${nB}` : `O Sol de ${nA === 'Você' ? 'você' : nA} e a Lua de ${nB} falam línguas diferentes`}, e ${elRel(EL[sB('sol') % 4], EL[sA('lua') % 4]) !== 'tenso' ? `o Sol de ${nB} combina com a Lua de ${nA === 'Você' ? 'você' : nA}` : `o Sol de ${nB} pede tradução para a Lua de ${nA === 'Você' ? 'você' : nA}`}.</p>
</div></section>

<section class="band" id="desperta" style="background:var(--card)"><div class="in">
 <h2>O que um desperta no outro</h2>
 <p>Estes são os contatos mais fortes entre os dois mapas, do mais intenso para o mais sutil. ${T.jung}</p>
 ${top.length ? `<ul class="bul hb">${top.map(aspCard).join('')}</ul>` : '<p>Os dois mapas quase não se tocam diretamente: é uma relação de liberdade, que se constrói mais pela escolha do que pela química.</p>'}
</div></section>

${A.H && B.H ? `<section class="band" id="casas2"><div class="in">
 <h2>Onde um mora no outro</h2>
 <p>Os planetas de uma pessoa caem nas casas do mapa da outra. É ali que cada um sente a presença do outro com mais força.</p>
 <div class="cols2"><div><h3>${NB} na vida de ${nA === 'Você' ? 'você' : nA}</h3><ul class="bul hb">${BemA.slice(0, 4).map(x => casaLi(x, nA === 'Você' ? 'você' : nA, nB)).join('')}</ul></div>
 <div><h3>${nA} na vida de ${nB}</h3><ul class="bul hb">${AemB.slice(0, 4).map(x => casaLi(x, nB, nA === 'Você' ? 'você' : nA)).join('')}</ul></div></div>
</div></section>` : ''}

<section class="band soul" id="proposito"><div class="in" style="display:block">
 <h2>O propósito da relação</h2>
 <p>${T.compostoIntro}</p>
 <p><b class="rot">Sol composto em ${S[sc].nome}.</b> ${S[sc].sol.replace(/^Sua essência/, 'A essência desta relação')}</p>
 <p><b class="rot">Lua composta em ${S[lc].nome}.</b> O que nutre a relação e a faz sentir em casa: <b>${S[lc].oferece}</b>. Quando isso falta, os dois se sentem longe, mesmo estando perto.</p>
 <p><b class="rot">Vênus composta em ${S[vc].nome}.</b> O afeto entre vocês se expressa com <b>${S[vc].oferece}</b>.</p>
 <p><b class="rot">A quem este encontro serve.</b> ${T.serve[sc]}</p>
 ${A.H && B.H ? `<p>${sA('asc') === sB('asc') ? `As duas almas entram na vida pela mesma porta, ${S[sA('asc')].nome}, e trazem o mesmo dom: ${T.almaTraz[sA('asc')]}.` : `Pelo Ascendente, a alma de ${nA === 'Você' ? 'você' : nA} traz ${T.almaTraz[sA('asc')]}, e a de ${nB}, ${T.almaTraz[sB('asc')]}.`} ${T.almaFim}</p>` : ''}
 ${lacos.length ? `<h3 style="margin-top:22px">Laços de alma</h3><p>${T.nodo}</p><ul class="pontos">${lacos.slice(0, 3).map(t => `<li>${t.replace(/^(.*?):/, '<b>$1:</b>')}</li>`).join('')}</ul>` : ''}
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese e perguntas para crescer</h2>
 <p>${nA.replace(/^./, c => c.toUpperCase())} e ${nB} formam uma relação de <b>${harm >= tens ? 'mais fluxo do que atrito' : 'mais desafio do que conforto'}</b>: ${harm} contatos de harmonia e ${tens} de tensão.</p>
 <p>${harm >= tens ? 'O cuidado é não se acomodar: a facilidade também pede escolha.' : 'O atrito é combustível: é por ele que os dois crescem, se houver respeito.'}</p>
 <p>O propósito do encontro, pelo Sol composto em ${S[sc].nome}:</p>
 <ul class="pontos"><li><b>Viver</b> ${S[sc].oferece}.</li><li><b>Aprender</b> ${S[sc].pede}.</li></ul>
 <h3 style="margin-top:28px">Perguntas chave para crescer</h3>
 <ol class="perguntas">${T.perguntas.map(q => `<li>${q}</li>`).join('')}</ol>
 <blockquote>${T.semente}<cite>Lápis · Encontro de almas</cite></blockquote>
 <p class="small">A sinastria mostra tendências do encontro. O amor, a amizade e o respeito são escolhas de cada dia.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o Encontro de almas em PDF para reler a dois.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisPar = { render, sinastria };
})(window);
