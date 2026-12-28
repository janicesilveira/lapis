/* Lápis — leitura Influências da semana: o céu de domingo a sábado sobre as casas e os pontos do mapa natal.
   Como em todo o site, fala de energias e de consciência, nunca do que vai acontecer. */
(function (root) {
  const DAY = 864e5;
  const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const ANG = [[0, 'conjuncao'], [60, 'sextil'], [90, 'quadratura'], [120, 'trigono'], [180, 'oposicao'], [240, 'trigono'], [270, 'quadratura'], [300, 'sextil']];
  const RAPIDOS = ['sol', 'mercurio', 'venus', 'marte'], LENTOS = ['jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'quiron'];
  const PW = { sol: 2.2, marte: 2.2, venus: 1.7, mercurio: 1.5, plutao: 4, netuno: 3.6, urano: 3.6, saturno: 3.4, quiron: 2.4, jupiter: 2.6 };
  const AW = { conjuncao: 1.3, oposicao: 1.2, quadratura: 1.2, trigono: 0.9, sextil: 0.6 };
  const PESSOAIS = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'], GERACAO = ['urano', 'netuno', 'plutao'];
  const ORBE_LENTO = 1; // graus: até aqui um planeta lento está "no ar" mesmo sem ficar exato na semana
  const PASSAGEM = { sol: 2, marte: 1.8, venus: 1.5, mercurio: 1.2, jupiter: 0.8, saturno: 0.8 };

  /* Semana de domingo a sábado no fuso de quem lê. n: 0 para esta, 1 para a próxima. */
  function semana(hoje, n) {
    const d = i => new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - hoje.getDay() + 7 * n + i);
    return { start: d(0), end: d(7), dias: [0, 1, 2, 3, 4, 5, 6].map(d) };
  }

  /* O que toca o mapa natal na semana: rápidos quando ficam exatos, lentos quando exatos ou muito próximos. */
  function toques(L, P, H, start, end) {
    const pts = (H ? PESSOAIS : PESSOAIS.filter(k => k !== 'lua')).map(k => [k, P[k].lon]); // sem a hora, a Lua natal é incerta
    if (H) pts.push(['asc', H.asc], ['mc', H.mc]);
    const meio = new Date((+start + +end) / 2), out = [];
    for (const pl of [...RAPIDOS, ...LENTOS]) {
      const agora = L.lonAt(pl, meio); if (agora === null) continue;
      const lento = LENTOS.includes(pl), tg = [];
      for (const [k, lon] of lento ? pts : pts.concat(GERACAO.map(g => [g, P[g].lon]))) for (const [a, key] of ANG) tg.push({ k, key, lon: L.norm(lon + a) });
      L.hits(pl, tg.map(t => t.lon), start, end, 1).forEach((ds, i) => {
        const t = tg[i], datas = ds.filter(d => d >= start && d < end), orb = Math.abs(L.diff(agora, t.lon));
        if (!datas.length && !(lento && orb <= ORBE_LENTO)) return;
        const pt = ['sol', 'lua', 'asc', 'mc'].includes(t.k) ? 1.5 : GERACAO.includes(t.k) ? 0.7 : 1;
        out.push({ pl, pt: t.k, key: t.key, datas, lento, w: PW[pl] * AW[t.key] * pt });
      });
    }
    return out.sort((a, b) => b.w - a.w);
  }

  /* O céu de todos: fases da Lua, trocas de signo, planetas que param e aspectos exatos entre os planetas. */
  function ceu(A, L, start, end) {
    const out = [], ks = Object.keys(PASSAGEM).concat(GERACAO);
    for (let q = A.SearchMoonQuarter(A.MakeTime(start)); q.time.date < end; q = A.NextMoonQuarter(q)) out.push({ tipo: 'fase', fase: q.quarter, d: q.time.date, lon: L.lonAt('lua', q.time.date) });
    for (const k of ks) {
      L.hits(k, Array.from({ length: 12 }, (_, i) => i * 30), start, end, 1).forEach((ds, i) => ds.forEach(d => {
        if (d < start || d >= end) return;
        const frente = L.diff(L.lonAt(k, new Date(+d + DAY / 4)), i * 30) > 0;
        out.push({ tipo: 'signo', k, d, signo: frente ? i : (i + 11) % 12 });
      }));
      if (k === 'sol') continue;
      const vel = t => L.diff(L.lonAt(k, new Date(t + 36e5)), L.lonAt(k, new Date(t - 36e5)));
      let a = +start, b = +end; const va = vel(a);
      if (Math.sign(va) !== Math.sign(vel(b))) {
        for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (Math.sign(vel(m)) === Math.sign(va)) a = m; else b = m; }
        out.push({ tipo: 'para', k, d: new Date(a), retro: va > 0 });
      }
    }
    const asp = [];
    ks.forEach((x, i) => ks.slice(i + 1).forEach(y => {
      const sep = t => L.diff(L.lonAt(x, new Date(t)), L.lonAt(y, new Date(t)));
      for (let t = +start; t < +end; t += DAY) {
        const s0 = sep(t), s1 = sep(t + DAY);
        for (const [ang, key] of ANG) {
          const d0 = L.diff(s0, ang), d1 = L.diff(s1, ang);
          if (Math.sign(d0) === Math.sign(d1) || Math.abs(d0) > 20 || Math.abs(d1) > 20) continue;
          let a = t, b = t + DAY;
          for (let n = 0; n < 16; n++) { const m = (a + b) / 2; if (Math.sign(L.diff(sep(m), ang)) === Math.sign(d0)) a = m; else b = m; }
          const d = new Date(a); if (d < end) asp.push({ tipo: 'aspecto', x, y, key, d, w: (PW[x] + PW[y]) * AW[key] });
        }
      }
    }));
    return out.concat(asp.sort((a, b) => b.w - a.w).slice(0, 3)).sort((a, b) => a.d - b.d);
  }

  function render(b, u, n = 0) {
    const { $, esc, L, C } = u;
    const A = root.Astronomy, T = root.LapisTextosSemana, TA = root.LapisTextosAno, UI = root.LapisUI, NM = C.NM;
    const P = L.planets(b.date), H = b.semhora ? null : L.houses(b.date, b.lat, b.lon);
    const { start, end, dias } = semana(new Date(), n);
    const meio = new Date((+start + +end) / 2), Pm = L.planets(meio);
    const gl = k => C.vs(C.GL[k]), casa = lon => L.houseOf(lon, H.cusps), signo = lon => L.SIGNS[L.signOf(lon)];
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const junta = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0];
    const art = k => ({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k];
    const dia = d => `${DIAS[d.getDay()]}, dia ${d.getDate()}`;
    const noDia = d => `${[0, 6].includes(d.getDay()) ? 'no' : 'na'} ${dia(d)}`;
    const nomeCasa = c => `casa ${c}, a ${TA.sala[c]}`;
    const pt = k => TA.pt[k] || T.pt[k], aspecto = t => t.pl === t.pt && t.key === 'conjuncao' ? `${NM[t.pl]} volta ao lugar onde estava quando você nasceu` : `${NM[t.pl]} ${TA.asp[t.key]} ${pt(t.pt)}`.replace(/ a o /, ' ao ').replace(/ a a /, ' à ');
    const fam = k => ['trigono', 'sextil'].includes(k) ? 'harm' : k === 'conjuncao' ? 'conj' : 'tens';
    const ultimo = dias[6], nome = b.nome ? esc(b.nome) : '';
    const periodo = start.getMonth() === ultimo.getMonth() ? `${start.getDate()} a ${ultimo.getDate()} de ${MES[ultimo.getMonth()]}` : `${start.getDate()} de ${MES[start.getMonth()]} a ${ultimo.getDate()} de ${MES[ultimo.getMonth()]}`;

    const ts = toques(L, P, H, start, end), sky = ceu(A, L, start, end);
    const ecl = root.LapisAno.eclipses(A, L, start, end);
    const fases = sky.filter(e => e.tipo === 'fase');
    // sem fase exata na semana, vale a que está em curso
    const fase = T.fase[fases.length ? fases[0].fase : Math.floor(L.norm(Pm.lua.lon - Pm.sol.lon) / 90)];

    // a casa mais viva: planetas que passam por ela, a fase da Lua e os pontos natais tocados
    const foco = !H ? null : (() => {
      const s = Array(13).fill(0);
      for (const k in PASSAGEM) s[casa(Pm[k].lon)] += PASSAGEM[k];
      for (const f of fases) s[casa(f.lon)] += 2.5;
      for (const t of ts) s[t.pt === 'asc' ? 1 : t.pt === 'mc' ? 10 : casa(P[t.pt].lon)] += t.w * (t.lento ? 0.2 : 0.5); // os lentos ficam meses no mesmo ponto: pesam menos no tom da semana
      return s.indexOf(Math.max(...s));
    })();
    const F = foco && T.foco[foco];
    // por que esta casa: quem passa por ela, a fase da Lua que cai ali e o que é tocado nela
    const porque = !F ? '' : (() => {
      const passam = Object.keys(PASSAGEM).filter(k => casa(Pm[k].lon) === foco).map(art), partes = [];
      const luas = fases.filter(f => casa(f.lon) === foco).map(f => T.fase[f.fase].nome.replace(/^L/, 'a L').replace(/^Q/, 'o q'));
      const alvo = [...new Set(ts.map(t => t.pt))].filter(k => k === 'asc' ? foco === 1 : k === 'mc' ? foco === 10 : casa(P[k].lon) === foco);
      if (passam.length) partes.push(`${junta(passam)} ${passam.length > 1 ? 'passam' : 'passa'} por ela`);
      if (luas.length) partes.push(`${junta(luas)} acontece nela`);
      if (alvo.length) partes.push(`o céu toca ${junta(alvo.map(pt))}, que ${alvo.length > 1 ? 'moram' : 'mora'} ali`);
      return partes.length ? `Por que a casa ${foco}: ${partes.length > 1 ? `${partes.slice(0, -1).join(', ')}, e ${partes[partes.length - 1]}` : partes[0]}.` : '';
    })();

    const linhaCeu = e => {
      if (e.tipo === 'fase') { const f = T.fase[e.fase]; return [e.fase % 2 ? '◐' : e.fase ? '○' : '●', `${f.nome} em ${signo(e.lon)}`, `${H ? `Acontece na sua ${nomeCasa(casa(e.lon))}. ` : ''}${f.txt}${ecl.some(x => Math.abs(x.date - e.d) < DAY) ? ' ' + T.eclipse : ''}`]; }
      if (e.tipo === 'signo') return [gl(e.k), `${NM[e.k]} entra em ${L.SIGNS[e.signo]}`, `${cap(T.ess[e.k])} aprende a linguagem ${T.lingua[e.signo]}.`];
      if (e.tipo === 'para') return [gl(e.k), `${NM[e.k]} ${e.retro ? 'fica retrógrado' : 'volta ao movimento direto'}`, `${cap(T.ess[e.k])} ${e.retro ? T.paraDentro : T.paraFora}.`];
      return [gl(e.x), `${NM[e.x]} ${TA.asp[e.key]} ${NM[e.y]}`, `${cap(T.ess[e.x])} e ${T.ess[e.y]} ${T.entre[e.key]}.`];
    };
    const lista = xs => `<ul class="sem-l">${xs.map(([g, t, tag, txt]) => `<li><span class="mes-g" aria-hidden="true">${g}</span><div><b>${t}</b>${tag ? `<span class="sem-d">${tag}</span>` : ''}<p>${txt}</p></div></li>`).join('')}</ul>`;
    const usos = (auto, luz) => `<div class="usos"><p><b class="rot">No automático.</b> ${cap(auto)}</p><p><b class="rot">Com consciência.</b> ${cap(luz)}</p></div>`;

    // onde cada planeta está; se trocar de casa na semana, a data da passagem
    const lugar = k => {
      const c0 = casa(L.lonAt(k, start)), c1 = casa(L.lonAt(k, new Date(end - 1)));
      if (c0 === c1) return { c: c0, muda: '' };
      const cusp = H.cusps[(L.diff(L.lonAt(k, end), L.lonAt(k, start)) > 0 ? c1 : c0) - 1];
      const d = L.hits(k, [cusp], start, end, 1)[0][0];
      return { c: c0, muda: d ? ` Passa para a ${nomeCasa(c1)}, ${noDia(d)}.` : '' };
    };
    const retro = k => Pm[k].retro ? ' ' + T.retro : '';
    const linhaPl = k => `<p><b>${cap(art(k))}</b>, em ${signo(L.lonAt(k, start))}, ${T.passa[k]}${retro(k)}${H ? lugar(k).muda : ''}</p>`;
    const grupos = [];
    if (H) for (const k of RAPIDOS) { const c = lugar(k).c, g = grupos.find(x => x.c === c); if (g) g.ks.push(k); else grupos.push({ c, ks: [k] }); }
    grupos.sort((x, y) => (y.c === foco) - (x.c === foco) || y.ks.length - x.ks.length);
    const cartaoCasa = g => `<article class="rito${g.c === foco ? ' foco' : ''}">
  <div class="rito-h"><span class="rito-g rito-n">${g.c}</span><div><h3>${cap(nomeCasa(g.c))}</h3><p class="tag">${junta(g.ks.map(k => NM[k]))}${g.c === foco ? ' · o campo mais vivo' : ''}</p></div></div>
  <p>${T.campo[g.c]}</p>${g.ks.map(linhaPl).join('')}
 </article>`;
    const fundo = LENTOS.filter(k => Pm[k]).map(k => [gl(k), `${NM[k]} em ${signo(Pm[k].lon)}`, H ? cap(nomeCasa(lugar(k).c)) : '', `${cap(T.passa[k])}${H ? lugar(k).muda : ''}`]);

    const paraDentro = LENTOS.filter(k => Pm[k] && Pm[k].retro).map(k => NM[k]);

    // um cartão por planeta que toca o mapa, com até dois encontros
    const cartoes = [...new Set(ts.map(t => t.pl))].slice(0, 5).map(pl => ({ pl, ts: ts.filter(t => t.pl === pl).filter((t, i, a) => a.findIndex(x => x.pt === t.pt) === i).slice(0, 2).sort((x, y) => (x.datas[0] || start) - (y.datas[0] || start)) }));
    const quando = t => t.datas.length ? cap(junta(t.datas.map(dia))) : 'No ar a semana toda';
    const cartaoToque = v => `<article class="rito tr-${fam(v.ts[0].key)}">
  <div class="rito-h"><span class="rito-g">${gl(v.pl)}</span><div><h3>${NM[v.pl]}</h3><p class="tag">${v.ts[0].lento ? 'Energia lenta, que trabalha fundo' : 'Energia destes dias'}</p></div></div>
  ${v.ts.map(t => `<p><b>${aspecto(t)}.</b> ${(t.lento ? TA : T).toque[v.pl][t.pt]}</p><p class="small">${quando(t)} · ${T.modo[t.key]}${H && !['asc', 'mc'].includes(t.pt) ? ` · na sua casa ${casa(P[t.pt].lon)}` : ''}</p>`).join('')}
  ${usos(...T.usos[v.pl])}
 </article>`;

    // o caminho da Lua: dias seguidos na mesma casa (ou signo) formam um trecho só
    const trechos = [];
    for (const d of dias) {
      const lon = L.lonAt('lua', new Date(+d + DAY / 2)), c = H ? casa(lon) : L.signOf(lon), s = signo(lon), u2 = trechos[trechos.length - 1];
      if (u2 && u2.c === c) { u2.ds.push(d); if (!u2.s.includes(s)) u2.s.push(s); } else trechos.push({ c, s: [s], ds: [d] });
    }
    const luaPts = H ? [['sol', P.sol.lon], ['lua', P.lua.lon], ['asc', H.asc], ['mc', H.mc]] : [['sol', P.sol.lon]];
    const luaToca = L.hits('lua', luaPts.map(x => x[1]), start, end, 0.5).flatMap((ds, i) => ds.filter(d => d >= start && d < end).map(d => ({ d, k: luaPts[i][0] })));
    const caminho = trechos.map(t => [gl('lua'), cap(junta(t.ds.map(d => DIAS[d.getDay()]))), `Lua em ${junta(t.s)}${H ? ` · ${nomeCasa(t.c)}` : ''}`,
      (H ? T.lua[t.c] : `A sensibilidade fala a linguagem ${T.lingua[t.c]}.`) + luaToca.filter(x => t.ds.some(d => x.d.getDate() === d.getDate())).map(x => ` ${cap(noDia(x.d).split(',')[0])}, ela passa sobre ${pt(x.k)}: ${T.luaToca[x.k]}.`).join('')]);

    const titulo = `Uma semana de ${F ? F.curto : fase.curto}`;
    const forte = cartoes[0] && cartoes[0].ts.slice().sort((x, y) => y.w - x.w)[0];
    const f0 = fases[0];
    UI.setCtx({ planets: Pm, houses: H, rs: true, file: `Influências da semana ${start.getDate()}-${start.getMonth() + 1}${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Influências da semana', nome: b.nome, title: titulo, sub: cap(periodo), seed: fase.semente, planets: Pm, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Influências da semana${nome ? ' · ' + nome : ''}</p>
   <h1>${titulo}</h1>
   <p class="lead">De ${periodo}. ${F ? `O campo mais vivo do seu mapa é a <strong>casa ${foco}</strong>, a ${TA.sala[foco]}.` : `O tom é o da <strong>${fase.nome}</strong>.`}</p>
   <div class="sem-nav noprint" role="group" aria-label="Escolher a semana"><button type="button" data-semana="0" aria-pressed="${n === 0}">Esta semana</button><button type="button" data-semana="1" aria-pressed="${n === 1}">Próxima semana</button></div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. A mandala mostra o céu da semana${H ? ' sobre as casas do seu mapa' : ''}.</p>
  </div>
  ${UI.wheelBlock(Pm, H, { label: 'O céu da semana sobre as suas casas' })}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>Onde a energia se reúne</h3><p>${F ? `${cap(nomeCasa(foco))}.` : `Na luz de ${signo(Pm.sol.lon)}, onde o Sol caminha.`}</p></div>
 <div><h3>O encontro mais forte</h3><p>${forte ? `${aspecto(forte)}.` : 'Nenhum planeta toca de perto o seu mapa. É uma semana de silêncio no céu.'}</p></div>
 <div><h3>O ritmo da Lua</h3><p>${f0 ? `${T.fase[f0.fase].nome} em ${signo(f0.lon)}, ${noDia(f0.d)}.` : `Semana entre duas fases, no ciclo da ${fase.nome}.`}</p></div>
</div></div>
${H ? '' : '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra em quais casas as energias atuam, nem os toques à sua Lua, ao Ascendente e ao Meio do Céu.</p>'}

<section class="band" id="tema"><div class="in">
 <h2>A energia da semana</h2>
 ${F ? `<p>${F.txt}</p>${porque ? `<p>${porque}</p>` : ''}\n ${usos(F.auto, F.luz)}` : `<p>${fase.txt}</p>`}
 ${sky.length ? `<h3>O céu de todos</h3>
 <p>Estas energias tocam todas as pessoas ao mesmo tempo. O modo de responder é de cada um.</p>
 ${lista(sky.map(e => { const [g, t, txt] = linhaCeu(e); return [g, t, cap(dia(e.d)), txt]; }))}` : ''}
</div></section>

<section class="band" id="campos" style="background:var(--card)"><div class="in">
 <h2>${H ? 'Os campos onde ela atua' : 'Os planetas da semana'}</h2>
 ${H ? `<div class="ritos">${grupos.map(cartaoCasa).join('')}</div>` : RAPIDOS.map(linhaPl).join('')}
 <h3 style="margin-top:30px">As energias de fundo</h3>
 <p>Estes planetas andam devagar e sustentam processos longos. Nesta semana eles são o chão onde os outros caminham.</p>
 ${lista(fundo)}
 ${paraDentro.length ? `<p style="margin-top:16px"><b>${junta(paraDentro)}</b> ${paraDentro.length > 1 ? T.retros.mais : T.retros.um}: ${T.retros.txt}</p>` : ''}
</div></section>

<section class="band" id="transitos"><div class="in">
 <h2>O que toca o seu mapa</h2>
 ${cartoes.length ? `<p>Aqui os planetas de hoje encontram os planetas do seu nascimento. Cada encontro pode ser vivido de dois modos.</p>
 <div class="ritos">${cartoes.map(cartaoToque).join('')}</div>` : '<p>Nesta semana nenhum planeta toca de perto os pontos do seu mapa. O silêncio do céu também é um convite: descanse e integre o que já foi vivido.</p>'}
</div></section>

<section class="band" id="lua" style="background:var(--card)"><div class="in">
 <h2>O caminho da Lua</h2>
 <p>A Lua mostra onde a sensibilidade está a cada dia. ${H ? 'Em cerca de um mês ela visita as doze casas do seu mapa.' : 'Em cerca de um mês ela visita os doze signos.'}</p>
 ${lista(caminho)}
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Para levar na semana</h2>
 ${F ? `<p><b class="rot">Uma pergunta.</b> Não é preciso responder. Deixe que ela trabalhe em você.</p>
 <ol class="perguntas sem-p"><li>${F.perg}</li></ol>` : ''}
 <p><b class="rot">Um gesto.</b> ${fase.gesto}</p>
 <blockquote>${fase.semente}<cite>Frase para guardar durante a semana</cite></blockquote>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Volte no domingo: o céu muda, e a leitura muda com ele.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
    // trocar de semana refaz a leitura com os mesmos dados
    for (const bt of $('#v-rel').querySelectorAll('[data-semana]')) bt.onclick = () => { if (+bt.dataset.semana === n) return; render(b, u, +bt.dataset.semana); u.religar(); $(`#v-rel [data-semana="${bt.dataset.semana}"]`).focus({ preventScroll: true }); };
  }

  root.LapisSemana = { render, toques, ceu, semana };
})(window);
