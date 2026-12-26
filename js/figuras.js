/* Lápis — figuras da Vocação da Alma: um desenho simples por tópico, feito com os dados da própria carta.
   Cores e traços em css/app.css (.fig-v). Só formas e textos soltos: assim o PDF (js/pdf.js) consegue redesenhar. */
(function (root) {
  const f = n => n.toFixed(1), rad = g => g * Math.PI / 180;
  const C = () => root.LapisChart;
  const tx = (x, y, s, c, a = 'middle') => `<text x="${f(x)}" y="${f(y)}" class="${c}" text-anchor="${a}" dominant-baseline="central">${s}</text>`;
  const ln = (x1, y1, x2, y2, c) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${c}"/>`;
  const ci = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" class="${c}"/>`;
  const pt = (d, c) => `<path d="${d}" class="${c}"/>`;
  const signo = (x, y, s, c = 'g fv-g') => tx(x, y, C().vs(C().SG[s]), c);
  /* A Terra e Vulcano não estão na fonte dos símbolos: são desenhados. */
  function astro(x, y, k) {
    if (k === 'terra') return ci(x, y, 9, 'fv-t') + ln(x - 9, y, x + 9, y, 'fv-t') + ln(x, y - 9, x, y + 9, 'fv-t');
    if (k === 'vulcano') return pt(`M${x - 8} ${y + 8}H${x + 8}M${x} ${y + 8}V${y - 9}M${x - 7} ${y - 2}L${x} ${y - 9}L${x + 7} ${y - 2}`, 'fv-t');
    if (k === 'asc' || k === 'mc') return tx(x, y, k === 'asc' ? 'AC' : 'MC', 'fv-ab');
    return tx(x, y, C().vs(C().GL[k]), 'g fv-g');
  }
  const selo = (x, y, r, dentro, c = 'fv-selo') => ci(x, y, r, c) + dentro;
  const figura = (h, rotulo, corpo, legenda) => `<figure class="fig-v"><svg viewBox="0 0 360 ${h}" role="img" aria-label="${rotulo}">${corpo}</svg><figcaption>${legenda}</figcaption></figure>`;
  const setor = (cx, cy, r, R, a, b, c) => { // de a até b, em graus, no sentido das casas (anti-horário)
    const p = (g, q) => `${f(cx + q * Math.cos(rad(g)))} ${f(cy - q * Math.sin(rad(g)))}`, l = ((b - a) % 360 + 360) % 360 > 180 ? 1 : 0;
    return pt(`M${p(a, r)}L${p(a, R)}A${R} ${R} 0 ${l} 0 ${p(b, R)}L${p(b, r)}A${r} ${r} 0 ${l} 1 ${p(a, r)}Z`, c);
  };

  /* As três casas do trabalho. */
  function trabalho(S, s10, s6, s2) {
    const cx = 180, cy = 150, meio = n => 180 + (n - 1) * 30 + 15, ps = {};
    let s = '';
    for (let n = 1; n <= 12; n++) {
      const on = [2, 6, 10].includes(n), g = meio(n);
      s += setor(cx, cy, 48, 92, g - 15, g + 15, on ? 'fv-on' : 'fv-off');
      s += tx(cx + 70 * Math.cos(rad(g)), cy - 70 * Math.sin(rad(g)), n, on ? 'fv-n1' : 'fv-n0');
      if (on) ps[n] = `${f(cx + 46 * Math.cos(rad(g)))} ${f(cy - 46 * Math.sin(rad(g)))}`;
    }
    s += pt(`M${ps[10]}L${ps[2]}L${ps[6]}Z`, 'fv-tri');
    s += tx(180, 22, 'O chamado', 'fv-b') + tx(180, 42, `${S[s10]} na casa 10`, 'fv-s');
    s += tx(12, 252, 'Os talentos', 'fv-b', 'start') + tx(12, 272, `${S[s2]} na casa 2`, 'fv-s', 'start');
    s += tx(348, 252, 'O dia a dia', 'fv-b', 'end') + tx(348, 272, `${S[s6]} na casa 6`, 'fv-s', 'end');
    return figura(286, 'As casas 2, 6 e 10 na roda do mapa', s, 'As três casas do trabalho formam um triângulo: o que você sabe fazer, o que faz todo dia e o que oferece ao mundo.');
  }

  /* Do Ascendente ao Meio do Céu. */
  function destino(S, sA, sM) {
    let s = ln(16, 196, 344, 196, 'fv-l') + pt('M62 196A160 134 0 0 1 222 62', 'fv-arco') + pt('M197 54L222 62L200 76', 'fv-arco');
    for (const [x, y] of [[78, 144], [120, 97], [170, 70]]) s += ci(x, y, 3, 'fv-ponto');
    s += selo(62, 196, 24, signo(62, 196, sA)) + selo(252, 62, 24, signo(252, 62, sM));
    s += tx(12, 236, `Ascendente em ${S[sA]}`, 'fv-b', 'start');
    s += tx(12, 256, 'o que a alma veio ser', 'fv-s', 'start');
    s += tx(348, 106, 'Meio do Céu', 'fv-b', 'end') + tx(348, 126, `em ${S[sM]}`, 'fv-b', 'end') + tx(348, 146, 'a obra no mundo', 'fv-s', 'end');
    return figura(270, `Do Ascendente em ${S[sA]} ao Meio do Céu em ${S[sM]}`, s, 'A alma nasce no horizonte e sobe até o ponto mais alto do céu, onde a essência vira obra.');
  }

  /* Os regentes do Meio do Céu. a, b: {k, nome, signo, casa} */
  function guardas(S, sM, a, b) {
    let s = '';
    if (a.k === b.k) {
      s += ln(180, 62, 180, 116, 'fv-arco') + selo(180, 38, 24, signo(180, 38, sM)) + ci(180, 146, 36, 'fv-anel') + selo(180, 146, 29, astro(180, 146, a.k));
      s += tx(180, 200, `${a.nome} na casa ${a.casa}`, 'fv-b') + tx(180, 220, 'dá a forma e dá a alma', 'fv-s');
      return figura(236, `Um só regente cuida do Meio do Céu em ${S[sM]}`, s, `${S[sM]}, no alto do mapa, tem um só regente para a profissão e para o sentido dela.`);
    }
    s += pt('M160 52L92 116', 'fv-l2') + pt('M200 52L268 116', 'fv-arco');
    s += selo(180, 38, 24, signo(180, 38, sM)) + selo(80, 138, 28, astro(80, 138, a.k), 'fv-selo2') + selo(280, 138, 28, astro(280, 138, b.k));
    for (const [x, o, t] of [[80, a, 'dá a forma'], [280, b, 'dá a alma']]) s += tx(x, 186, o.nome, 'fv-b') + tx(x, 206, `casa ${o.casa}, em ${S[o.signo]}`, 'fv-s') + tx(x, 226, t, 'fv-i');
    return figura(242, `Os dois regentes do Meio do Céu em ${S[sM]}`, s, 'À esquerda, o regente comum, que cuida da profissão. À direita, o regente esotérico, que cuida do sentido.');
  }

  /* Da raiz ao fruto. */
  function arvore(S, sR, sM) {
    let s = ln(20, 196, 340, 196, 'fv-l');
    s += pt('M180 196C176 160 178 140 180 112M180 158C160 146 146 134 138 116M180 146C200 134 214 124 222 108', 'fv-arco');
    s += pt('M180 196C178 214 180 228 180 244M180 204C160 214 146 222 128 224M180 204C200 214 214 222 232 224', 'fv-l2');
    for (const [x, y, r] of [[138, 90, 26], [222, 84, 26], [150, 52, 24], [210, 48, 24]]) s += ci(x, y, r, 'fv-copa');
    s += selo(180, 74, 27, signo(180, 74, sM)) + selo(180, 262, 24, signo(180, 262, sR), 'fv-selo2');
    s += tx(348, 60, S[sM], 'fv-b', 'end') + tx(348, 80, 'casa 10', 'fv-s', 'end') + tx(12, 60, 'o fruto', 'fv-i', 'start');
    s += tx(348, 254, S[sR], 'fv-b', 'end') + tx(348, 274, 'casa 4', 'fv-s', 'end') + tx(12, 264, 'a raiz', 'fv-i', 'start');
    return figura(296, `Árvore com a raiz em ${S[sR]} e o fruto em ${S[sM]}`, s, 'O que você trouxe pronto fica na raiz. O que você faz disso, com consciência, é o fruto.');
  }

  /* As relações citadas, na roda real. pts: {chave: longitude}; linhas: [chave, chave, flui]; cheias: casas em destaque. */
  function relacoes(H, pts, linhas, cheias) {
    const n360 = x => ((x % 360) + 360) % 360, cx = 180, cy = 172, g = lon => 180 + lon - H.asc;
    const P = (lon, r) => [cx + r * Math.cos(rad(g(lon))), cy - r * Math.sin(rad(g(lon)))];
    let s = '', cima = '';
    H.cusps.forEach((c, i) => {
      const w = n360(H.cusps[(i + 1) % 12] - c), on = cheias.includes(i + 1), [x, y] = P(c + w / 2, 144);
      const d = setor(cx, cy, 130, 158, g(c), g(c) + w, on ? 'fv-on' : 'fv-off') + tx(x, y, i + 1, on ? 'fv-n1' : 'fv-n0');
      if (on) cima += d; else s += d;
    });
    s += cima + ci(cx, cy, 84, 'fv-l');
    for (const [a, b, flui] of linhas) { const [x1, y1] = P(pts[a], 84), [x2, y2] = P(pts[b], 84); s += ln(x1, y1, x2, y2, flui ? 'fv-flui' : 'fv-atrito'); }
    // afasta os símbolos vizinhos: a volta começa depois do maior vão, para a ordem nunca se inverter
    const it = Object.keys(pts).map(k => ({ k, lon: n360(pts[k]) })).sort((a, b) => a.lon - b.lon);
    const vao = i => n360(it[i].lon - it[(i + it.length - 1) % it.length].lon) || 360;
    const ini = it.reduce((m, _, i) => vao(i) > vao(m) ? i : m, 0);
    it.push(...it.splice(0, ini)); it.forEach(o => { o.pos = it[0].lon + n360(o.lon - it[0].lon); });
    for (let v = 0; v < 80; v++) for (let i = 1; i < it.length; i++) { const d = it[i].pos - it[i - 1].pos; if (d < 15) { it[i - 1].pos -= (15 - d) / 2; it[i].pos += (15 - d) / 2; } }
    for (const p of it) { const [x, y] = P(p.lon, 84), [gx, gy] = P(p.pos, 108); s += ci(x, y, 3, 'fv-ponto') + astro(gx, gy, p.k); }
    const flui = linhas.some(l => l[2]), atr = linhas.some(l => !l[2]);
    if (flui) s += ln(atr ? 40 : 122, 354, atr ? 70 : 152, 354, 'fv-flui') + tx(atr ? 78 : 160, 354, 'flui', 'fv-s', 'start');
    if (atr) s += ln(flui ? 176 : 90, 354, flui ? 206 : 120, 354, 'fv-atrito') + tx(flui ? 214 : 128, 354, 'atrito que ensina', 'fv-s', 'start');
    return figura(370, 'As relações citadas, desenhadas na roda do mapa', s, 'Só as forças citadas abaixo, no lugar em que estão no seu mapa. As casas douradas são as que mais pesam na sua vocação.');
  }

  /* Saturno como a pedra que fecha o arco. */
  function arco(casa) {
    let s = ln(60, 206, 300, 206, 'fv-l');
    for (const x of [92, 232]) for (const y of [170, 134]) s += `<rect x="${x}" y="${y}" width="36" height="36" class="fv-off"/>`;
    for (let i = 0; i < 7; i++) s += setor(180, 134, 52, i === 3 ? 100 : 88, i * 180 / 7, (i + 1) * 180 / 7, i === 3 ? 'fv-on' : 'fv-off');
    s += tx(180, 58, C().vs(C().GL.saturno), 'g fv-g fv-forte') + tx(180, 156, `casa ${casa}`, 'fv-b') + tx(180, 176, 'a porta', 'fv-i');
    return figura(218, `Arco de pedra com Saturno na pedra angular, casa ${casa}`, s, 'A pedra do meio é a mais apertada de todas, e é ela que sustenta o arco.');
  }

  /* Do Nodo Sul ao Nodo Norte. */
  function nodos(S, sul, cSul, norte, cNorte) {
    let s = pt('M66 140C140 140 130 100 180 90S240 46 286 46', 'fv-arco') + pt('M262 34L286 46L264 60', 'fv-arco');
    for (const [x, y] of [[118, 130], [180, 90], [232, 62]]) s += ci(x, y, 3, 'fv-ponto');
    s += selo(46, 140, 24, signo(46, 140, sul), 'fv-selo2') + selo(314, 46, 24, signo(314, 46, norte));
    s += tx(12, 182, `${S[sul]}, casa ${cSul}`, 'fv-b', 'start') + tx(12, 202, 'o que a alma já conhece', 'fv-s', 'start');
    s += tx(348, 104, `${S[norte]}, casa ${cNorte}`, 'fv-b', 'end') + tx(348, 124, 'para onde ela caminha', 'fv-s', 'end');
    return figura(216, `Caminho do Nodo Sul em ${S[sul]} ao Nodo Norte em ${S[norte]}`, s, 'O Nodo Sul é o ponto de partida, com os dons que você já tem. O Nodo Norte é a direção.');
  }

  /* Para quê, a obra e o modo. */
  function encontro(S, sA, sM, sS) {
    let s = '';
    for (const [x, y] of [[180, 104], [134, 184], [226, 184]]) s += ci(x, y, 78, 'fv-roda');
    s += tx(180, 50, 'Para quê', 'fv-b') + signo(180, 78, sA) + tx(98, 196, 'A obra', 'fv-b') + signo(98, 224, sM) + tx(262, 196, 'O modo', 'fv-b') + signo(262, 224, sS);
    s += ci(180, 157, 25, 'fv-centro') + tx(180, 157, 'alma', 'fv-c');
    s += tx(180, 14, `Ascendente em ${S[sA]}`, 'fv-s') + tx(12, 280, `Meio do Céu em ${S[sM]}`, 'fv-s', 'start') + tx(348, 280, `Sol em ${S[sS]}`, 'fv-s', 'end');
    return figura(294, 'Ascendente, Meio do Céu e Sol se encontram na vocação', s, 'Onde os três círculos se tocam está a sua vocação vista pela alma.');
  }

  root.LapisFiguras = { trabalho, destino, guardas, arvore, relacoes, arco, nodos, encontro };
})(typeof window !== 'undefined' ? window : globalThis);
