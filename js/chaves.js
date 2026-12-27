/* Lápis — "Análise esotérica" (Mapa da Alma): a chave da alma (Ascendente e regente esotérico) conduz a chave pessoal (Sol e regente comum).
   A via principal é a casa de maior peso, sempre nas casas reais do mapa (Plácido). Uma casa quase nunca cabe num só signo:
   quando o signo de um planeta continua na porta da casa seguinte, essa casa recebe metade do peso dele. A casa que abre no
   signo do Sol e os ângulos também contam mais. Ver ferramentas/conferir-via.js. */
(function (root) {
  const ESO = ['mercurio', 'vulcano', 'venus', 'netuno', 'sol', 'lua', 'urano', 'marte', 'terra', 'saturno', 'jupiter', 'plutao'];
  const COMUM = ['marte', 'venus', 'mercurio', 'lua', 'sol', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'saturno', 'jupiter'];
  const PESO = { sol: 3, lua: 2, mercurio: 1.5, venus: 1.5, marte: 1.5, jupiter: 1, saturno: 1, urano: 0.5, netuno: 0.5, plutao: 0.5 };
  const ANG = [1, 4, 7, 10], LENTOS = ['urano', 'netuno', 'plutao']; // aspecto entre dois lentos é da geração, não da pessoa

  function calcular(L, date, P, H) {
    const lon = k => k === 'terra' ? L.norm(P.sol.lon + 180) : k === 'vulcano' ? P.sol.lon : P[k].lon;
    const sA = L.signOf(H.asc), sS = L.signOf(P.sol.lon);
    const casa = k => L.houseOf(lon(k), H.cusps), porta = c => L.signOf(H.cusps[c - 1]);
    const alma = ESO[sA], pessoal = COMUM[sS];
    const t = Array(13).fill(0), moram = {}, passam = {}, perto = {}; // passam: planetas cujo signo entra por esta casa; perto: colados à porta do ângulo
    const junta = (o, c, k) => { (o[c] = o[c] || []).push(k); };
    const cantos = [[H.asc, 1], [H.mc, 10], [H.asc + 180, 7], [H.mc + 180, 4]];
    for (const k in PESO) {
      const c = casa(k), seg = c % 12 + 1;
      t[c] += PESO[k]; junta(moram, c, k);
      if (porta(seg) === L.signOf(lon(k))) { t[seg] += PESO[k] / 2; junta(passam, seg, k); }
      for (const [a, x] of cantos) if (Math.abs(L.diff(lon(k), a)) < 8) { t[x] += 2; if (x !== c) junta(perto, x, k); }
    }
    for (let c = 1; c <= 12; c++) if (porta(c) === sS) t[c] += 2;
    for (const c of ANG) t[c] *= 1.5;
    const ordem = t.map((v, i) => [i, v]).slice(1).sort((a, b) => b[1] - a[1]);
    const via = ordem[0][0], casaSol = casa('sol');
    return {
      sA, sS, alma, pessoal, casaAlma: casa(alma), casaPessoal: casa(pessoal), lonAlma: lon(alma), lonPessoal: lon(pessoal), casaSol,
      solPassa: porta(casaSol % 12 + 1) === sS ? casaSol % 12 + 1 : null, porta: porta(via),
      via, segunda: ordem[1][1] >= ordem[0][1] * 0.85 ? ordem[1][0] : null,
      moram: moram[via] || [], passam: passam[via] || [], perto: perto[via] || [], ordem, fronteira: H.asc % 30 >= 28 + 5 / 60
    };
  }

  /* O nó: o aspecto tenso de maior peso entre um planeta pessoal e um lento. */
  const acharNo = r => r.motores.find(m => m.fam === 'tens' && root.LapisTextosChaves.aperta[m.o]) || null;

  function secao(r, ctx) {
    const { L, NOMES, T, X, date } = ctx; // T: textos da alma; X: textos das chaves
    const { P, H } = r;
    const NM = Object.assign({ terra: 'Terra', vulcano: 'Vulcano' }, NOMES);
    const ART = { sol: 'o Sol', lua: 'a Lua', terra: 'a Terra', nodoNorte: 'o Nodo Norte' };
    const com = k => ART[k] || NM[k], Com = k => { const s = com(k); return s[0].toUpperCase() + s.slice(1); };
    const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
    const c = calcular(L, date, P, H), S = L.SIGNS;
    const sg = x => S[L.signOf(x)], casa = k => L.houseOf(P[k].lon, H.cusps), lonTerra = L.norm(P.sol.lon + 180);

    // conversa entre as chaves
    let conv;
    if (c.alma === 'vulcano') conv = X.conversa.oculta;
    else if (c.alma === c.pessoal) conv = X.conversa.mesma.replace('{a}', com(c.alma));
    else {
      const a = L.aspect(c.lonAlma, c.lonPessoal);
      const tipo = !a ? 'nenhuma' : ['trigono', 'sextil'].includes(a.key) ? 'fluida' : a.key;
      conv = X.conversa[tipo].replace('{A}', Com(c.alma)).replace('{b}', com(c.pessoal));
    }

    // via
    const v = X.via[c.via];
    const partes = [];
    if (c.moram.length) partes.push(`Na casa ${c.via} do seu mapa ${c.moram.length > 1 ? 'estão' : 'está'} ${lista(c.moram.map(com))}.`);
    if (c.passam.length) partes.push(`A cúspide dessa casa está em ${S[c.porta]}, o mesmo signo onde ${c.passam.length > 1 ? 'estão' : 'está'} ${lista(c.passam.map(com))}, na casa ${(c.via + 10) % 12 + 1}. Um signo passa por duas casas, e assim o que você vive em uma continua na outra.`);
    else if (c.porta === c.sS && !c.moram.includes('sol')) partes.push(`A cúspide dessa casa está em ${S[c.sS]}, o signo do seu Sol.`);
    const perto = c.perto.filter(k => !c.passam.includes(k));
    if (perto.length) { const q = lista(perto.map(com)); partes.push(`${q[0].toUpperCase() + q.slice(1)} ${perto.length > 1 ? 'ficam' : 'fica'} em conjunção com a cúspide desta casa, e por isso ${perto.length > 1 ? 'falam' : 'fala'} alto nela.`); }
    const porque = partes.join(' ');
    const seg = c.segunda ? ` Logo atrás vem outra via, quase com a mesma força: ${X.via[c.segunda].nome}. As duas se misturam na sua vida.` : '';

    // nó
    const no = acharNo(r);
    let noTxt = `<p>${X.semNo}</p>`;
    if (no) {
      const ap = X.aperta[no.o], pr = X.precisa[no.p];
      const aj = r.asp.filter(x => x.tipo === 'harm' && [no.p, no.o].some(k => x.p1 === k || x.p2 === k)).map(x => ({ k: [no.p, no.o].includes(x.p1) ? x.p2 : x.p1, com: [no.p, no.o].includes(x.p1) ? x.p1 : x.p2, orb: x.orb })).filter(x => X.ajuda[x.k] && ![no.p, no.o].includes(x.k) && !(LENTOS.includes(x.k) && LENTOS.includes(x.com))).sort((a, b) => a.orb - b.orb)[0];
      noTxt = `<p>${Com(no.p)} e ${com(no.o)} estão em ${no.key === 'oposicao' ? 'oposição' : 'quadratura'}: ${pr} ${ap.t.replace('{o}', com(no.o))}. ${ap.como}</p><p>${ap.dica}${aj ? ` E a carta mostra uma ajuda: ${com(aj.k)}, em bom aspecto com ${com(aj.com)}. O que solta o nó é ${X.ajuda[aj.k]}.` : ''}</p>`;
    }

    // eixo
    const op = (c.sS + 6) % 12, e = X.eixo[c.sS % 6];
    const eTxt = (c.sA === op ? X.eixoAtivo : c.sA === c.sS ? X.eixoIgual : X.eixoOutro).replace(/\{sol\}/g, S[c.sS]).replace('{asc}', S[c.sA]).replace('{oposto}', S[op]);

    const pt = X.ponte[c.sS], casaTerra = L.houseOf(lonTerra, H.cusps);
    let ponte = `<h3>A ponte: todos os signos</h3><p>${X.pontePeixes}</p>`;
    if (pt) {
      // onde a ponte está no mapa: a casa que abre nesse signo (ou a que o contém) e os planetas que estão nele
      const abre = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(n => L.signOf(H.cusps[n - 1]) === pt.s);
      const nela = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'].filter(k => L.signOf(P[k].lon) === pt.s);
      const sala = abre.length ? abre[0] : L.houseOf(pt.s * 30 + 15, H.cusps);
      const onde = `${S[pt.s]} ${abre.length ? 'abre' : 'fica dentro d'}${abre.length ? ' ' : ''}a casa ${sala} (${T.casa[sala].campo})${nela.length ? `, e nele ${nela.length > 1 ? 'estão' : 'está'} ${lista(nela.map(k => com(k) + (casa(k) !== sala ? `, na casa ${casa(k)}` : '')))}` : ''}`;
      ponte = `<h3>A ponte: ${S[pt.s]}</h3>
 <p>${X.ponteTxt.replace('{sol}', S[c.sS]).replace('{oposto}', S[op]).replace('{por}', pt.por)}</p>
 <ul class="pontos"><li><b>O que ${S[pt.s]} faz por ${S[c.sS]}:</b> ${pt.vai}.</li><li><b>Como ele leva a ${S[op]}:</b> ${pt.chega}.</li><li><b>No seu mapa:</b> ${onde}. É por aí que você encontra essa ajuda.</li></ul>`;
    }
    // com Ascendente em Sagitário a Terra já é a chave da alma, e a casa dela foi dita lá
    const chao = c.alma === 'terra' ? '' : `<li>${X.chaoTxt.replace('{n}', casaTerra).replace('{txt}', X.chao[casaTerra])}</li>`;

    const ondeAlma = c.alma === 'vulcano' ? 'e com Vulcano, que caminha junto do Sol' : `e com ${com(c.alma)} em ${sg(c.lonAlma)}`;
    return `<section class="band soul" id="duaschaves"><div class="in" style="display:block">
 <h2>Análise esotérica</h2>
 <h3>A chave da alma</h3>
 <p>Tem a ver com <b>${S[c.sA]}</b>, o seu Ascendente, ${ondeAlma}. ${T.esoterico[c.sA].texto.replace(/^.*?\. /, '')}</p>
 <p>${X.alma[c.casaAlma]}</p>
 ${c.fronteira ? `<p>O seu Ascendente está no finzinho de ${S[c.sA]}. Leia também o que se diz de ${S[(c.sA + 1) % 12]}: poucos minutos de diferença na hora mudam o signo, e as duas qualidades se misturam.</p>` : ''}
 <h3>A chave pessoal</h3>
 <p>Tem a ver com o seu Sol em <b>${S[c.sS]}</b>, na casa ${c.casaSol}${c.pessoal === 'sol' ? '' : `, e com ${com(c.pessoal)}, que cuida dele em ${sg(c.lonPessoal)}, ${c.casaPessoal === c.casaSol ? 'na mesma casa' : `na casa ${c.casaPessoal}`}`}.${c.solPassa ? ` No seu mapa, ${S[c.sS]} passa pelas casas ${c.casaSol} e ${c.solPassa}, e por isso a sua força pessoal toca as duas.` : ''} ${X.sol[c.sS]} ${X.pessoal[c.casaPessoal]}</p>
 <ul class="pontos"><li><b>No automático, repetindo o que já conhece:</b> ${X.passagem[c.sS][0]}.</li><li><b>Com consciência, a serviço de algo maior:</b> ${X.passagem[c.sS][1]}.</li></ul>
 <h3>Como as duas chaves conversam</h3>
 <p>${conv}</p>
 <h3>Por onde tudo passa: ${v.nome}</h3>
 <p>${v.texto}</p>
 <p>${porque}${seg}</p>
 <h3>O nó que resiste</h3>
 ${noTxt}
 <h3>O que pede união</h3>
 <p>${eTxt}</p>
 <ul class="pontos"><li>${e[0]} ${e[1]}</li>${chao}</ul>
 ${ponte}
 <h3>Onde tudo se encontra</h3>
 <p>${(c.sA === c.sS ? X.sinteseIgual : X.sintese).replace('{asc}', S[c.sA]).replace('{sol}', S[c.sS]).replace('{via}', v.nome).replace('{fecho}', X.fecho[c.via])}</p>
</div></section>`;
  }

  root.LapisChaves = { calcular, secao, no: acharNo };
})(typeof window !== 'undefined' ? window : globalThis);
