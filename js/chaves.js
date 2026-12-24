/* Lápis — "As duas chaves" (Mapa da Alma): a chave da alma (Ascendente e regente esotérico) conduz a chave pessoal (Sol e regente comum).
   A via principal é a casa de maior peso, somando três modos de contar as casas (Plácido, signos inteiros e
   signos inteiros na carta sideral, ayanamsa de Lahiri), como o grupo LOGOS compara. Pesos aferidos com cartas
   analisadas no blog do grupo: ver ferramentas/conferir-via.js. */
(function (root) {
  const ESO = ['mercurio', 'vulcano', 'venus', 'netuno', 'sol', 'lua', 'urano', 'marte', 'terra', 'saturno', 'jupiter', 'plutao'];
  const COMUM = ['marte', 'venus', 'mercurio', 'lua', 'sol', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'saturno', 'jupiter'];
  const PESO = { sol: 3, lua: 2, mercurio: 1.5, venus: 1.5, marte: 1.5, jupiter: 1, saturno: 1, urano: 0.5, netuno: 0.5, plutao: 0.5 };
  const ANG = [1, 4, 7, 10], LENTOS = ['urano', 'netuno', 'plutao']; // aspecto entre dois lentos é da geração, não da pessoa

  function ayanamsa(L, date) { return 23.853 + (L.jd(date) - 2451545) / 365.25 * 50.29 / 3600; }

  function calcular(L, date, P, H) {
    const lon = k => k === 'terra' ? L.norm(P.sol.lon + 180) : k === 'vulcano' ? P.sol.lon : P[k].lon;
    const sA = L.signOf(H.asc), sS = L.signOf(P.sol.lon);
    const ay = ayanamsa(L, date), sid = L.signOf(H.asc - ay);
    const casas = k => { const x = lon(k); return [L.houseOf(x, H.cusps), (L.signOf(x) - sA + 12) % 12 + 1, (L.signOf(x - ay) - sid + 12) % 12 + 1]; };
    const alma = ESO[sA], pessoal = COMUM[sS];
    const t = Array(13).fill(0);
    for (const k in PESO) for (const c of casas(k)) t[c] += PESO[k];
    const cantos = [[H.asc, 1], [H.mc, 10], [H.asc + 180, 7], [H.mc + 180, 4]];
    for (const k in PESO) for (const [a, c] of cantos) if (Math.abs(L.diff(lon(k), a)) < 8) t[c] += 2;
    for (const c of ANG) t[c] *= 1.3;
    const ordem = t.map((v, i) => [i, v]).slice(1).sort((a, b) => b[1] - a[1]);
    const via = ordem[0][0];
    const quem = Object.keys(PESO).filter(k => casas(k).includes(via)).sort((a, b) => PESO[b] - PESO[a]);
    return {
      sA, sS, alma, pessoal, casaAlma: casas(alma)[0], casaPessoal: casas(pessoal)[0], lonAlma: lon(alma), lonPessoal: lon(pessoal),
      via, segunda: ordem[1][1] >= ordem[0][1] * 0.85 ? ordem[1][0] : null, quem,
      visivel: quem.filter(k => casas(k)[0] === via), ordem, fronteira: H.asc % 30 >= 28 + 5 / 60
    };
  }

  function secao(r, ctx) {
    const { L, NOMES, T, X, nome, date } = ctx; // T: textos da alma; X: textos das chaves
    const { P, H } = r;
    const NM = Object.assign({ terra: 'Terra', vulcano: 'Vulcano' }, NOMES);
    const ART = { sol: 'o Sol', lua: 'a Lua', terra: 'a Terra', nodoNorte: 'o Nodo Norte' };
    const com = k => ART[k] || NM[k], Com = k => { const s = com(k); return s[0].toUpperCase() + s.slice(1); };
    const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
    const c = calcular(L, date, P, H), S = L.SIGNS;
    const sg = x => S[L.signOf(x)];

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
    const mora = a => `${lista(a.map(com))} ${a.length > 1 ? 'pesam' : 'pesa'}`;
    const outros = c.quem.filter(k => !c.visivel.includes(k));
    const porque = c.visivel.length && outros.length
      ? `Na sala ${c.via} do seu desenho ${c.visivel.length > 1 ? 'estão' : 'está'} ${lista(c.visivel.map(com))}. Quando contamos as salas pelos signos, como também fazem os astrólogos esotéricos, ${mora(outros)} ali.`
      : c.visivel.length ? `Na sala ${c.via} do seu desenho ${c.visivel.length > 1 ? 'estão' : 'está'} ${lista(c.visivel.map(com))}.`
      : `No seu desenho a sala ${c.via} parece vazia, mas, quando contamos as salas pelos signos, como também fazem os astrólogos esotéricos, ${mora(outros)} ali.`;
    const seg = c.segunda ? ` Logo atrás vem outra via, quase com a mesma força: ${X.via[c.segunda].nome}. As duas se misturam na sua vida.` : '';

    // nó
    const no = r.motores.find(m => m.fam === 'tens' && X.aperta[m.o]);
    let noTxt = `<p>${X.semNo}</p>`;
    if (no) {
      const ap = X.aperta[no.o], pr = X.precisa[no.p];
      const aj = r.asp.filter(x => x.tipo === 'harm' && [no.p, no.o].some(k => x.p1 === k || x.p2 === k)).map(x => ({ k: [no.p, no.o].includes(x.p1) ? x.p2 : x.p1, com: [no.p, no.o].includes(x.p1) ? x.p1 : x.p2, orb: x.orb })).filter(x => X.ajuda[x.k] && ![no.p, no.o].includes(x.k) && !(LENTOS.includes(x.k) && LENTOS.includes(x.com))).sort((a, b) => a.orb - b.orb)[0];
      noTxt = `<p>${Com(no.p)} e ${com(no.o)} estão em ${no.key === 'oposicao' ? 'oposição' : 'quadratura'}: ${pr} ${ap.t.replace('{o}', com(no.o))}. ${ap.como}</p><p>${ap.dica}${aj ? ` E a carta mostra uma ajuda: ${com(aj.k)}, em bom aspecto com ${com(aj.com)}. O que solta o nó é ${X.ajuda[aj.k]}.` : ''}</p>`;
    }

    // eixo
    const op = (c.sS + 6) % 12, e = X.eixo[c.sS % 6];
    const eTxt = (c.sA === op ? X.eixoAtivo : c.sA === c.sS ? X.eixoIgual : X.eixoOutro).replace(/\{sol\}/g, S[c.sS]).replace('{asc}', S[c.sA]).replace('{oposto}', S[op]);

    const ondeAlma = c.alma === 'vulcano' ? 'e com Vulcano, que caminha junto do Sol' : `e com ${com(c.alma)} em ${sg(c.lonAlma)}`;
    return `<section class="band soul" id="duaschaves"><div class="in" style="display:block">
 <h2>As duas chaves</h2>
 <p>${nome ? `${nome}, não` : 'Não'} vou me estender: guarde o que fizer sentido e deixe o resto descansar. Toda carta tem <b>duas chaves</b>. Uma é a da alma, que mostra para onde a vida chama você. A outra é a pessoal, que mostra como você já sabe viver. O trabalho é deixar que <b>a primeira conduza a segunda</b>.</p>
 <h3>A chave da alma</h3>
 <p>Tem a ver com <b>${S[c.sA]}</b>, o seu Ascendente, ${ondeAlma}. ${T.esoterico[c.sA].texto.replace(/^.*?\. /, '')}</p>
 <p>${X.alma[c.casaAlma]}</p>
 ${c.fronteira ? `<p>O seu Ascendente está no finzinho de ${S[c.sA]}. Leia também o que se diz de ${S[(c.sA + 1) % 12]}: poucos minutos de diferença na hora mudam o signo, e as duas qualidades se misturam.</p>` : ''}
 <h3>A chave pessoal</h3>
 <p>Tem a ver com <b>${S[c.sS]}</b>, o seu Sol${c.pessoal === 'sol' ? '' : `, e com ${com(c.pessoal)}, que cuida dele em ${sg(c.lonPessoal)}, na sala ${c.casaPessoal}`}. ${X.sol[c.sS]} ${X.pessoal[c.casaPessoal]}</p>
 <h3>Como as duas conversam</h3>
 <p>${conv}</p>
 <h3>Por onde tudo passa: ${v.nome}</h3>
 <p>${v.texto}</p>
 <p>${porque}${seg}</p>
 <h3>O nó que resiste</h3>
 ${noTxt}
 <h3>O que pede união</h3>
 <p>${eTxt}</p>
 <ul class="pontos"><li>${e[0]}</li><li>${e[1]}</li></ul>
 <h3>Para refletir</h3>
 <p>${v.reflita}</p>
</div></section>`;
  }

  root.LapisChaves = { calcular, secao };
})(typeof window !== 'undefined' ? window : globalThis);
