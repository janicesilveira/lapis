/* Lápis — relatório Ano pessoal: profecção anual, trânsitos dos planetas lentos e eclipses dos próximos 12 meses. */
(function (root) {
  const DAY = 864e5, YEAR = 365.2425 * DAY;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MESL = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const ANG = [[0, 'conjuncao'], [60, 'sextil'], [90, 'quadratura'], [120, 'trigono'], [180, 'oposicao'], [240, 'trigono'], [270, 'quadratura'], [300, 'sextil']];
  const TR = [['jupiter', 2], ['saturno', 3], ['urano', 5], ['netuno', 6], ['plutao', 6], ['quiron', 4]];
  const PW = { plutao: 5, netuno: 4.5, urano: 4.5, saturno: 4, quiron: 3, jupiter: 3 };
  const AW = { conjuncao: 1.3, oposicao: 1.2, quadratura: 1.2, trigono: 0.9, sextil: 0.6 };
  const CURTO = ['recomeço', 'recursos', 'movimento', 'raízes', 'criação', 'ajustes', 'encontros', 'profundidade', 'horizonte', 'carreira', 'amizades', 'recolhimento'];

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
    const now = new Date(), start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)), end = new Date(Date.UTC(now.getUTCFullYear() + 1, now.getUTCMonth(), 1));
    const Pnow = L.planets(now);
    const gl = k => C.vs(C.GL[k]);
    const mesAno = d => `${MES[d.getUTCMonth()]}/${d.getUTCFullYear()}`;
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
    const mesNome = d => MESL[d.getUTCMonth()].toLowerCase();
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

    // as visitas: um cartão por planeta, com tudo o que ele toca
    const visitas = Object.keys(T.pl).map(pl => {
      const ts = tr.filter(t => t.pl === pl).sort((a, c) => c.w - a.w); if (!ts.length) return null;
      return { pl, ts, w: ts[0].w + ts.slice(1).reduce((x, t) => x + t.w * 0.2, 0) };
    }).filter(Boolean).sort((a, c) => c.w - a.w).slice(0, 4);
    const visita = v => {
      const pontos = v.ts.slice(0, 3).sort((a, c) => naJanela(a)[0] - naJanela(c)[0]).map(t => `<b>${T.pt[t.pt]}</b>, em ${junta(unicos(naJanela(t).map(mesNome)))}`);
      const extra = v.pl === senhor ? 'É também quem conduz o seu ano, então dê a ele mais atenção.' : '';
      return `<article class="rito tr-${fam(v.ts[0].key)}">
  <div class="rito-h"><span class="rito-g">${gl(v.pl)}</span><div><h3>${T.pl[v.pl]}</h3><p class="tag">${titulo(v.ts[0])}</p></div></div>
  <p>${T.voz[v.pl][tom(v.ts[0])]}</p>
  <p class="small">Toca ${pontos.join('; ')}.${extra ? ' ' + extra : ''}</p>
 </article>`;
    };

    // mês a mês: até três marcos por mês, e nenhuma frase repetida
    const MAXMES = 3, usados = new Set(), voltas = { i: 0 }, vazios = { i: 0 };
    const uma = (lista, chave) => { for (const [i, x] of lista.entries()) if (!usados.has(chave + i)) { usados.add(chave + i); return x; } return lista[lista.length - 1]; };
    const vez = (lista, c) => lista[c.i++ % lista.length];
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const ditos = new Set(), entradas = new Set(H ? [`jupiter${casasPl.jupiter}`, `saturno${casasPl.saturno}`] : []);
    const andaI = { volta: { i: 0 }, retoma: { i: 0 } };
    const textoIngresso = x => {
      const c = T.sala[x.casa], P1 = T.pl[x.pl], id = x.pl + x.casa;
      const novo = !entradas.has(id); entradas.add(id);
      if (x.ret || !novo) return vez(T.anda[x.ret ? 'volta' : 'retoma'], andaI[x.ret ? 'volta' : 'retoma']).replace('{P}', P1).replace('{n}', x.casa).replace('{c}', c);
      return (x.pl === 'jupiter' ? T.jup : T.sat)[x.casa];
    };
    const meses = [];
    for (let i = 0; i < 12; i++) {
      const m0 = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1)), m1 = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i + 1, 1));
      const neste = d => d >= m0 && d < m1, cand = [], deNovo = {};
      for (const t of tr) {
        const n = t.datas.findIndex(neste); if (n < 0) continue;
        const d = t.datas[n], ant = t.datas[n - 1];
        if (ant && ditos.has(t)) { (deNovo[t.pl] = deNovo[t.pl] || { tipo: 'volta', d, w: 0, ts: [], ms: [] }); const g = deNovo[t.pl]; g.ts.push(t); g.ms.push(ant); g.d = Math.min(g.d, d); g.w = Math.max(g.w, t.w * 0.7); } else cand.push({ tipo: 'novo', d, w: t.w, t, ant });
      }
      for (const g of Object.values(deNovo)) cand.push(g);
      for (const e of ecl) if (neste(e.date)) cand.push({ tipo: 'eclipse', d: e.date, w: 9 + (e.perto ? 1 : 0), e });
      for (const x of ingressos) if (neste(x.date)) cand.push({ tipo: 'sala', d: x.date, w: x.ret ? 2 : 4, x });
      const it = cand.sort((a, c) => c.w - a.w).slice(0, MAXMES), forte = it[0];
      it.sort((a, c) => a.d - c.d);
      const linhas = it.map(c => {
        if (c.tipo === 'novo') {
          const t = c.t; ditos.add(t);
          const txt = t.pl === t.pt && t.key === 'conjuncao' ? T.retorno[t.pl] : T.toque[t.pl][t.pt][tom(t)];
          return { d: c.d, g: gl(t.pl), txt, tag: titulo(t) + (c.ant ? `, desde ${mesNome(c.ant)}` : '') };
        }
        if (c.tipo === 'volta') {
          const x = junta(c.ts.map(t => t.pl === t.pt ? 'o seu lugar de nascimento' : T.pt[t.pt])), ms = junta(unicos(c.ms.sort((a, z) => a - z).map(mesNome)));
          return { d: new Date(c.d), g: gl(c.ts[0].pl), txt: vez(T.volta, voltas).replace('{p}', T.pl[c.ts[0].pl]).replace('{x}', x).replace('{m}', ms), tag: `${T.pl[c.ts[0].pl]}, nova passagem` };
        }
        if (c.tipo === 'eclipse') {
          const e = c.e, cs = sala(e.lon), sol = e.tipo === 'solar';
          const sem = sol ? T.solarSem : T.lunarSem, base = cs ? uma([(sol ? T.solar : T.lunar)[cs], ...sem], cs + e.tipo) : uma(sem, e.tipo);
          return { d: e.date, g: sol ? '●' : '◐', txt: base + (e.perto ? ' ' + (usados.has('perto' + e.perto.k) ? T.eclTocaMais : (usados.add('perto' + e.perto.k), T.eclToca)).replace('{pt}', T.pt[e.perto.k].replace(/^o /, 'do ').replace(/^a /, 'da ')) : ''), tag: `Eclipse ${e.tipo} em ${L.SIGNS[L.signOf(e.lon)]}${cs ? `, sala ${cs}` : ''}` };
        }
        const x = c.x; return { d: x.date, g: gl(x.pl), txt: textoIngresso(x), tag: `${T.pl[x.pl]} ${x.ret ? 'recua para a' : 'entra na'} sala ${x.casa}` };
      });
      const assunto = !forte ? '' : forte.tipo === 'novo' ? T.assunto[forte.t.pt] : forte.tipo === 'volta' ? T.assunto[forte.ts[0].pt] : forte.tipo === 'eclipse' ? (sala(forte.e.lon) ? T.sala[sala(forte.e.lon)] : 'virada') : T.sala[forte.x.casa];
      meses.push(`<div class="mes${i === 0 ? ' agora' : ''}"><h3>${MESL[m0.getUTCMonth()]} <span>${m0.getUTCFullYear()}</span></h3>${assunto ? `<p class="mes-tom">${cap(assunto)}</p>` : ''}${linhas.length ? `<ul>${linhas.map(x => `<li><span class="mes-d">${x.d.getUTCDate()}</span><span class="mes-g">${x.g}</span><span>${x.txt}<span class="mes-x">${x.tag}</span></span></li>`).join('')}</ul>` : `<p class="mes-vazio">${vez(T.vazio, vazios)}</p>`}</div>`);
    }

    // as três datas para guardar
    const guardar = [];
    if (top) guardar.push([naJanela(top)[0], titulo(top)]);
    const eF = ecl.slice().sort((a, c) => (a.perto ? a.perto.orb : 9) - (c.perto ? c.perto.orb : 9) || (a.tipo === 'solar' ? -1 : 1))[0];
    if (eF) guardar.push([eF.date, `eclipse ${eF.tipo} em ${L.SIGNS[L.signOf(eF.lon)]}${eF.perto ? `, perto ${T.pt[eF.perto.k].replace(/^o /, 'do ').replace(/^a /, 'da ')}` : ''}`]);
    guardar.push([niver, `o seu aniversário, quando começa ${T.vira[proxima]}`]);
    guardar.sort((a, c) => a[0] - c[0]);

    // a resposta da pessoa: "Como você chega a este ano?"
    const mo = T.momento[b.momento] || null;
    const lonS = P[senhor].lon, casaS = sala(lonS);
    const domT = tr.filter(t => t.pt === DOM.d1).sort((a, c) => c.w - a.w)[0];
    const artigo = k => ({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k];
    const wheel = UI.wheelBlock(Pnow, H, { label: 'O céu de hoje sobre as suas casas' });
    UI.setCtx({ planets: Pnow, houses: H, rs: true, file: `Ano pessoal ${start.getUTCFullYear()}${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Ano pessoal', nome: b.nome, title: `Um ano de ${CURTO[casaAno - 1]}`, sub: `Senhor do ano: ${NM[senhor]} · sala ${casaAno}`, seed: T.semente, planets: Pnow, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Ano pessoal${nome ? ' · ' + nome : ''} · ${MES[start.getUTCMonth()]}/${start.getUTCFullYear()} a ${MES[(end.getUTCMonth() + 11) % 12]}/${end.getUTCMonth() === 0 ? end.getUTCFullYear() - 1 : end.getUTCFullYear()}</p>
   <h1>Um ano de ${CURTO[casaAno - 1]}</h1>
   <p class="lead">Aos ${idade} anos, você está na <strong>sala ${casaAno}</strong>, de ${T.sala[casaAno]}. Quem conduz o ano é <strong>${artigo(senhor)}</strong>.</p>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. A mandala mostra os planetas de hoje sobre as casas do seu mapa.</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>O tema</h3><p>${cap(CURTO[casaAno - 1])}, até ${dia(niver)}.</p></div>
 <div><h3>Onde a vida abre</h3><p>${H ? `${cap(T.sala[casasPl.jupiter])}, com Júpiter na sala ${casasPl.jupiter}.` : `Júpiter está em ${L.SIGNS[L.signOf(Pnow.jupiter.lon)]}.`}</p></div>
 <div><h3>Onde a vida pede</h3><p>${H ? `${cap(T.sala[casasPl.saturno])}, com Saturno na sala ${casasPl.saturno}.` : `Saturno está em ${L.SIGNS[L.signOf(Pnow.saturno.lon)]}.`}</p></div>
</div></div>
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra casas, Ascendente e Meio do Céu, e a profecção parte do signo do Sol.</p>' : ''}

<section class="band" id="tema"><div class="in">
 <h2>O seu ano</h2>
 ${mo ? `<p>${nome ? `${nome}, ${mo.abre}` : cap(mo.abre)}</p>
 <p>${T.prof[casaAno]} ${mo.sala[T.jeitoSala[casaAno]]}</p>` : `<p>${nome ? `${nome}, vou` : 'Vou'} direto ao que importa. ${T.prof[casaAno]}</p>`}
 <p>Isso vale até o seu aniversário. Em ${dia(niver)}, começa <b>${T.vira[proxima]}</b>.</p>
 <h3>Quem conduz</h3>
 <p><b>${cap(artigo(senhor))}</b> é o senhor do seu ano. No seu mapa, está em ${L.SIGNS[L.signOf(lonS)]}${casaS ? `, na sala ${casaS}, de ${T.sala[casaS]}` : ''}. ${T.senhor[senhor]}</p>
 ${H ? `<h3>Onde a vida abre</h3>
 <p>${T.jup[casasPl.jupiter]}</p>
 <h3>Onde a vida pede</h3>
 <p>${T.sat[casasPl.saturno]}</p>` : ''}
 ${fio ? `<h3>O fio que liga tudo</h3>
 <p>No seu caso, quase tudo passa pela <b>sala ${fio}, de ${T.sala[fio]}</b>. ${T.fio[fio]}</p>` : ''}
 <h3>O que não muda</h3>
 <p>O planeta que domina a sua carta é <b>${artigo(DOM.d1)}</b>, porque ${DOM.porque}. ${domT ? `${domT.pl === DOM.d1 ? `Este ano ${T.pl[domT.pl]} volta a falar com o seu lugar de nascimento` : `Este ano, ${T.pl[domT.pl]} vem visitar esse ponto`}, em ${mesNome(naJanela(domT)[0])}, e você vai sentir isso no seu centro.` : 'Este ano nenhum planeta lento mexe com esse ponto. Por dentro, você tem onde se apoiar.'}${DOM.alto && DOM.alto.k !== DOM.d1 ? ` ${root.LapisDom.TX[DOM.alto.k].alto}` : ''}</p>
</div></section>

<section class="band" id="transitos" style="background:var(--card)"><div class="in">
 <h2>As visitas do ano</h2>
 ${visitas.length ? `<p>Alguns planetas andam tão devagar que ficam meses com você. Pense neles como visitas: cada um tem o seu jeito de chegar.</p>${mo ? `\n <p>A mais forte é <b>${T.pl[visitas[0].pl]}</b>. ${mo.visita[tom(visitas[0].ts[0])]}</p>` : ''}
 <div class="ritos">${visitas.map(visita).join('')}</div>` : '<p>Nenhum planeta lento bate à sua porta este ano. É tempo de cuidar do que já existe.</p>'}
</div></section>

<section class="band" id="meses"><div class="in">
 <h2>Mês a mês</h2>
 <p>Aqui está só o que pesa mais em cada mês. As datas são o ponto alto: você pode sentir algumas semanas antes ou depois. Os <b>eclipses</b> são as viradas, e o efeito deles dura cerca de seis meses.</p>${mo ? `\n <p>${mo.meses}</p>` : ''}
 <div class="meses">${meses.join('')}</div>
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Para levar com você</h2>
 <p>Se for guardar só três datas, guarde estas:</p>
 <ul class="pontos">${guardar.map(([d, x]) => `<li><b>${cap(dia(d))} de ${d.getUTCFullYear()}:</b> ${x}.</li>`).join('')}</ul>
 <h3 style="margin-top:28px">Para refletir</h3>
 <ol class="perguntas"><li>${T.pergSala[casaAno]}</li>${mo ? `<li>${mo.pergunta}</li>` : top ? `<li>${T.pergPl[top.pl]}</li>` : ''}</ol>
 <blockquote>${T.semente}<cite>Lápis · Ano pessoal</cite></blockquote>
 <p class="small">Trânsitos de Júpiter a Plutão e de Quíron, com datas exatas. Eclipses pelo Astronomy Engine. O tema do ano vem da profecção, técnica de Vettius Valens (século II)${H ? '' : ', contada aqui a partir do signo do Sol'}.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o seu Ano pessoal em PDF e volte a ele a cada mês.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisAno = { render, transitos, eclipses };
})(window);
