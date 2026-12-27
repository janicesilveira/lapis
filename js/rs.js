/* Lápis — Revolução Solar relocada: instante do retorno, pontuação de cada cidade e trânsitos do ano.
   Regras de base: Alexandre Volguine e Ciro Discepolo (RS dirigida/relocada), como as usa Maricy Vogel. */
(function (root) {
  const L = root.LapisAstro || require('./astro.js');
  const { planets, houses, houseOf, aspect, diff } = L;

  const INTENCOES = {
    trabalho: { nome: 'Trabalho e vocação', casas: [10, 2, 11] },
    amor: { nome: 'Amor e encontros', casas: [7, 5] },
    casa: { nome: 'Casa e família', casas: [4] },
    prosperidade: { nome: 'Dinheiro e segurança', casas: [2, 11] },
    estudo: { nome: 'Estudo, viagem e espiritualidade', casas: [9, 3] },
    criar: { nome: 'Criatividade e filhos', casas: [5] },
    saude: { nome: 'Saúde e vitalidade', casas: [] }
  };

  const NOMES = { sol: 'Sol', lua: 'Lua', mercurio: 'Mercúrio', venus: 'Vênus', marte: 'Marte', jupiter: 'Júpiter', saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron', nodoNorte: 'Nodo Norte', nodoSul: 'Nodo Sul' };
  const CASA_TEMA = ['', 'o corpo e a imagem', 'o dinheiro e os recursos', 'a palavra e os estudos', 'a casa e a família', 'o amor e a criatividade', 'o trabalho e a saúde', 'as parcerias', 'as crises e as heranças', 'as viagens e a fé', 'a carreira e a vocação', 'os amigos e os projetos', 'o mundo interior'];
  const CASA_DE = ['', 'do corpo e da imagem', 'do dinheiro e dos recursos', 'da palavra e dos estudos', 'da casa e da família', 'do amor e da criatividade', 'do trabalho e da saúde', 'das parcerias', 'das crises e das heranças', 'das viagens e da fé', 'da carreira e da vocação', 'dos amigos e dos projetos', 'do mundo interior'];

  /* Pontua uma cidade. natal = {houses}, rs = posições no instante da RS. */
  function scoreCity(rsPlanets, h, natalCusps, intencao) {
    const ang = { asc: h.asc, mc: h.mc, dsc: L.norm(h.asc + 180), ic: L.norm(h.mc + 180) };
    const casa = k => houseOf(rsPlanets[k].lon, h.cusps);
    const perto = (k, a, orb) => Math.abs(diff(rsPlanets[k].lon, ang[a])) <= orb;
    const pos = [], neg = [];
    let s = 0;
    const add = (v, txt) => { s += v; (v >= 0 ? pos : neg).push({ v, txt }); };
    const w = intencao === 'saude' ? 1.5 : 1;

    // 1. Ascendente da RS em casa natal 1, 6 ou 12 (regra central de Discepolo)
    if (natalCusps) {
      const c = houseOf(h.asc, natalCusps);
      if (c === 1 || c === 6 || c === 12) add(-28 * w, `Ascendente do ano cai na sua casa ${c} natal, posição que pede mais recolhimento e cuidado`);
    }
    // 2. Sol da RS
    const dist0 = (k, x) => Math.abs(diff(rsPlanets[k].lon, x));
    const solMC = dist0('sol', h.mc) <= 6;
    const cs = solMC ? 10 : casa('sol');
    const SOL = { 10: 22, 11: 16, 9: 10, 7: 9, 5: 9, 4: 7, 2: 6, 3: 5 };
    if (solMC) add(26 + 4 * (1 - dist0('sol', h.mc) / 6), 'Sol sobre o Meio do Céu: um ano de visibilidade e realização');
    else {
      if (cs === 10 || cs === 9) s += 6 * Math.max(0, 1 - dist0('sol', h.mc) / 30);
      if (SOL[cs]) add(SOL[cs], `Sol na casa ${cs}: o ano gira em torno ${CASA_DE[cs]}`);
    }
    if (cs === 1 || cs === 6 || cs === 12) add(-24 * w, `Sol na casa ${cs}, um ano que pede cuidado com a energia`);
    if (cs === 8) add(-8, 'Sol na casa 8, ano de transformações profundas');
    // 3. Benéficos em ângulo
    const dist = (k, a) => Math.abs(diff(rsPlanets[k].lon, ang[a]));
    if (perto('jupiter', 'mc', 10)) add(8 + 8 * (1 - dist('jupiter', 'mc') / 10), 'Júpiter no alto do mapa, abrindo portas no mundo');
    else if (perto('jupiter', 'asc', 10)) add(7 + 6 * (1 - dist('jupiter', 'asc') / 10), 'Júpiter no Ascendente, confiança e proteção');
    else if ([10, 1, 7, 4].includes(casa('jupiter'))) add(6, `Júpiter na casa ${casa('jupiter')}, área de crescimento`);
    if (perto('venus', 'mc', 8) || perto('venus', 'asc', 8)) add(8, 'Vênus num ângulo do mapa, harmonia e beleza em evidência');
    // 4. Planetas exigentes
    const cm = casa('marte');
    if ([1, 6, 12].includes(cm)) add(-16 * w, `Marte na casa ${cm}, risco de desgaste e atritos`);
    else if ([7, 10].includes(cm)) add(-7, `Marte na casa ${cm}, disputas pedem cuidado`);
    const dAng = k => Math.min(dist(k, 'asc'), dist(k, 'mc'), dist(k, 'dsc'), dist(k, 'ic'));
    if (dAng('marte') <= 8) add(-5 - 6 * (1 - dAng('marte') / 8), 'Marte colado num ângulo do mapa');
    const csa = casa('saturno');
    if ([1, 6, 12].includes(csa)) add(-13 * w, `Saturno na casa ${csa}, ano de peso e responsabilidade`);
    else if ([7, 10].includes(csa)) add(-6, `Saturno na casa ${csa}, ${csa === 10 ? 'a carreira pede esforço e paciência' : 'as relações pedem maturidade'}`);
    if (dAng('saturno') <= 8) add(-6 - 7 * (1 - dAng('saturno') / 8), 'Saturno sobre um ângulo do mapa');
    // Sol junto de Saturno ou Marte (Volguine): o brilho do ano vem com peso
    if (Math.abs(diff(rsPlanets.sol.lon, rsPlanets.saturno.lon)) <= 7) add(-8, 'Sol junto de Saturno: o destaque do ano vem com cobranças');
    if (Math.abs(diff(rsPlanets.sol.lon, rsPlanets.marte.lon)) <= 6) add(-5, 'Sol junto de Marte: ano intenso, de muita energia e atrito');
    for (const k of ['urano', 'netuno', 'plutao']) {
      if (perto(k, 'asc', 4)) add(-8, `${NOMES[k]} sobre o Ascendente do ano`);
      else if (casa(k) === 1) add(-4, `${NOMES[k]} na casa 1`);
    }
    // 5. Stellium em 1, 6 ou 12
    const pesados = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'].filter(k => [1, 6, 12].includes(casa(k)));
    if (pesados.length >= 3) add(-10 * w, `${pesados.length} planetas concentrados nas casas 1, 6 e 12`);
    // 6. Intenção
    const alvo = INTENCOES[intencao]?.casas || [];
    for (const k of ['sol', 'jupiter', 'venus']) {
      const ck = k === 'sol' ? cs : casa(k);
      if (!alvo.includes(ck)) continue;
      const ja = pos.find(p => p.txt.startsWith(NOMES[k]));
      if (ja) { ja.v += 10; s += 10; } else add(10, `${NOMES[k]} na casa ${ck}, que favorece ${CASA_TEMA[ck]}`);
    }

    const score = Math.round(100 / (1 + Math.exp(-(s - 4) / 26)));
    pos.sort((a, b) => b.v - a.v); neg.sort((a, b) => a.v - b.v);
    return { score, raw: s, pos, neg, casaSol: cs };
  }

  const NIVEIS = [[82, 'Excelente'], [68, 'Muito bom'], [54, 'Bom'], [38, 'Com ressalvas'], [0, 'Exigente']];
  const nivel = s => NIVEIS.find(([m]) => s >= m)[1];

  /* Trânsitos fortes no instante da RS sobre os pontos natais. */
  function transitos(rsP, natalP, natalH) {
    const pontos = { sol: natalP.sol.lon, lua: natalP.lua.lon, mercurio: natalP.mercurio.lon, venus: natalP.venus.lon, marte: natalP.marte.lon };
    if (natalH) { pontos.asc = natalH.asc; pontos.mc = natalH.mc; }
    const lentos = ['jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'quiron'];
    const out = [];
    for (const t of lentos) {
      if (!rsP[t]) continue;
      for (const p in pontos) {
        const a = aspect(rsP[t].lon, pontos[p], t === 'jupiter' || t === 'saturno' ? 0.45 : 0.35);
        if (a && a.key !== 'sextil') out.push({ planeta: t, ponto: p, aspecto: a.key, orb: a.orb });
      }
    }
    const peso = x => (['sol', 'lua', 'asc', 'mc'].includes(x.ponto) ? 0 : 2) + x.orb + (x.planeta === 'quiron' ? 1.5 : 0);
    return out.sort((a, b) => peso(a) - peso(b)).slice(0, 4);
  }

  /* Relatório completo. birth = {date (UTC), lat, lon}; opts = {year, intencao, alcance:'brasil'|'mundo', home:{name,lat,lon}} */
  function report(birth, cities, opts) {
    const natalP = planets(birth.date);
    const natalH = houses(birth.date, birth.lat, birth.lon);
    const bd = birth.local; // {y,m,d}
    const when = L.solarReturn(natalP.sol.lon, opts.year, bd.m, bd.d);
    const rsP = planets(when);
    const ranked = [];
    for (const c of cities) {
      const h = houses(when, c.lat, c.lon);
      const r = scoreCity(rsP, h, natalH.cusps, opts.intencao);
      ranked.push({ city: c, houses: h, ...r, nivel: nivel(r.score) });
    }
    ranked.sort((a, b) => b.raw - a.raw);
    let home = null;
    if (opts.home) {
      const h = houses(when, opts.home.lat, opts.home.lon);
      home = { city: opts.home, houses: h, ...scoreCity(rsP, h, natalH.cusps, opts.intencao) };
      home.nivel = nivel(home.score);
    }
    return { when, natalP, natalH, rsP, ranked, home, transitos: transitos(rsP, natalP, natalH) };
  }

  const api = { report, scoreCity, transitos, INTENCOES, NOMES, CASA_TEMA, CASA_DE, nivel };
  if (typeof module !== 'undefined') module.exports = api; else root.LapisRS = api;
})(typeof window !== 'undefined' ? window : globalThis);
