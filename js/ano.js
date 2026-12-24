/* Lápis — relatório Ano pessoal: profecção anual, trânsitos dos planetas lentos e eclipses dos próximos 12 meses,
   lidos como chamados da alma à consciência, nunca como previsão. */
(function (root) {
  const DAY = 864e5, YEAR = 365.2425 * DAY;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MESL = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const ANG = [[0, 'conjuncao'], [60, 'sextil'], [90, 'quadratura'], [120, 'trigono'], [180, 'oposicao'], [240, 'trigono'], [270, 'quadratura'], [300, 'sextil']];
  const TR = [['jupiter', 2], ['saturno', 3], ['urano', 5], ['netuno', 6], ['plutao', 6], ['quiron', 4]];
  const PW = { plutao: 5, netuno: 4.5, urano: 4.5, saturno: 4, quiron: 3, jupiter: 3 };
  const AW = { conjuncao: 1.3, oposicao: 1.2, quadratura: 1.2, trigono: 0.9, sextil: 0.6 };
  const CURTO = ['presença', 'valor interior', 'palavra', 'raízes', 'criação', 'serviço', 'encontro', 'entrega', 'busca de sentido', 'vocação', 'ideais', 'recolhimento'];

  function transitos(L, P, H, start, end) {
    const pts = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'].map(k => [k, P[k].lon]);
    if (H) pts.push(['asc', H.asc], ['mc', H.mc]);
    const out = [], from = new Date(start.getTime() - 150 * DAY);
    for (const [pl, step] of TR) {
      if (L.lonAt(pl, start) === null) continue;
      const tg = [];
      for (const [k, lon] of pts) for (const [a, key] of ANG) tg.push({ k, key, lon: L.norm(lon + a) });
      const h = L.hits(pl, tg.map(t => t.lon), from, end, step);
      tg.forEach((t, i) => {
        const gs = [];
        for (const d of h[i]) { const g = gs[gs.length - 1]; if (g && d - g[g.length - 1] < 1.5 * YEAR) g.push(d); else gs.push([d]); }
        for (const g of gs) {
          if (g[g.length - 1] < start.getTime() - 60 * DAY) continue;
          out.push({ pl, pt: t.k, key: t.key, datas: g, w: PW[pl] * AW[t.key] * (['sol', 'lua', 'asc', 'mc'].includes(t.k) ? 1.5 : 1), target: t.lon });
        }
      });
    }
    return out.sort((a, b) => a.datas[0] - b.datas[0]);
  }

  function eclipses(A, L, start, end) {
    const out = [];
    let e = A.SearchLunarEclipse(A.MakeTime(start));
    while (e.peak.date < end) { out.push({ tipo: 'lunar', kind: e.kind, date: e.peak.date }); e = A.NextLunarEclipse(e.peak); }
    let s = A.SearchGlobalSolarEclipse(A.MakeTime(start));
    while (s.peak.date < end) { out.push({ tipo: 'solar', kind: s.kind, date: s.peak.date }); s = A.NextGlobalSolarEclipse(s.peak); }
    for (const x of out) { const sun = L.lonAt('sol', x.date); x.lon = x.tipo === 'solar' ? sun : L.norm(sun + 180); }
    return out.sort((a, b) => a.date - b.date);
  }

  function render(b, u) {
    const { $, esc, L, C } = u;
    const A = root.Astronomy;
    const T = root.LapisTextosAno, T2 = root.LapisTextosAlma2, UI = root.LapisUI;
    const P = L.planets(b.date);
    const H = b.semhora ? null : L.houses(b.date, b.lat, b.lon);
    // o ano da leitura: doze meses do calendário. Depois que o Sol troca de signo, o mês já está no fim, e a leitura começa no seguinte.
    const now = new Date();
    const solEm = d => L.signOf(L.lonAt('sol', d)), mesDe = i => new Date(now.getFullYear(), now.getMonth() + i, 1); // dias no fuso de quem lê
    const pula = solEm(now) !== solEm(new Date(now.getFullYear(), now.getMonth(), 10)) && now.getDate() > 10 ? 1 : 0;
    const start = mesDe(pula), end = mesDe(pula + 12);
    const Pnow = L.planets(now);
    const gl = k => C.vs(C.GL[k]);
    const mesAno = d => `${MES[d.getMonth()]}/${d.getFullYear()}`;
    const dia = d => `${d.getUTCDate()} de ${MESL[d.getUTCMonth()].toLowerCase()}`;
    const sala = lon => H ? L.houseOf(lon, H.cusps) : null;
    const nome = b.nome ? esc(b.nome) : '';

    // profecção
    const idade = Math.floor((now - b.date) / YEAR);
    const casaAno = idade % 12 + 1;
    const base = H ? L.signOf(H.asc) : L.signOf(P.sol.lon);
    const signoAno = (base + idade % 12) % 12;
    const senhor = T2.regente[signoAno];
    const NM = C.NM;

    const R0 = root.LapisAlma.compute(b); const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2);
    const fam = k => ['trigono', 'sextil'].includes(k) ? 'harm' : k === 'conjuncao' ? 'conj' : 'tens';
    // no tom da leitura, a conjunção segue a natureza do planeta: Júpiter e só ele chega leve
    const tom = t => fam(t.key) === 'harm' || (fam(t.key) === 'conj' && t.pl === 'jupiter') ? 'f' : 't';
    const junta = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0];
    const unicos = a => [...new Set(a)];
    const mesNome = d => MESL[d.getMonth()].toLowerCase();
    const contrai = s => s.replace(/(^| )a (o|a) (?=seu|sua)/g, (m, e, q) => e + (q === 'o' ? 'ao ' : 'à '));
    const titulo = t => t.pl === t.pt && t.key === 'conjuncao' ? `Retorno de ${T.pl[t.pl]}` : contrai(`${T.pl[t.pl]} ${T.asp[t.key]} ${T.pt[t.pt]}`);
    const casaDe = pt => pt === 'asc' ? 1 : pt === 'mc' ? 10 : sala(P[pt].lon);
    const naJanela = t => t.datas.filter(d => d >= start && d < end);

    // os encontros do ano, só com datas dentro dos doze meses
    const tr = transitos(L, P, H, start, end).filter(t => naJanela(t).length);
    const top = tr.slice().sort((a, c) => c.w - a.w)[0];
    const ecl = eclipses(A, L, start, end);
    for (const e of ecl) e.perto = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'].map(k => [k, P[k].lon]).concat(H ? [['asc', H.asc], ['mc', H.mc]] : [])
      .map(([k, lon]) => ({ k, orb: Math.abs(L.diff(e.lon, lon)) })).filter(x => x.orb <= 4).sort((a, c) => a.orb - c.orb)[0];

    // Júpiter e Saturno pelas casas
    const ingressos = [], casasPl = {};
    if (H) for (const pl of ['jupiter', 'saturno']) {
      casasPl[pl] = L.houseOf(L.lonAt(pl, start), H.cusps);
      const h = L.hits(pl, H.cusps.slice(0, 12), start, end, 2);
      h.forEach((ds, i) => ds.forEach(d => { const ok = L.diff(L.lonAt(pl, new Date(d.getTime() + 2 * DAY)), H.cusps[i]) > 0; ingressos.push({ pl, casa: ok ? i + 1 : (i === 0 ? 12 : i), date: d, ret: !ok }); }));
    }
    ingressos.sort((a, c) => a.date - c.date);

    // a sala que concentra o ano, quando uma delas pesa bem mais que as outras
    const fio = (() => {
      if (!H || !tr.length) return null;
      const s = Array(13).fill(0); let tudo = 0;
      for (const t of tr) { s[casaDe(t.pt)] += t.w; tudo += t.w; }
      const n = s.indexOf(Math.max(...s));
      return s[n] / tudo >= 0.4 ? n : null;
    })();

    // o aniversário cai dentro destes meses: ali o ano muda de sala
    let niver = new Date(Date.UTC(now.getUTCFullYear(), b.local.m - 1, b.local.d));
    if (niver <= now) niver = new Date(Date.UTC(now.getUTCFullYear() + 1, b.local.m - 1, b.local.d));
    const proxima = casaAno % 12 + 1;

    // os mestres: um cartão por planeta, com tudo o que ele toca
    const mestres = Object.keys(T.pl).map(pl => {
      const ts = tr.filter(t => t.pl === pl).sort((a, c) => c.w - a.w); if (!ts.length) return null;
      return { pl, ts, w: ts[0].w + ts.slice(1).reduce((x, t) => x + t.w * 0.2, 0) };
    }).filter(Boolean).sort((a, c) => c.w - a.w).slice(0, 3);
    const mestre = v => {
      const pontos = v.ts.filter((t, i) => v.ts.findIndex(x => x.pt === t.pt) === i).slice(0, 3).sort((a, c) => naJanela(a)[0] - naJanela(c)[0]).map(t => `<b>${T.ser[t.pt]}</b> (${T.pt[t.pt]}), em ${junta(unicos(naJanela(t).map(mesNome)))}`);
      return `<article class="rito tr-${fam(v.ts[0].key)}">
  <div class="rito-h"><span class="rito-g">${gl(v.pl)}</span><div><h3>${T.pl[v.pl]}</h3><p class="tag">${titulo(v.ts[0])}</p></div></div>
  <p>${T.voz[v.pl][tom(v.ts[0])]}</p>
  <p class="small">Conversa com ${pontos.join('; ')}.</p>
 </article>`;
    };

    // mês a mês: a luz do signo em que o Sol caminha, a sala que ela ilumina e o chamado principal
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const vez = (lista, c) => lista[c.i++ % lista.length];
    const cont = { mesma: { i: 0 }, solar: { i: 0 }, lunar: { i: 0 } }, ditos = new Set(), salas = new Set(), perto = new Set();
    const meses = [];
    for (let i = 0; i < 12; i++) {
      const m0 = mesDe(pula + i), m1 = mesDe(pula + i + 1), sg = solEm(new Date(m0.getFullYear(), m0.getMonth(), 10)), cs = sala(sg * 30 + 15);
      const neste = d => d >= m0 && d < m1;
      const troca = A.SearchSunLongitude((sg + 1) % 12 * 30, A.MakeTime(new Date(m0.getFullYear(), m0.getMonth(), 10)), 25).date;
      const luaCheia = A.SearchMoonPhase(180, A.MakeTime(m0), 31).date;
      const frase = !cs ? '' : salas.has(cs) ? vez(T.mesmaSala, cont.mesma) : T.ilumina[cs]; salas.add(cs);
      const linhas = ecl.filter(e => neste(e.date)).map(e => {
        const toca = e.perto && !perto.has(e.perto.k); if (toca) perto.add(e.perto.k);
        return { e, d: e.date, g: e.tipo === 'solar' ? '●' : '◐', txt: vez(T[e.tipo], cont[e.tipo]) + (toca ? ' ' + T.eclToca.replace('{pt}', T.pt[e.perto.k].replace(/^o /, 'do ').replace(/^a /, 'da ')) : ''), tag: `Eclipse ${e.tipo} em ${L.SIGNS[L.signOf(e.lon)]}` };
      });
      // um chamado por mês, dito uma vez só; a volta do planeta fica anotada no cartão do mestre
      const chamados = tr.filter(t => !ditos.has(t.pl + t.pt) && t.datas.some(neste)).sort((a, c) => c.w - a.w).slice(0, 1);
      for (const t of chamados) {
        ditos.add(t.pl + t.pt);
        linhas.push({ d: t.datas.find(neste), g: gl(t.pl), txt: t.pl === t.pt && t.key === 'conjuncao' ? T.retorno[t.pl] : T.toque[t.pl][t.pt], tag: titulo(t) });
      }
      linhas.sort((a, c) => a.d - c.d);
      const temEclipse = linhas.some(x => x.e);
      meses.push(`<details class="mes"${i === 0 ? ' open' : ''}><summary><span class="mes-cab"><h3>${MESL[m0.getMonth()]} <span>${m0.getFullYear()}</span></h3><span class="mes-tom">${cs ? `Sala ${cs}, a ${T.sala[cs]}` : `Luz de ${L.SIGNS[sg]}`}${temEclipse ? ' · com eclipse' : ''}</span></span><span class="acc-i" aria-hidden="true"></span></summary><div class="mes-b"><p class="mes-lua">Sol em ${L.SIGNS[sg]} até o dia ${new Date(troca.getTime() - DAY).getDate()}${luaCheia < m1 ? ` · lua cheia no dia ${luaCheia.getDate()}` : ''}</p><p class="mes-luz">${T.luz[sg]}${frase ? ' ' + frase : ''}</p>${linhas.length ? `<ul>${linhas.map(x => `<li><span class="mes-g">${x.g}</span><span>${x.txt}<span class="mes-x">${x.tag}, dia ${x.d.getDate()}</span></span></li>`).join('')}</ul>` : ''}</div></details>`);
    }

    // as duas chaves: a da alma (Ascendente e regente esotérico) e a pessoal (Sol e regente comum)
    const sS = L.signOf(P.sol.lon), sA = H ? L.signOf(H.asc) : null, comum = T2.regente[sS], eso = H ? root.LapisTextosAlma.esoterico[sA].regente : null;
    const peso = ks => tr.filter(t => ks.includes(t.pt)).reduce((x, t) => x + t.w, 0);
    const wA = peso(['asc', eso]), wP = peso(['sol', comum]);
    const chama = !wA && !wP ? 'nenhuma' : wA > 1.5 * wP ? 'alma' : wP > 1.5 * wA ? 'pessoal' : 'ambas';

    // Júpiter e Saturno: a sala de agora e, se mudar para ficar, a próxima
    const caminho = (pl, textos) => {
      const fim = L.houseOf(L.lonAt(pl, end), H.cusps), entra = ingressos.filter(x => x.pl === pl && x.casa === fim && !x.ret).pop();
      return `<p>${textos[casasPl[pl]]} É o que ${T.pl[pl]} ensina na sala ${casasPl[pl]}, a ${T.sala[casasPl[pl]]}.</p>${fim !== casasPl[pl] && entra ? `<p>A partir de ${mesNome(entra.date)}, na sala ${fim}, a ${T.sala[fim]}: ${textos[fim].replace(/^<b>./, x => x.toLowerCase())}</p>` : ''}`;
    };

    // a resposta da pessoa: "Como você chega a este ano?"
    const mo = T.momento[b.momento] || null;
    const lonS = P[senhor].lon, casaS = sala(lonS);
    const artigo = k => ({ sol: 'o Sol', lua: 'a Lua', terra: 'a Terra', vulcano: 'Vulcano' })[k] || NM[k];
    const wheel = UI.wheelBlock(Pnow, H, { label: 'O céu de hoje sobre as suas casas' });
    UI.setCtx({ planets: Pnow, houses: H, rs: true, file: `Ano pessoal ${start.getUTCFullYear()}${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Ano pessoal', nome: b.nome, title: `Um ano de ${CURTO[casaAno - 1]}`, sub: `Senhor do ano: ${NM[senhor]} · sala ${casaAno}`, seed: T.semente, planets: Pnow, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Ano pessoal${nome ? ' · ' + nome : ''} · ${mesAno(start)} a ${mesAno(mesDe(pula + 11))}</p>
   <h1>Um ano de ${CURTO[casaAno - 1]}</h1>
   <p class="lead">Aos ${idade} anos, você está na <strong>sala ${casaAno}</strong>, a ${T.sala[casaAno]}. Quem guia o ano é <strong>${artigo(senhor)}</strong>.</p>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. A mandala mostra os planetas de hoje sobre as casas do seu mapa.</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>Onde a alma trabalha</h3><p>Sala ${casaAno}, a ${T.sala[casaAno]}, até ${dia(niver)}.</p></div>
 <div><h3>Onde ela se abre</h3><p>${H ? `Sala ${casasPl.jupiter}, a ${T.sala[casasPl.jupiter]}, com Júpiter.` : `Na luz de ${L.SIGNS[L.signOf(Pnow.jupiter.lon)]}, com Júpiter.`}</p></div>
 <div><h3>Onde ela amadurece</h3><p>${H ? `Sala ${casasPl.saturno}, a ${T.sala[casasPl.saturno]}, com Saturno.` : `Na luz de ${L.SIGNS[L.signOf(Pnow.saturno.lon)]}, com Saturno.`}</p></div>
</div></div>
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra casas, Ascendente e Meio do Céu, e a profecção parte do signo do Sol.</p>' : ''}

<section class="band" id="tema"><div class="in">
 <h2>O chamado do ano</h2>
 ${mo ? `<p>${nome ? `${nome}, ${mo.abre}` : cap(mo.abre)}</p>\n ` : ''}<p>${!mo && nome ? `${nome}, este` : 'Este'}${T.prof[casaAno].slice(4)}</p>
 ${mo ? `<p>${mo.sala[T.jeitoSala[casaAno]]}</p>` : ''}
 <p>Em ${dia(niver)}, no seu aniversário, a alma passa a trabalhar <b>${T.vira[proxima]}</b>.</p>
 <h3>As duas chaves</h3>
 ${H ? `<p>A <b>chave da alma</b> é o seu Ascendente em ${L.SIGNS[sA]}, sob a guarda de ${artigo(eso)}. ${T.alma[sA]}</p>` : ''}
 <p>A <b>chave pessoal</b> é o seu Sol em ${L.SIGNS[sS]}. ${T.pessoal[sS]}</p>
 ${H ? `<p>${T.chama[chama]}</p>` : ''}
 <h3>Quem guia</h3>
 <p><b>${cap(artigo(senhor))}</b> é o senhor do seu ano. ${T.senhor[senhor]}</p>
 ${H ? `<h3>Onde a alma se abre</h3>
 ${caminho('jupiter', T.jup)}
 <h3>Onde ela amadurece</h3>
 ${caminho('saturno', T.sat)}` : ''}
 ${fio ? `<h3>A via do ano</h3>
 <p>No seu caso, quase todos os chamados passam pela <b>sala ${fio}, a ${T.sala[fio]}</b>. ${T.fio[fio]}</p>` : ''}
 <h3>A sua nota de base</h3>
 <p>Enquanto o céu se move, algo em você permanece. O planeta que domina a sua carta é <b>${artigo(DOM.d1)}</b>: ${T.nota[DOM.d1]}.${DOM.alto && DOM.alto.k !== DOM.d1 ? ` No alto do céu está <b>${artigo(DOM.alto.k)}</b>: ${T.nota[DOM.alto.k]}.` : ''} Volte a essa nota quando precisar se lembrar de si.</p>
</div></section>

<section class="band" id="transitos" style="background:var(--card)"><div class="in">
 <h2>Os mestres do ano</h2>
 ${mestres.length ? `<p>Um trânsito não anuncia acontecimentos. É uma energia que toca você e pergunta com que consciência você quer responder.</p>${mo ? `\n <p>Quem fala mais alto é <b>${T.pl[mestres[0].pl]}</b>. ${mo.visita[tom(mestres[0].ts[0])]}</p>` : ''}
 <div class="ritos">${mestres.map(mestre).join('')}</div>` : '<p>Neste ano nenhum planeta lento toca os pontos centrais do seu mapa. O mestre é o silêncio.</p>'}
</div></section>

<section class="band" id="meses"><div class="in">
 <h2>A luz de cada mês</h2>
 <p>A cada mês o Sol ilumina uma sala sua. <span class="noprint">Toque num mês para abrir. </span>Leia cada um a seu tempo. Se puder, guarde alguns minutos de silêncio na <b>lua cheia</b>, quando essa luz é mais plena.</p>${mo ? `\n <p>${mo.meses}</p>` : ''}
 <p class="noprint"><button type="button" class="linkb" id="meses-todos" aria-expanded="false">Abrir todos os meses</button></p>
 <div class="meses">${meses.join('')}</div>
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Para contemplar</h2>
 <p>Não é preciso responder. Basta deixar que as perguntas trabalhem em você.</p>
 <ol class="perguntas"><li>${T.pergSala[casaAno]}</li>${mo ? `<li>${mo.pergunta}</li>` : top ? `<li>${T.pergPl[top.pl]}</li>` : ''}</ol>
 <blockquote>${T2.lema[H ? sA : sS]}<cite>Lema da alma, a partir de Alice Bailey</cite></blockquote>
 <p>${T.semente}</p>
 <p class="small">Trânsitos de Júpiter a Plutão e de Quíron, com datas exatas. Eclipses e luas cheias pelo Astronomy Engine. A sala do ano vem da profecção, técnica de Vettius Valens (século II)${H ? '' : ', contada aqui a partir do signo do Sol'}. A leitura segue a astrologia da alma de Alice Bailey.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o seu Ano pessoal em PDF e volte a ele a cada mês.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  /* Abre ou fecha os doze meses de uma vez. */
  document.addEventListener('click', e => {
    const b = e.target.closest('#meses-todos'); if (!b) return;
    const abrir = b.getAttribute('aria-expanded') !== 'true';
    for (const d of document.querySelectorAll('#meses .mes')) d.open = abrir;
    b.setAttribute('aria-expanded', String(abrir)); b.textContent = abrir ? 'Fechar todos os meses' : 'Abrir todos os meses';
  });

  root.LapisAno = { render, transitos, eclipses };
})(window);
