/* Lápis — o planeta que domina a carta e o planeta mais alto do céu.
   Dominante: regências (Ascendente, Sol, Lua), ângulos, dignidade, aspectos aos luminares e dispositor final,
   como no regente da natividade da tradição. Mais alto: o planeta acima do horizonte mais perto do Meio do Céu. */
(function (root) {
  const PL = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
  const MOD = { 7: 'plutao', 10: 'urano', 11: 'netuno' };

  function calc(L, r, T2) {
    const { P, H, sign } = r;
    const sc = Object.fromEntries(PL.map(k => [k, 0]));
    const rege = (s, w) => { sc[T2.regente[s]] += w; if (MOD[s]) sc[MOD[s]] += w * 0.5; };
    if (H) rege(L.signOf(H.asc), 4);
    rege(sign('sol'), 3); rege(sign('lua'), 2);
    const angDist = k => H ? Math.min(...[H.asc, H.mc, L.norm(H.asc + 180), L.norm(H.mc + 180)].map(a => Math.abs(L.diff(P[k].lon, a)))) : 99;
    for (const k of PL) {
      if (H) { const a = angDist(k); if (a <= 8) sc[k] += 4 * (1.2 - a / 10); else if ([1, 4, 7, 10].includes(r.casa[k])) sc[k] += 1.5; }
      const d = T2.dign[k], s = sign(k);
      if (d) { if (d.dom.includes(s) || d.exa.includes(s)) sc[k] += 2; else if (d.exi.includes(s) || d.que.includes(s)) sc[k] -= 1; }
      for (const o of ['sol', 'lua'].concat(H ? ['asc'] : [])) { if (o === k) continue; const a = L.aspect(P[k].lon, o === 'asc' ? H.asc : P[o].lon, 0.8); if (a) sc[k] += a.key === 'conjuncao' ? 1.2 : 0.7; }
      if (r.finais && r.finais.includes(k)) sc[k] += 2;
    }
    const lista = PL.slice().sort((a, c) => sc[c] - sc[a]);
    const d1 = lista[0];
    const m = [];
    if (H && T2.regente[L.signOf(H.asc)] === d1) m.push('rege o Ascendente');
    if (T2.regente[sign('sol')] === d1) m.push('rege o Sol');
    if (T2.regente[sign('lua')] === d1) m.push('rege a Lua');
    if (angDist(d1) <= 8) m.push('é angular (em conjunção com um dos quatro ângulos do mapa)');
    const dg = T2.dign[d1]; if (dg && (dg.dom.includes(sign(d1)) || dg.exa.includes(sign(d1)))) m.push(`está forte em ${L.SIGNS[sign(d1)]}`);
    if (r.donoUnico && r.finais.includes(d1)) m.push('é o dispositor final (aquele a quem os outros planetas "respondem")');
    const porque = m.length ? m.join(', ').replace(/, ([^,]*)$/, ' e $1') : 'reúne mais ligações com os pontos centrais do mapa';
    // o mais alto: acima do horizonte (casas 7 a 12), mais perto do Meio do Céu
    let alto = null;
    if (H) for (const k of PL) { if (r.casa[k] < 7) continue; const d = Math.abs(L.diff(P[k].lon, H.mc)); if (!alto || d < alto.d) alto = { k, d }; }
    // planeta em conjunção com um dos quatro ângulos: o mais próximo, até 8 graus
    let perto = null;
    if (H) for (const k of PL) for (const [a, lon] of [['asc', H.asc], ['mc', H.mc], ['dc', L.norm(H.asc + 180)], ['fc', L.norm(H.mc + 180)]]) { const d = Math.abs(L.diff(P[k].lon, lon)); if (d <= 8 && (!perto || d < perto.d)) perto = { k, a, d }; }
    return { lista, d1, d2: lista[1], porque, alto, perto, sc };
  }

  const TX = {
    sol: { adj: 'solar', outro: 'A carta é solar: pede brilho próprio, criação e um lugar no centro da própria história. O desafio é não depender do aplauso.', txt: 'A carta é solar: a vida pede que você brilhe com o que é seu, crie e assuma o centro da própria história.', sombra: 'O desafio é não depender do aplauso para saber quem é.', alto: 'O Sol no alto do céu pede visibilidade: a sua realização passa por ser vista e reconhecida pelo que faz.' },
    lua: { adj: 'lunar', outro: 'A carta é lunar: a sensibilidade, a memória e o cuidado vão na frente, e o sentir chega antes do pensar. O desafio é não se perder nas marés do humor.', txt: 'A carta é lunar: a sensibilidade, a memória e o cuidado guiam a sua vida. Você sente antes de pensar.', sombra: 'O desafio é não se perder nas marés do humor nem nas necessidades dos outros.', alto: 'A Lua no alto do céu liga a vida pública ao cuidado: o público, as pessoas e a família aparecem no seu caminho.' },
    mercurio: { adj: 'mercurial', outro: 'A carta é mercurial: a mente, a palavra e a troca são o instrumento. O desafio é não viver só na cabeça e dar corpo ao que se pensa.', txt: 'A carta é mercurial: a mente, a palavra e a troca são o seu instrumento. Você entende o mundo conversando.', sombra: 'O desafio é não viver só na cabeça e dar corpo ao que pensa.', alto: 'Mercúrio no alto do céu faz da palavra, do ensino ou do comércio uma marca pública sua.' },
    venus: { adj: 'venusiana', outro: 'A carta é venusiana: beleza, afeto e harmonia dão o tom, com o dom de unir. O desafio é não abrir mão de si para agradar.', txt: 'A carta é venusiana: beleza, afeto e harmonia dão o tom. Você tem o dom de unir e de tornar a vida mais bonita.', sombra: 'O desafio é não abrir mão de si para agradar.', alto: 'Vênus no alto do céu traz graça e simpatia ao seu lugar no mundo: arte, relações e beleza abrem caminhos.' },
    marte: { adj: 'marciana', outro: 'A carta é marciana: coragem, desejo e ação, com gosto por enfrentar e começar. O desafio é transformar a raiva em força, e não em guerra.', txt: 'A carta é marciana: coragem, desejo e ação movem você. Você nasceu para enfrentar e começar.', sombra: 'O desafio é transformar a raiva em força, e não em guerra.', alto: 'Marte no alto do céu dá ambição e combate: você conquista o seu lugar com as próprias mãos.' },
    jupiter: { adj: 'jupiteriana', outro: 'A carta é jupiteriana: fé, generosidade e visão ampla, com alegria em ensinar. O desafio é a medida.', txt: 'A carta é jupiteriana: fé, generosidade e visão ampla guiam você. Você cresce ensinando e buscando sentido.', sombra: 'O desafio é a medida: não prometer nem esperar demais.', alto: 'Júpiter no alto do céu é sinal clássico de proteção e reconhecimento: orientar, ensinar e ampliar fazem parte da sua missão.' },
    saturno: { adj: 'saturnina', outro: 'A carta é saturnina: responsabilidade, constância e profundidade. O desafio é não se cobrar além do humano e permitir-se leveza.', txt: 'A carta é saturnina: responsabilidade, constância e profundidade marcam você. Liz Greene lembra que Saturno é o mestre que inicia.', sombra: 'O desafio é não se cobrar além do humano e permitir-se leveza.', alto: 'Saturno no alto do céu constrói uma autoridade lenta e sólida: o sucesso vem com o tempo, e dura.' },
    urano: { adj: 'uraniana', outro: 'A carta é uraniana: liberdade, originalidade e gosto pelo novo. O desafio é não romper só por romper.', txt: 'A carta é uraniana: liberdade, originalidade e mudança são a sua natureza. Você veio para despertar o novo.', sombra: 'O desafio é não romper só por romper: a liberdade também constrói.', alto: 'Urano no alto do céu pede um caminho original e livre: mudanças de rumo fazem parte da sua vocação.' },
    netuno: { adj: 'netuniana', outro: 'A carta é netuniana: sensibilidade, imaginação e um sentido para o invisível. O desafio é ter limites claros.', txt: 'A carta é netuniana: sensibilidade, imaginação e espiritualidade conduzem você. Você sente o invisível.', sombra: 'O desafio é ter limites claros e não se perder em ilusões.', alto: 'Netuno no alto do céu traz uma vocação de inspiração, arte ou serviço espiritual.' },
    plutao: { adj: 'plutoniana', outro: 'A carta é plutoniana: intensidade, profundidade e força para renascer das crises. O desafio é soltar o controle.', txt: 'A carta é plutoniana: intensidade, profundidade e poder de transformação marcam você. Você renasce das crises.', sombra: 'O desafio é soltar o controle e confiar no processo.', alto: 'Plutão no alto do céu dá força de transformação pública: a sua obra passa por crises que renovam.' }
  };

  /* O planeta angular como lente de aumento (blog LOGOS, "Investigando o poder dos 4 ângulos").
     Os dois usos de cada planeta valem para todos: nunca dizer em qual a pessoa está. */
  const ANGULO = {
    asc: ['o Ascendente', 'No Ascendente, a alma aspira a ser quem veio ser'],
    fc: ['o Fundo do Céu', 'No Fundo do Céu, a alma entra na forma: a família, a casa e a herança'],
    dc: ['o Descendente', 'No Descendente, a alma procura lugar junto do outro'],
    mc: ['o Meio do Céu', 'No Meio do Céu, o que amadureceu por dentro vira serviço aos outros']
  };
  const LENTE = {
    sol: ['a luz quer ser vista', 'a luz mostra o caminho a quem está perto'],
    lua: ['o passado decide por você', 'a memória vira cuidado, e o instinto vira compreensão'],
    mercurio: ['a palavra corre e se dispersa', 'a mente faz a ponte entre o que você compreende e o que os outros precisam ouvir'],
    venus: ['o afeto espera algo em troca', 'dar e receber acontecem no mesmo gesto'],
    marte: ['a força procura uma briga', 'a coragem serve a um ideal'],
    jupiter: ['a fé promete mais do que cabe', 'a generosidade ensina e inclui'],
    saturno: ['o medo ergue um muro', 'o limite vira uma pausa para refletir e escolher de novo'],
    urano: ['a diferença vira ruptura', 'a intuição vira algo prático, que liberta também os outros'],
    netuno: ['a sensibilidade foge para a ilusão', 'a sensibilidade vira compaixão'],
    plutao: ['a mão se fecha para não perder', 'só cai o que já não tinha sentido, e o essencial fica']
  };

  const INTRO = 'Todo mapa tem um planeta que fala mais alto, e a tradição o chamava de regente da natividade. Ele rege o Ascendente, o Sol ou a Lua, está forte no próprio signo, em conjunção com um ângulo do mapa ou ligado a muitos pontos. Os antigos também davam força especial ao planeta mais alto do céu, perto do Meio do Céu: ele "domina" a carta e marca o que a vida torna visível.';

  /* Bloco HTML para as leituras de adultos. ctx: { L, NM, gl, TA, nome? } */
  function bloco(D, r, ctx, opts = {}) {
    const { L, NM, gl, TA } = ctx, d = TX[D.d1], d2 = TX[D.d2];
    const quem = opts.quem ? `${opts.quem}: ` : '';
    const casa = k => r.H ? `, na casa ${r.casa[k]} (${TA.casa[r.casa[k]].nome.toLowerCase()})` : '';
    const pj = opts.angular && D.perto, J = pj && ANGULO[pj.a], X = pj && LENTE[pj.k];
    const alto = pj ? `<p><b class="rot">Planeta angular: ${NM[pj.k]} em conjunção com ${J[0]}.</b> Um planeta em conjunção com um dos quatro ângulos do mapa ganha força, como sob uma lente de aumento. ${J[1]}.</p>
 <ul class="pontos"><li><b>No automático, repetindo o que já conhece:</b> ${X[0]}.</li><li><b>Com consciência, a serviço de algo maior:</b> ${X[1]}.</li></ul>` : D.alto ? `<p><b class="rot">${quem}No alto do céu: ${NM[D.alto.k]}${D.alto.d <= 10 ? ', em conjunção com o Meio do Céu' : ''}.</b> ${TX[D.alto.k].alto}${D.alto.k === D.d1 ? ' E ele é o mesmo planeta que domina a carta, o que dobra a sua força.' : ''}</p>` : '';
    return `<div class="dom-box"><span class="dom-g">${gl(D.d1)}</span><div>
  <h3>${quem}${NM[D.d1]} domina a carta</h3>
  <p class="tag">${NM[D.d1]} em ${L.SIGNS[r.sign(D.d1)]}${casa(D.d1)}</p>
  <p><b>Por que esse planeta:</b> ${D.porque}.</p>
  <p>${opts.quem && opts.quem !== 'Você' ? d.outro : `${d.txt} ${d.sombra}`}</p>
  ${opts.curto ? '' : `<p class="small"><b>Logo depois vem ${NM[D.d2]}:</b> ${d2.txt.replace(/^A carta é \S+: /, '').charAt(0).toLowerCase() + d2.txt.replace(/^A carta é \S+: /, '').slice(1)}</p>`}
 </div></div>${opts.semAlto ? '' : alto}`;
  }

  root.LapisDom = { calc, bloco, TX, INTRO };
})(window);
