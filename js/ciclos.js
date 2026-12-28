/* Lápis — relatório Ciclos da vida: os ritos de passagem pelos trânsitos dos planetas lentos. */
(function (root) {
  const DAY = 864e5, YEAR = 365.2425 * DAY;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const NOMES = { saturno: 'Saturno', jupiter: 'Júpiter', urano: 'Urano', netuno: 'Netuno', plutao: 'Plutão', quiron: 'Quíron', nodoNorte: 'Nodos da Lua' };
  /* [planeta, passo em dias, [ângulo, chave do evento]] */
  const DEFS = [
    ['saturno', 3, [[90, 'sat90'], [180, 'sat180'], [270, 'sat270'], [0, 'sat0']]],
    ['jupiter', 2, [[0, 'jup0']]],
    ['urano', 5, [[90, 'ura90'], [180, 'ura180'], [270, 'ura270'], [0, 'ura0']]],
    ['netuno', 6, [[90, 'net90'], [180, 'net180']]],
    ['plutao', 6, [[90, 'plu90']]],
    ['quiron', 3, [[0, 'qui0'], [180, 'qui180']]],
    ['nodoNorte', 2, [[0, 'nod0'], [180, 'nod180']]]
  ];
  const ROWS = ['saturno', 'jupiter', 'urano', 'netuno', 'plutao', 'quiron', 'nodoNorte'];

  function eventos(L, P, birth, anos = 95) {
    const end = new Date(birth.getTime() + anos * YEAR), out = [];
    for (const [pl, step, angs] of DEFS) {
      if (!P[pl]) continue;
      // retornos: começa a procurar depois de 3 anos, para não contar a volta da estação logo após o nascimento
      const early = angs.filter(a => a[0] !== 0), ret = angs.filter(a => a[0] === 0);
      const run = (list, from) => { if (!list.length) return; const h = L.hits(pl, list.map(a => L.norm(P[pl].lon + a[0])), from, end, step); list.forEach((a, i) => grupo(h[i]).forEach((g, n) => out.push({ k: a[1], pl, ang: a[0], n: n + 1, first: g[0], last: g[g.length - 1], passes: g.length, target: L.norm(P[pl].lon + a[0]) }))); };
      run(early, new Date(birth.getTime() + 20 * DAY));
      run(ret, new Date(birth.getTime() + 3 * YEAR));
    }
    for (const e of out) { e.age = (e.first - birth) / YEAR; e.ageEnd = (e.last - birth) / YEAR; }
    return out.sort((a, b) => a.first - b.first);
  }
  function grupo(ds) {
    const gs = [];
    for (const d of ds) { const g = gs[gs.length - 1]; if (g && d - g[g.length - 1] < 2.5 * YEAR) g.push(d); else gs.push([d]); }
    return gs;
  }

  function render(b, u) {
    const { $, esc, L, C } = u;
    const T = root.LapisTextosCiclos, TA = root.LapisTextosAlma, UI = root.LapisUI;
    const P = L.planets(b.date);
    const H = b.semhora ? null : L.houses(b.date, b.lat, b.lon);
    const now = new Date();
    const idade = (now - b.date) / YEAR, anos = Math.floor(idade);
    const ev = eventos(L, P, b.date);
    const R0 = root.LapisAlma.compute(b); const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2);
    const st = e => e.last.getTime() + 0.5 * YEAR < now ? 'passado' : e.first.getTime() - YEAR > now ? 'futuro' : e.first.getTime() - 0.25 * YEAR > now ? 'breve' : 'agora';
    for (const e of ev) e.st = st(e);
    const D = e => T.ev[e.k];
    const isMaior = e => D(e).maior && !(e.k === 'sat0' && e.n > 3);
    const mesAno = d => `${MES[d.getUTCMonth()]}/${d.getUTCFullYear()}`;
    const quando = e => e.passes > 1 && e.last - e.first > 40 * DAY ? `de ${mesAno(e.first)} a ${mesAno(e.last)}, em ${e.passes} passagens` : `em ${mesAno(e.first)}`;
    const idadeTxt = e => { const a = Math.floor(e.age), z = Math.floor(e.ageEnd); return a === z ? `aos ${a} anos` : `dos ${a} aos ${z} anos`; };
    // a casa de cada passagem: a frase muda de uma para outra, e uma casa que volta é só lembrada
    const casaVista = {}, frase = {}; let nCasa = 0;
    if (H) for (const e of ev) if (e.cls === 'maior' || D(e).maior || e.st === 'agora' || e.st === 'breve') {
      const n = L.houseOf(e.target, H.cusps);
      frase[ev.indexOf(e)] = casaVista[n + e.pl] ? `É de novo na casa ${n}, como nos outros retornos.` : T.casa[nCasa++ % T.casa.length].replace('{n}', n).replace('{assunto}', root.LapisTextosConversa.assunto[n]);
      casaVista[n + e.pl] = true;
    }
    const casaTxt = e => frase[ev.indexOf(e)] || '';
    const ordem = n => ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo'][n] || `${n}º`;
    const titulo = e => (['sat0', 'jup0', 'nod0'].includes(e.k) ? `${ordem(e.n)[0].toUpperCase() + ordem(e.n).slice(1)} ${D(e).nome.charAt(0).toLowerCase() + D(e).nome.slice(1)}` : D(e).nome);
    const texto = e => D(e).txt(e.k === 'plu90' ? Math.floor(e.age) : e.n);
    const gl = pl => C.vs(C.GL[pl]);
    const S = TA.signo;

    // relógio de Saturno
    const satAng = L.norm(L.lonAt('saturno', now) - P.saturno.lon);
    const fase = T.fase.find(f => satAng < f.ate);
    const set = T.setenio.find(s => idade < s.ate);
    const maiores = ev.filter(isMaior);
    const prox = maiores.find(e => e.st !== 'passado') || null;
    const ativos = ev.filter(e => e.st === 'agora' || e.st === 'breve');
    const art = e => /^(Retorno|Primeiro|Segundo|Terceiro|Quarto|Quinto|Sexto|Sétimo|Oitavo)/.test(titulo(e)) ? 'o' : 'a';
    const tMin = e => `${art(e)} ${titulo(e).charAt(0).toLowerCase() + titulo(e).slice(1)}`;
    const est = n => { const x = n.charAt(0).toLowerCase() + n.slice(1); return x.replace(/^o /, 'do ').replace(/^a /, 'da '); };
    const feitos = maiores.filter(e => e.st === 'passado');

    const relogio = (() => {
      const cx = 160, cy = 160, R = 118, pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
      let s = `<svg viewBox="0 0 320 320" class="relogio" role="img" aria-label="Relógio de Saturno: fase ${fase.nome}"><circle cx="${cx}" cy="${cy}" r="${R + 22}" fill="rgba(255,255,255,.04)" stroke="rgba(255,213,106,.35)"/>`;
      T.fase.forEach((f, i) => {
        const a0 = i * 45, a1 = a0 + 45, on = f === fase;
        const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R);
        s += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${on ? 'rgba(217,165,33,.38)' : 'rgba(255,255,255,.05)'}" stroke="rgba(255,213,106,.4)"/>`;
        let [lx, ly] = pt(a0 + 22.5, R * 0.7), anc = 'middle';
        if (i === 0 || i === 3) { lx = cx + 7; anc = 'start'; } else if (i === 4 || i === 7) { lx = cx - 7; anc = 'end'; }
        s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anc}" dominant-baseline="middle" font-size="${on ? 12.5 : 11}" fill="${on ? '#ffd56a' : 'rgba(238,240,250,.75)'}" font-weight="${on ? 700 : 400}">${f.nome}</text>`;
      });
      // fases da lua nas bordas
      for (let i = 0; i < 8; i++) { const [mx, my] = pt(i * 45, R + 11); s += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="3" fill="${i === 0 ? '#070c26' : i === 4 ? '#ffd56a' : 'rgba(255,213,106,.55)'}" stroke="#ffd56a" stroke-width=".8"/>`; }
      const [px, py] = pt(satAng, R - 4);
      s += `<line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#ffd56a" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#ffd56a"/>`;
      const [gx, gy] = pt(satAng, R + 28);
      s += `<text x="${gx.toFixed(1)}" y="${gy.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="rg" font-size="22" fill="#ffd56a">${gl('saturno')}</text>`;
      s += `<text x="${cx}" y="${cy - R - 34}" text-anchor="middle" font-size="10.5" fill="rgba(238,240,250,.8)" letter-spacing=".08em">NASCIMENTO</text></svg>`;
      return s;
    })();

    // linha do tempo em gráfico
    const grafico = (() => {
      const W = 900, X0 = 128, X1 = 880, RH = 34, top = 30, maxA = 95, h = top + ROWS.length * RH + 30;
      const x = a => X0 + (X1 - X0) * a / maxA;
      let s = `<svg viewBox="0 0 ${W} ${h}" class="tl-svg" role="img" aria-label="Linha do tempo dos ciclos, do nascimento aos 95 anos">`;
      for (let a = 0; a <= 90; a += 10) s += `<line x1="${x(a)}" y1="${top - 6}" x2="${x(a)}" y2="${top + ROWS.length * RH}" class="tl-grid"/><text x="${x(a)}" y="${top - 12}" text-anchor="middle" class="tl-ax">${a}</text>`;
      ROWS.forEach((pl, i) => {
        const y = top + i * RH + RH / 2;
        s += `<text x="8" y="${y + 5}" class="tl-lb"><tspan class="tl-g">${gl(pl)}</tspan> ${pl === 'nodoNorte' ? 'Nodos' : NOMES[pl]}</text><line x1="${X0}" y1="${y}" x2="${X1}" y2="${y}" class="tl-row"/>`;
        for (const e of ev.filter(e => e.pl === pl)) {
          const big = isMaior(e), r = big ? 8 : e.k === 'jup0' || e.k.startsWith('nod') ? 4.2 : 5.6;
          s += `<circle cx="${x((e.age + e.ageEnd) / 2).toFixed(1)}" cy="${y}" r="${r}" class="tl-d ${e.st}${big ? ' big' : ''}"><title>${titulo(e)}, ${idadeTxt(e)}</title></circle>`;
        }
      });
      if (idade < maxA) s += `<line x1="${x(idade)}" y1="${top - 4}" x2="${x(idade)}" y2="${top + ROWS.length * RH + 6}" class="tl-hoje"/><text x="${x(idade)}" y="${top + ROWS.length * RH + 22}" text-anchor="middle" class="tl-hj">hoje, ${anos} anos</text>`;
      return s + '</svg>';
    })();

    const evCard = (e, full) => `<article class="rito ${e.st}">
  <div class="rito-h"><span class="rito-g">${gl(e.pl)}</span><div><h3>${titulo(e)}</h3><p class="tag">${idadeTxt(e)} · ${quando(e)}${e.st === 'agora' ? ' · <b class="agora-b">em andamento</b>' : e.st === 'breve' ? ' · <b class="agora-b">chegando</b>' : ''}</p></div></div>
  <p>${texto(e)}</p>
  ${full && e.k === 'sat0' && e.n === 1 ? `<p>O seu Saturno está em ${L.SIGNS[L.signOf(P.saturno.lon)]}, e o que ele mais pede de você é <b>${S[L.signOf(P.saturno.lon)].pede}</b>.</p>` : ''}
  ${casaTxt(e) ? `<p>${casaTxt(e)}</p>` : ''}
  ${full && T.soltar[e.k] ? `<p>${T.soltar[e.k](e.n)}</p>` : ''}
  ${full && D(e).atravessar ? `<p>${D(e).atravessar(e.n)}</p>` : ''}
 </article>`;

    const lista = ev.filter(e => !(e.k === 'jup0' && e.age > 90)).map(e => `<li class="${e.st}${isMaior(e) ? ' maior' : ''}"><span class="tl-age">${Math.floor(e.age)}</span><span class="tl-gl">${gl(e.pl)}</span><div><b>${titulo(e)}</b> <span class="tl-q">${quando(e)}</span><br><span class="small">${D(e).curto[0].toUpperCase() + D(e).curto.slice(1)}${e.st === 'agora' ? ' · em andamento' : e.st === 'breve' ? ' · chegando' : ''}</span></div></li>`).join('');

    const setGrid = T.setenio.map(s => `<div class="set ${idade >= s.ate ? 'passado' : idade >= s.de ? 'agora' : ''}"><span class="set-a">${s.ate < 100 ? `${s.de}–${s.ate}` : `${s.de}+`}</span><span class="set-g">${gl(s.pl)}</span><b>${s.nome}</b><p>${s.txt}</p></div>`).join('');

    const nome = b.nome ? esc(b.nome) : '';
    const nascTxt = `${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}`;
    UI.setCtx({ planets: P, houses: H, rs: false, file: `Ciclos da vida${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Ciclos da vida', nome: b.nome, title: `Fase: ${fase.nome}`, sub: prox ? `Próximo rito: ${titulo(prox).toLowerCase()} (${Math.floor(prox.age)} anos)` : `Estação: ${set.nome.toLowerCase()}`, seed: T.semente, planets: P, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Ciclos da vida${nome ? ' · ' + nome : ''}</p>
   <h1>${anos} anos, na estação ${est(set.nome)}</h1>
   <p class="lead">No relógio de Saturno, você está na fase de <strong>${fase.nome.toLowerCase()}</strong>.${prox ? ` A próxima grande passagem é ${tMin(prox)}, ${idadeTxt(prox)}.` : ''}</p>
   <div class="big3">${maiores.slice(0, 6).map(e => `<span class="chip${e.st === 'agora' ? ' on' : ''}"><b class="chip-g">${gl(e.pl)}</b> ${Math.floor(e.age)} anos</span>`).join('')}</div>
   <p class="meta">Nascimento em ${nascTxt}, ${esc(b.city.name)}. Datas calculadas para cada passagem exata dos planetas.</p>
  </div>
  <div class="relogio-box">${relogio}</div>
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>A sua estação</h3><p>${set.ate < 100 ? `Dos ${set.de} aos ${set.ate} anos` : `Depois dos ${set.de} anos`}: ${set.nome.toLowerCase()}.</p></div>
 <div><h3>A fase do ciclo</h3><p>${fase.nome}, a ${T.fase.indexOf(fase) + 1}ª das oito fases do ciclo de Saturno.</p></div>
 <div><h3>A próxima passagem</h3><p>${prox ? `${titulo(prox)}, ${idadeTxt(prox)} (${quando(prox)}). ${D(prox).curto[0].toUpperCase() + D(prox).curto.slice(1)}.` : 'Você já atravessou os grandes ritos. Agora a vida pede colheita e partilha.'}</p></div>
</div></div>

<section class="band" id="ritmo"><div class="in">
 <h2>O relógio da vida</h2>
 <p>${T.intro}</p>
 <p>Saturno leva cerca de 29 anos e meio para dar a volta no céu, e por isso marca as grandes etapas: a cada sete anos, mais ou menos, ele faz um ângulo forte com o ponto onde estava quando você nasceu.</p>
 <p>Hoje ele está a ${Math.round(satAng)}° desse ponto, na fase de <b>${fase.nome.toLowerCase()}</b>. ${fase.txt}</p>
 <p>Todo mundo passa por esses ciclos, mas cada um os sente do seu jeito. Na sua carta o planeta mais forte é <b>${NOMES[DOM.d1]}</b>: ${root.LapisDom.TX[DOM.d1].ciclo}.</p>
 
 <p style="margin-top:26px">A ideia de que cada idade tem o seu planeta vem de Ptolomeu, no <em>Tetrabiblos</em>. Rudolf Steiner e Bernard Lievegoed, em <em>Fases da vida</em>, a desenvolveram nos septênios: ciclos de sete anos que acompanham os ângulos de Saturno.</p>
 <div class="sets">${setGrid}</div>
</div></section>

<section class="band" id="agora" style="background:var(--card)"><div class="in">
 <h2>O momento atual</h2>
 ${ativos.length ? `<p>Estes são os ciclos que estão tocando o seu mapa agora, ou vão tocar nos próximos meses.</p><div class="ritos">${ativos.map(e => evCard(e, true)).join('')}</div>` : `<p>${T.agoraNada}</p>`}
 ${prox && !ativos.includes(prox) ? `<p style="margin-top:24px">Depois disso, a próxima grande passagem é esta:</p><div class="ritos">${evCard(prox, true)}</div>` : ''}
</div></section>

<section class="band" id="linha"><div class="in">
 <h2>A linha do tempo</h2>
 <p>Do nascimento aos 95 anos, cada ponto é uma passagem. Os pontos grandes são as passagens mais fortes; os dourados claros já passaram; o ponto vermelho é o que está acontecendo agora.</p>
 <div class="tl-wrap" tabindex="0" role="region" aria-label="Linha do tempo, role para o lado">${grafico}</div>
 <ol class="tl">${lista}</ol>
</div></section>

<section class="band" id="ritos" style="background:var(--card)"><div class="in">
 <h2>As outras grandes passagens</h2>
 <p>Algumas passagens mudam a vida por dentro. Elas acontecem em idades parecidas para todas as pessoas, mas em cada mapa caem numa casa diferente.${prox || ativos.length ? ' As que estão mais perto de você já foram contadas acima; aqui estão as outras.' : ''}</p>
 <div class="ritos">${maiores.filter(e => e !== prox && !ativos.includes(e)).map(e => evCard(e, true)).join('')}</div>
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Perguntas para crescer</h2>
 <p>${feitos.length ? `Você já viveu ${feitos.length === 1 ? 'uma grande passagem' : `${feitos.length} grandes passagens`}: ${feitos.map(e => tMin(e)).join(', ').replace(/, ([^,]*)$/, ' e $1')}. ${feitos.length === 1 ? 'Ela deixou uma força que você vai usar nas próximas' : 'Cada uma deixou uma força que você vai usar nas próximas'}.` : 'As grandes passagens ainda estão por vir, e o que você vive agora já prepara para elas.'} Leve estas perguntas com você:</p>
 <ol class="perguntas">${T.perguntas.map(q => `<li>${q}</li>`).join('')}</ol>
 <blockquote>${T.semente}<cite>Lápis · Ciclos da vida</cite></blockquote>
 <p class="small">As idades são aproximadas e variam um pouco de pessoa para pessoa; as datas acima são as do seu mapa. Quem escolhe como viver cada fase é você.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe os seus Ciclos da vida em PDF para guardar e reler a cada passagem.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisCiclos = { render, eventos };
})(window);
