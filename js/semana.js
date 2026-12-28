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
    const out = [], ks = [...RAPIDOS, 'jupiter', 'saturno', ...GERACAO];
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
          const d = new Date(a); if (d < end) asp.push({ tipo: 'aspecto', x, y, key, d });
        }
      }
    }));
    return out.concat(asp).sort((a, b) => a.d - b.d);
  }

  function render(b, u, n = 0) {
    const { $, esc, L, C } = u;
    const A = root.Astronomy, T = root.LapisTextosSemana, TA = root.LapisTextosAno, UI = root.LapisUI, NM = C.NM;
    const P = L.planets(b.date), H = b.semhora ? null : L.houses(b.date, b.lat, b.lon);
    const { start, end, dias } = semana(new Date(), n);
    const Pm = L.planets(new Date((+start + +end) / 2));
    const casa = lon => L.houseOf(lon, H.cusps), signo = lon => L.SIGNS[L.signOf(lon)];
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const junta = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0];
    const art = k => ({ sol: 'o Sol', lua: 'a Lua' })[k] || NM[k], ele = k => k === 'venus' ? 'ela' : 'ele';
    const prep = d => [0, 6].includes(d.getDay()) ? 'no' : 'na';
    const noDia = d => `${prep(d)} ${DIAS[d.getDay()]}, dia ${d.getDate()}`;
    const de = s => s.replace(/^o /, 'do ').replace(/^a /, 'da '), com = k => ['conjuncao', 'trigono', 'sextil'].includes(k);
    const ultimo = dias[6], nome = b.nome ? esc(b.nome) : '';
    const periodo = start.getMonth() === ultimo.getMonth() ? `${start.getDate()} a ${ultimo.getDate()} de ${MES[ultimo.getMonth()]}` : `${start.getDate()} de ${MES[start.getMonth()]} a ${ultimo.getDate()} de ${MES[ultimo.getMonth()]}`;

    const ts = toques(L, P, H, start, end), sky = ceu(A, L, start, end);
    const ecl = root.LapisAno.eclipses(A, L, start, end);
    const fases = sky.filter(e => e.tipo === 'fase');
    // sem fase exata na semana, vale a que está em curso
    const fase = T.fase[fases.length ? fases[0].fase : Math.floor(L.norm(Pm.lua.lon - Pm.sol.lon) / 90)];

    // a casa mais viva: planetas que passam por ela, a fase da Lua e os pontos natais tocados
    const casaDe = k => k === 'asc' ? 1 : k === 'mc' ? 10 : casa(P[k].lon);
    const foco = !H ? null : (() => {
      const s = Array(13).fill(0);
      for (const k in PASSAGEM) s[casa(Pm[k].lon)] += PASSAGEM[k];
      for (const f of fases) s[casa(f.lon)] += 2.5;
      for (const t of ts) s[casaDe(t.pt)] += t.w * (t.lento ? 0.2 : 0.5); // os lentos ficam meses no mesmo ponto: pesam menos no tom da semana
      return s.indexOf(Math.max(...s));
    })();
    const F = foco && T.foco[foco];

    // por que esta casa
    const porque = !F ? '' : (() => {
      const passam = Object.keys(PASSAGEM).filter(k => casa(Pm[k].lon) === foco).map(art);
      const luas = fases.filter(f => casa(f.lon) === foco).map(f => `${T.fase[f.fase].art} ${T.fase[f.fase].nome.replace(/^Q/, 'q')}`);
      const alvo = [...new Set(ts.map(t => t.pt))].filter(k => casaDe(k) === foco).map(k => T.pt[k]);
      if (passam.length) return `${cap(junta(passam))} ${passam.length > 1 ? 'estão' : 'está'} ali${luas.length ? `, e é ali também que acontece ${junta(luas)}` : ''}.`;
      if (luas.length) return `É ali que acontece ${junta(luas)}.`;
      return `É ali que ${alvo.length > 1 ? 'moram' : 'mora'} ${junta(alvo)}, que o céu toca nestes dias.`;
    })();

    // os encontros da semana em ordem de data, com o planeta de hoje ou com um ponto do nascimento, em frases que se emendam
    const VERBO = { conjuncao: 'encontra', sextil: 'faz um sextil com', trigono: 'faz um trígono com', quadratura: 'entra em quadratura com', oposicao: 'fica em oposição a' };
    const liga = (key, alvo) => `${VERBO[key]} ${alvo}`.replace(/ a o /, ' ao ').replace(/ a a /, ' à ');
    const alvoTxt = t => T.pt[t.pt] + (['asc', 'mc'].includes(t.pt) ? '' : ` de nascimento${H ? `, na casa ${casaDe(t.pt)}` : ''}`);
    let todos = false; // "todo mundo sente" é dito uma vez só
    const encontros = k => {
      const xs = sky.filter(e => e.tipo === 'aspecto' && e.x === k).map(e => ({ d: e.d, key: e.key, alvo: NM[e.y], ceu: true, txt: T.par[e.x][e.y][com(e.key) ? 0 : 1] }))
        .concat(ts.filter(t => t.pl === k).slice(0, 2).map(t => ({ d: t.datas[0], key: t.key, alvo: alvoTxt(t), txt: T.toque[k][t.pt] })))
        .concat(mudancas(k)).sort((x, y) => x.d - y.d);
      const frases = xs.map((x, i) => {
        const a = xs[i - 1], junto = a && a.d.getDate() === x.d.getDate();
        const abre = junto ? `No mesmo dia, ${ele(k)} também` : `${i === 0 ? cap(noDia(x.d)) : i === xs.length - 1 ? `E ${noDia(x.d)}` : i === 1 ? `Depois, ${noDia(x.d)}` : cap(noDia(x.d))}, ${ele(k)}`;
        if (x.frase) return `${abre} ${x.frase}`;
        const geral = x.ceu && !todos ? ', e isso todo mundo sente' : ''; if (geral) todos = true;
        return `${abre} ${liga(x.key, x.alvo)}${geral}. ${x.txt}`;
      });
      return frases.map(x => `<p>${x}</p>`).join(''); // cada encontro fica junto da sua explicação
    };
    const encontrosCeu = k => sky.filter(e => e.tipo === 'aspecto' && e.x === k).map(e => `<p>${cap(noDia(e.d))}, ${NM[k]} ${liga(e.key, NM[e.y])}. ${T.par[k][e.y][com(e.key) ? 0 : 1]}</p>`).join('');
    // onde o planeta está e, se mudar de signo ou de casa, quando
    const mudaSigno = k => sky.filter(e => e.tipo === 'signo' && e.k === k);
    const casas = k => {
      const c0 = casa(L.lonAt(k, start)), c1 = casa(L.lonAt(k, new Date(end - 1)));
      if (c0 === c1) return { c0 };
      const cusp = H.cusps[(L.diff(L.lonAt(k, end), L.lonAt(k, start)) > 0 ? c1 : c0) - 1];
      return { c0, c1, d: L.hits(k, [cusp], start, end, 1)[0][0] };
    };
    const mudancas = k => {
      const q = H && casas(k), out = mudaSigno(k).map(e => ({ d: e.d, frase: `entra em ${L.SIGNS[e.signo]}, e o tom muda. ${T.signo[k][e.signo]}` }));
      if (q && q.c1 && q.d) out.push({ d: q.d, frase: `passa para a casa ${q.c1} ${T.casa[k][q.c1].replace(/^El[ea] /, 'e ')}` });
      return out;
    };
    const planeta = k => {
      const lon = L.lonAt(k, start), q = H && casas(k), para = sky.find(e => e.tipo === 'para' && e.k === k);
      const retro = para ? (para.retro ? `${cap(noDia(para.d))}, ${ele(k)} começa a retrogradar, e o convite passa a ser rever em vez de avançar.` : `${cap(noDia(para.d))}, ${ele(k)} volta a andar para a frente, e o que estava parado por dentro encontra caminho.`) : Pm[k].retro && T.retro[k] || '';
      return `<h3>${NM[k]} em ${signo(lon)}${q ? `, na sua casa ${q.c0}` : ''}</h3>${q ? `<p class="tag">${T.setores[q.c0]}</p>` : ''}
 <p>${T.signo[k][L.signOf(lon)]}</p>${q ? `<p>${T.casa[k][q.c0]}</p>` : ''}${retro ? `<p>${retro}</p>` : ''}${encontros(k)}`;
    };

    // a Lua: a fase e o caminho pelas casas, em frases
    const trechos = [];
    for (const d of dias) {
      const lon = L.lonAt('lua', new Date(+d + DAY / 2)), c = H ? casa(lon) : L.signOf(lon), x = trechos[trechos.length - 1];
      if (x && x.c === c) x.ds.push(d); else trechos.push({ c, ds: [d] });
    }
    const luaPts = H ? [['sol', P.sol.lon], ['lua', P.lua.lon], ['asc', H.asc], ['mc', H.mc]] : [];
    const luaToca = L.hits('lua', luaPts.map(x => x[1]), start, end, 0.5).flatMap((ds, i) => ds.filter(d => d >= start && d < end).map(d => ({ d, k: luaPts[i][0] }))).sort((x, y) => x.d - y.d);
    const emDias = ds => ds.map(d => `${prep(d)} ${DIAS[d.getDay()]}`);
    const lua = `<h3>A Lua da semana</h3>
 ${fases.map(f => `<p>${cap(noDia(f.d))}, temos ${T.fase[f.fase].art === 'a' ? 'a' : 'o'} ${T.fase[f.fase].nome.replace(/^Q/, 'q')} em ${signo(f.lon)}${H ? `, na sua casa ${casa(f.lon)}` : ''}. ${T.fase[f.fase].txt}${ecl.some(x => Math.abs(x.date - f.d) < DAY) ? ' ' + T.eclipse : ''}</p>`).join('') || `<p>A semana corre entre duas fases, no ciclo ${de(`${fase.art} ${fase.nome.replace(/^Q/, 'q')}`)}. ${fase.txt}</p>`}
 ${H ? `<p>${trechos.map((t, i) => `${cap(junta(emDias(t.ds)))}, ${i ? `ela ${i === trechos.length - 1 ? 'chega à' : ['segue para a', 'entra na'][(i + 1) % 2]}` : 'a Lua passa pela'} casa ${t.c}, ${T.lua[t.c]}.`).join(' ')}</p>${luaToca.length ? `<p>${luaToca.map(x => `${cap(noDia(x.d))}, ela passa sobre ${T.pt[x.k]}, ${T.luaToca[x.k]}.`).join(' ')}</p>` : ''}` : `<p>Ela caminha por ${junta(trechos.map(t => L.SIGNS[t.c]))}, e o humor da gente vai mudando com ela.</p>`}`;

    // Júpiter e Saturno pelas casas; os mais lentos só quando tocam o mapa
    const lentoNatal = k => {
      const xs = ts.filter(t => t.pl === k).filter((t, i, a) => a.findIndex(y => y.pt === t.pt) === i).slice(0, 2);
      return xs.map(t => {
        const volta = k === t.pt && t.key === 'conjuncao', oque = volta ? `está de volta ao lugar onde estava quando você nasceu, o que só acontece a cada ${k === 'jupiter' ? 'doze' : 'vinte e nove'} anos` : liga(t.key, alvoTxt(t));
        return ` ${t.datas.length ? `${cap(noDia(t.datas[0]))}, ele ${oque}` : `${volta ? 'Ele' : 'Durante a semana toda, ele'} ${oque}`}. ${TA.toque[k][t.pt]}`;
      }).join('');
    };
    const social = ['jupiter', 'saturno'].map(k => {
      const q = H && casas(k), s = signo(Pm[k].lon);
      return `<p><b>${NM[k]}</b> está em ${s}${q ? `, na sua casa ${q.c0}, onde ${T.casa[k][q.c0]}` : ''}.${Pm[k].retro ? ' Como está retrógrado, faz isso mais por dentro do que por fora.' : ''}${q && q.c1 && q.d ? ` ${cap(noDia(q.d))}, passa para a casa ${q.c1}, onde ${T.casa[k][q.c1]}.` : ''}${lentoNatal(k)}</p>${encontrosCeu(k)}`;
    }).join('');
    const fundos = ['urano', 'netuno', 'plutao', 'quiron'].filter(k => Pm[k] && ts.some(t => t.pl === k));
    const fundo = fundos.map(k => `<p><b>${NM[k]}</b>, em ${signo(Pm[k].lon)}${H ? `, na sua casa ${casa(Pm[k].lon)}, ${T.casa[k][casa(Pm[k].lon)]}` : ` toca o seu mapa nesta semana`}.${lentoNatal(k)}</p>`).join('') + ['urano', 'netuno'].map(encontrosCeu).join('');

    // o fio: a chave da alma (Ascendente e regente esotérico) diante da semana
    const sA = H && L.signOf(H.asc), guia = H && root.LapisTextosAlma.esoterico[sA].regente;
    const casaGuia = H && casa(guia === 'terra' ? L.norm(Pm.sol.lon + 180) : guia === 'vulcano' ? Pm.sol.lon : Pm[guia].lon);
    const nomeGuia = ({ terra: 'a Terra', vulcano: 'Vulcano' })[guia] || (guia && art(guia));
    const fio = !H ? '' : `<p>O seu Ascendente em ${L.SIGNS[sA]} é o caminho da alma. ${TA.alma[sA]} Quem cuida dele, na astrologia esotérica, é ${nomeGuia}, que hoje passa pela sua casa ${casaGuia}, ${T.foco[casaGuia].setor}.</p>
 <p>${casaGuia === foco ? `É a mesma casa que concentra a semana. Personalidade e alma olham para o mesmo lugar, e o que você viver ali com verdade conta em dobro.` : `Então a semana tem duas pontas: a vida acontece mais na casa ${foco}, e a alma puxa pela ${casaGuia}. O que você faz numa ganha sentido quando se lembra da outra.`}</p>`;

    const titulo = `Uma semana de ${F ? F.curto : fase.curto}`, perg = F ? F.perg : 'O que esta semana pede que você viva com mais presença?';
    UI.setCtx({ planets: Pm, houses: H, rs: true, file: `Influências da semana ${start.getDate()}-${start.getMonth() + 1}${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Influências da semana', nome: b.nome, title: titulo, sub: cap(periodo), seed: perg, planets: Pm, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Influências da semana${nome ? ' · ' + nome : ''}</p>
   <h1>${titulo}</h1>
   <p class="lead">De ${periodo}.</p>
   <div class="sem-nav noprint" role="group" aria-label="Escolher a semana"><button type="button" data-semana="0" aria-pressed="${n === 0}">Esta semana</button><button type="button" data-semana="1" aria-pressed="${n === 1}">Próxima semana</button></div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. A mandala mostra o céu da semana${H ? ' sobre as casas do seu mapa' : ''}.</p>
  </div>
  ${UI.wheelBlock(Pm, H, { label: 'O céu da semana sobre as suas casas' })}
 </div>
</header>

<section class="band sem-t"><div class="in">
 ${F ? `<p class="sem-abre">${nome ? `${nome}, esta` : 'Esta'} semana se concentra na sua <b>casa ${foco}</b>, ${F.setor}. ${porque}</p>
 <p>${F.txt}</p>` : `<p class="sem-abre">${nome ? `${nome}, esta` : 'Esta'} é uma semana de ${fase.curto}. ${fase.txt}</p>
 <p class="note">Sem a hora de nascimento, a leitura não mostra em que casas do seu mapa os planetas passam.</p>`}
 ${planeta('sol')}
 ${lua}
 ${RAPIDOS.slice(1).map(planeta).join('\n ')}
 <h3>Júpiter e Saturno</h3>
 <p>Os dois andam devagar e dão o pano de fundo destes meses: um abre, o outro dá forma.</p>
 ${social}
 ${fundo ? `<h3>O que trabalha mais fundo</h3>
 ${fundo}` : ''}
 ${fio ? `<h3>O fio da semana</h3>
 ${fio}` : ''}
 <blockquote>${perg}<cite>Para levar com você nestes dias</cite></blockquote>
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
