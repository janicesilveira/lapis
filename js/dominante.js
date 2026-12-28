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
    if (angDist(d1) <= 8) m.push('está em conjunção com um dos quatro ângulos do mapa');
    const dg = T2.dign[d1]; if (dg && (dg.dom.includes(sign(d1)) || dg.exa.includes(sign(d1)))) m.push(`está forte em ${L.SIGNS[sign(d1)]}`);
    if (r.donoUnico && r.finais.includes(d1)) m.push('todos os outros planetas respondem a ele, de regente em regente');
    const porque = m.length ? m.join(', ').replace(/, ([^,]*)$/, ' e $1') : 'reúne mais ligações com os pontos centrais do mapa';
    // o mais alto: acima do horizonte (casas 7 a 12), mais perto do Meio do Céu
    let alto = null;
    if (H) for (const k of PL) { if (r.casa[k] < 7) continue; const d = Math.abs(L.diff(P[k].lon, H.mc)); if (!alto || d < alto.d) alto = { k, d }; }
    // planeta em conjunção com um dos quatro ângulos: o mais próximo, até 8 graus
    let perto = null;
    if (H) for (const k of PL) for (const [a, lon] of [['asc', H.asc], ['mc', H.mc], ['dc', L.norm(H.asc + 180)], ['fc', L.norm(H.mc + 180)]]) { const d = Math.abs(L.diff(P[k].lon, lon)); if (d <= 8 && (!perto || d < perto.d)) perto = { k, a, d }; }
    return { lista, d1, d2: lista[1], porque, alto, perto, sc };
  }

  /* adj: como se chama; outro: no Encontro; alto: na Vocação, quando é o mais alto do céu; ciclo, oficio e ano: a frase própria de cada leitura. */
  const TX = {
    sol: { adj: 'solar', outro: 'precisa criar, decidir e ter um lugar próprio, e às vezes depende demais do elogio.', alto: 'as pessoas veem você logo, e o seu nome fica ligado ao que você faz', ciclo: 'você sente mais as passagens que mexem com a sua identidade e com o rumo que escolheu', oficio: 'em qualquer trabalho, você precisa de autoria', ano: 'é um ano para decidir por si e aparecer mais' },
    lua: { adj: 'lunar', outro: 'sente antes de pensar e cuida quase sem perceber, e o humor do dia pesa bastante.', alto: 'as pessoas veem em você alguém que cuida, e procuram você por isso', ciclo: 'você sente mais as passagens que mexem com a casa, a família e a memória', oficio: 'em qualquer trabalho, você cuida de quem está em volta', ano: 'é um ano em que o que você sente pesa em cada escolha' },
    mercurio: { adj: 'mercurial', outro: 'entende a vida conversando, lendo e perguntando, e às vezes fica só na cabeça.', alto: 'as pessoas conhecem você pelo que diz, escreve ou ensina', ciclo: 'você atravessa melhor cada passagem quando entende o que está acontecendo e conversa sobre isso', oficio: 'em qualquer trabalho, você explica, organiza e liga as pessoas', ano: 'é um ano de muita conversa, estudo e papel para resolver' },
    venus: { adj: 'venusiana', outro: 'une as pessoas e procura o que é belo, e às vezes cede demais para agradar.', alto: 'as pessoas lembram de você pela gentileza e pelo bom gosto', ciclo: 'você sente mais as passagens que mexem com os afetos e com o que você valoriza', oficio: 'em qualquer trabalho, você melhora o ambiente e faz as pessoas se entenderem', ano: 'é um ano em que as relações e o que dá prazer ficam no centro' },
    marte: { adj: 'marciana', outro: 'age, começa e enfrenta, e precisa de cuidado para essa força não virar briga.', alto: 'as pessoas veem em você alguém que faz acontecer', ciclo: 'você tende a enfrentar cada passagem de frente, e ganha quando espera um pouco antes de agir', oficio: 'em qualquer trabalho, você toma a iniciativa', ano: 'é um ano de ação, em que vale escolher bem as brigas' },
    jupiter: { adj: 'jupiteriana', outro: 'confia, ensina e quer ver mais longe, e às vezes promete demais.', alto: 'as pessoas confiam no que você orienta e ensina', ciclo: 'você atravessa melhor cada passagem quando encontra nela um sentido', oficio: 'em qualquer trabalho, você acaba ensinando ou orientando alguém', ano: 'é um ano de crescer, e a medida é o cuidado' },
    saturno: { adj: 'saturnina', outro: 'é uma pessoa responsável e constante, e às vezes se cobra além do que é humano.', alto: 'as pessoas veem em você seriedade, e o respeito cresce com os anos', ciclo: 'você sente com força os retornos e as quadraturas de Saturno, e costuma sair deles com mais segurança', oficio: 'em qualquer trabalho, acabam deixando com você o que é difícil', ano: 'é um ano de compromisso, em que o que for bem feito fica' },
    urano: { adj: 'uraniana', outro: 'pensa diferente e precisa de liberdade, e às vezes rompe cedo demais.', alto: 'as pessoas reconhecem em você um jeito que não se parece com o de ninguém', ciclo: 'você sente mais as passagens que pedem mudança e liberdade, e elas costumam chegar de repente', oficio: 'em qualquer trabalho, você encontra um jeito novo de fazer', ano: 'é um ano de mudanças, e convém deixar espaço na agenda para elas' },
    netuno: { adj: 'netuniana', outro: 'é muito sensível e tem imaginação e fé, e precisa de limites claros.', alto: 'as pessoas veem em você sensibilidade, e nem sempre entendem logo o que você faz', ciclo: 'você sente as passagens antes que elas apareçam por fora, no corpo e nos sonhos', oficio: 'em qualquer trabalho, você percebe o que ninguém falou', ano: 'é um ano sensível, em que vale confirmar tudo o que for combinado' },
    plutao: { adj: 'plutoniana', outro: 'vai fundo e sabe recomeçar, e precisa aprender a soltar o controle.', alto: 'as pessoas sentem a sua força, e o seu trabalho muda de tempos em tempos', ciclo: 'você vive cada passagem com muita intensidade, e recomeça de verdade depois dela', oficio: 'em qualquer trabalho, você vai até a raiz do problema', ano: 'é um ano intenso, bom para terminar o que já acabou' }
  };

  /* O planeta angular como lente de aumento (blog LOGOS, "Investigando o poder dos 4 ângulos").
     Os dois usos de cada planeta valem para todos: nunca dizer em qual a pessoa está. */
  const ANGULO = {
    asc: ['o Ascendente'],
    fc: ['o Fundo do Céu'],
    dc: ['o Descendente'],
    mc: ['o Meio do Céu']
  };
  const LENTE = {
    sol: ['você quer ser o centro', 'a sua confiança anima quem está perto'],
    lua: ['o passado decide por você', 'você cuida bem porque entende o que o outro sente'],
    mercurio: ['você fala e pensa em mil coisas e não termina nenhuma', 'você explica de um jeito que todo mundo entende'],
    venus: ['você dá afeto esperando algo em troca', 'você gosta sem cobrar'],
    marte: ['você procura briga', 'você usa a coragem para defender o que importa'],
    jupiter: ['você promete mais do que pode cumprir', 'você ensina, inclui e divide'],
    saturno: ['você se fecha por medo', 'você para, pensa e escolhe melhor'],
    urano: ['você rompe só para mostrar que é livre', 'você encontra soluções novas, que ajudam também os outros'],
    netuno: ['você foge do que é difícil', 'você entende a dor dos outros e ajuda'],
    plutao: ['você controla tudo por medo de perder', 'você deixa ir o que já acabou e fica com o essencial']
  };

  /* O planeta angular em poucas palavras, para a conversa do Mapa da Alma. */
  const angulo = p => p && LENTE[p.k] ? { onde: ANGULO[p.a][0], a: LENTE[p.k][0], b: LENTE[p.k][1] } : null;
  root.LapisDom = { angulo, calc, TX };
})(window);
