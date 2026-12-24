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
    const T = root.LapisTextosAno, TA = root.LapisTextosAlma, T2 = root.LapisTextosAlma2, UI = root.LapisUI;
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

    const R0 = root.LapisAlma.compute(b); const DOM = root.LapisDom.calc(L, R0, root.LapisTextosAlma2), domCtx = { L, NM: C.NM, gl: k => C.vs(C.GL[k]), TA: root.LapisTextosAlma };
    const tr = transitos(L, P, H, start, end);
    const grandes = tr.filter(t => t.datas.some(d => d >= start - 60 * DAY)).slice().sort((a, c) => c.w - a.w).slice(0, 8).sort((a, c) => a.datas[0] - c.datas[0]);
    const ecl = eclipses(A, L, start, end);

    // Júpiter e Saturno pelas casas
    const ingressos = [];
    const casasPl = {};
    if (H) for (const pl of ['jupiter', 'saturno']) {
      casasPl[pl] = L.houseOf(L.lonAt(pl, start), H.cusps);
      const h = L.hits(pl, H.cusps.slice(0, 12), start, end, 2);
      h.forEach((ds, i) => ds.forEach(d => { const ok = L.diff(L.lonAt(pl, new Date(d.getTime() + 2 * DAY)), H.cusps[i]) > 0; ingressos.push({ pl, casa: ok ? i + 1 : (i === 0 ? 12 : i), date: d, ret: !ok }); }));
    }
    ingressos.sort((a, c) => a.date - c.date);

    const datasTxt = t => {
      const ds = t.datas.filter(d => d >= start.getTime() - 60 * DAY);
      return ds.length === 1 ? `exato em ${dia(ds[0])} de ${ds[0].getUTCFullYear()}` : `exato ${ds.map(d => `em ${dia(d)} de ${d.getUTCFullYear()}`).join(', ').replace(/, ([^,]*)$/, ' e $1')}`;
    };
    const fam = k => ['trigono', 'sextil'].includes(k) ? 'harm' : k === 'conjuncao' ? 'conj' : 'tens';
    const titulo = t => t.pl === t.pt && t.key === 'conjuncao' ? `Retorno de ${T.pl[t.pl].nome}` : `${T.pl[t.pl].nome} ${T.asp[t.key]} ${T.pt[t.pt].nome}`.replace(' a o ', ' ao ').replace(' a a ', ' à ');
    const trCard = t => {
      const p = T.pl[t.pl], q = T.pt[t.pt], cs = t.pt === 'asc' ? 1 : t.pt === 'mc' ? 10 : sala(P[t.pt].lon);
      const lord = senhor === t.pt || senhor === t.pl, domTr = t.pt === DOM.d1;
      return `<article class="rito tr-${fam(t.key)}">
  <div class="rito-h"><span class="rito-g">${gl(t.pl)}</span><div><h3>${titulo(t)}</h3><p class="tag">${datasTxt(t)}</p></div></div>
  <p>${p.nome} traz <b>${p.tema}</b> para ${q.area}.</p>
  <p>${p[fam(t.key)]}</p>
  ${cs && !['asc', 'mc'].includes(t.pt) ? `<p class="small">No seu mapa, ${({ sol: 'o Sol', lua: 'a Lua' })[t.pt] || NM[t.pt]} está na <b>sala ${cs}</b> (${TA.casa[cs].campo}).${t.datas.filter(d => d >= start.getTime() - 60 * DAY).length > 1 ? ' O planeta passa mais de uma vez por causa da retrogradação: o tema vai e volta até se resolver.' : ''}</p>` : ''}
  ${lord ? `<p class="atr"><b>Fala mais alto.</b> ${NM[senhor]} é o senhor do seu ano, e este trânsito toca diretamente nele.</p>` : domTr ? `<p class="atr"><b>Fala mais alto.</b> ${NM[DOM.d1]} é o planeta que domina a sua carta: o que mexe nele mexe no seu centro.</p>` : ''}
 </article>`;
    };

    // mês a mês
    const meses = [];
    for (let i = 0; i < 12; i++) {
      const m0 = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1)), m1 = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i + 1, 1));
      const it = [];
      for (const t of tr) t.datas.forEach((d, n) => { if (d >= m0 && d < m1) {
        const f = fam(t.key), cs = t.pt === 'asc' ? 1 : t.pt === 'mc' ? 10 : sala(P[t.pt].lon);
        const det = `<span>${T.vida[t.pt].charAt(0).toUpperCase() + T.vida[t.pt].slice(1)}, <strong>${T.pratica[t.pl][f]}</strong>. </span>${cs && !['asc', 'mc'].includes(t.pt) ? `<span><strong>Cenário:</strong> sala ${cs} (${TA.casa[cs].campo}). </span>` : ''}<span>${n > 0 ? T.repete.replace('{n}', n + 1).replace(/^É a (.*?):/, '<strong>$1:</strong>') : '<strong>Sugestão:</strong> ' + T.dica[f].charAt(0).toLowerCase() + T.dica[f].slice(1)}</span>`;
        it.push({ d, g: gl(t.pl), html: `<b>${titulo(t)}</b><span class="mes-x">${det}</span>`, w: t.w });
      } });
      for (const e of ecl) if (e.date >= m0 && e.date < m1) { const cs = sala(e.lon); it.push({ d: e.date, g: e.tipo === 'solar' ? '●' : '◐', html: `<b class="ecl-b">Eclipse ${e.tipo} em ${L.SIGNS[L.signOf(e.lon)]}</b>${cs ? `, na sala ${cs}` : ''}<span class="mes-x">${T.eclMes[e.tipo].replace('{campo}', cs ? TA.casa[cs].campo : 'os temas de ' + L.SIGNS[L.signOf(e.lon)])}</span>`, w: 9 }); }
      for (const x of ingressos) if (x.date >= m0 && x.date < m1) it.push({ d: x.date, g: gl(x.pl), html: `${NM[x.pl]} ${x.ret ? 'recua para a' : 'entra na'} sala ${x.casa}<span class="mes-x">${T.ingMes[x.pl + (x.ret ? 'Ret' : '')].replace('{campo}', TA.casa[x.casa].campo)}</span>`, w: 2 });
      it.sort((a, c) => a.d - c.d);
      const ctr = h => h.replace(/(?<!\p{L})(a|em) (os|o|as|a) /gu, (m, p, q) => p === 'a' ? ({ os: 'aos ', o: 'ao ', as: 'às ', a: 'à ' })[q] : ({ os: 'nos ', o: 'no ', as: 'nas ', a: 'na ' })[q]);
      for (const x of it) x.html = ctr(x.html);
      const forte = it.slice().sort((a, c) => c.w - a.w)[0];
      const tom = !it.length ? '' : forte.w >= 9 ? 'Mês de virada, marcado por eclipse.' : it.filter(x => x.w >= 4).length >= 2 ? 'Mês intenso: vários marcos fortes ao mesmo tempo.' : it.length >= 3 ? 'Mês movimentado, com vários pequenos marcos.' : 'Mês de um tema principal.';
      meses.push(`<div class="mes${i === 0 ? ' agora' : ''}"><h3>${MESL[m0.getUTCMonth()]} <span>${m0.getUTCFullYear()}</span></h3>${tom ? `<p class="mes-tom">${tom}</p>` : ''}${it.length ? `<ul>${it.map(x => `<li${x.w >= 6 ? ' class="forte"' : ''}><span class="mes-d">${x.d.getUTCDate()}</span><span class="mes-g">${x.g}</span><span>${x.html}</span></li>`).join('')}</ul>` : '<p class="small">Um mês sem grandes marcos: tempo de digerir e cuidar do dia a dia.</p>'}</div>`);
    }

    const eclCards = ecl.map(e => {
      const perto = [...['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'].map(k => [k, P[k].lon]), ...(H ? [['asc', H.asc], ['mc', H.mc]] : [])].map(([k, lon]) => ({ k, orb: Math.abs(L.diff(e.lon, lon)) })).filter(x => x.orb <= 4).sort((a, c) => a.orb - c.orb)[0];
      const cs = sala(e.lon);
      return `<article class="rito${perto ? ' tr-tens' : ''}"><div class="rito-h"><span class="rito-g ecl-g">${e.tipo === 'solar' ? '●' : '◐'}</span><div><h3>Eclipse ${e.tipo} ${({ total: 'total', partial: 'parcial', annular: 'anular', hybrid: 'híbrido', penumbral: 'penumbral' })[e.kind] || ''}</h3><p class="tag">${dia(e.date)} de ${e.date.getUTCFullYear()} · ${L.fmt(e.lon)}</p></div></div>
  <p>${T.eclipse[e.tipo]}${cs ? ' ' + T.eclipse.casa.replace('{n}', cs).replace('{campo}', TA.casa[cs].campo) : ''}</p>
  ${perto ? `<p class="atr">${T.eclipse.toca.replace('{pt}', T.pt[perto.k].nome.replace(/^o seu /, 'do seu ').replace(/^a sua /, 'da sua ')).replace('{orb}', perto.orb.toFixed(1).replace('.', ',')).replace('{area}', T.pt[perto.k].area)}</p>` : ''}
 </article>`;
    }).join('');

    const senhorTxt = (() => {
      const lon = P[senhor].lon, cs = sala(lon);
      const toques = tr.filter(t => t.pt === senhor || t.pl === senhor);
      return `<p>O senhor do seu ano é <b>${NM[senhor]}</b>, que no seu mapa de nascimento está em ${L.SIGNS[L.signOf(lon)]}${cs ? `, na sala ${cs} (${TA.casa[cs].campo})` : ''}. ${TA.planetaPapel[senhor] ? `Neste ano, <b>${TA.planetaPapel[senhor]}</b> ${/^(as|os) | e (o|a|os|as) /.test(TA.planetaPapel[senhor]) ? 'conduzem' : 'conduz'} a história.` : ''}</p>${toques.length ? `<p>Fique de olho ${toques.length === 1 ? 'no trânsito' : 'nos trânsitos'} que o ${toques.length === 1 ? 'toca' : 'tocam'}:</p><ul class="pontos">${toques.slice(0, 3).map(t => `<li>${titulo(t)}</li>`).join('')}</ul>` : ''}`;
    })();

    const top = grandes.slice().sort((a, c) => c.w - a.w)[0];
    const wheel = UI.wheelBlock(Pnow, H, { label: 'O céu de hoje sobre as suas casas' });
    UI.setCtx({ planets: Pnow, houses: H, rs: true, file: `Ano pessoal ${start.getUTCFullYear()}${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Ano pessoal', nome: b.nome, title: `Um ano de ${CURTO[casaAno - 1]}`, sub: `Senhor do ano: ${NM[senhor]} · sala ${casaAno}`, seed: T.semente, planets: Pnow, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Ano pessoal${nome ? ' · ' + nome : ''} · ${MES[start.getUTCMonth()]}/${start.getUTCFullYear()} a ${MES[(end.getUTCMonth() + 11) % 12]}/${end.getUTCMonth() === 0 ? end.getUTCFullYear() - 1 : end.getUTCFullYear()}</p>
   <h1>Um ano de ${CURTO[casaAno - 1]}</h1>
   <p class="lead">Aos ${idade} anos, o seu ano ativa a <strong>sala ${casaAno}</strong>, e o senhor do ano é <strong>${NM[senhor]}</strong>.${grandes.length ? ` ${grandes.length === 1 ? 'Um grande trânsito marca' : `${grandes.length} grandes trânsitos marcam`} os próximos meses.` : ''}</p>
   <div class="big3"><span class="chip"><b class="chip-g">${gl(senhor)}</b> senhor do ano</span>${ecl.length ? `<span class="chip"><b class="chip-g">◐</b> ${ecl.length} eclipses</span>` : ''}${H ? `<span class="chip"><b class="chip-g">${gl('jupiter')}</b> Júpiter na sala ${casasPl.jupiter}</span>` : ''}</div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}, ${esc(b.city.name)}. A mandala mostra os planetas de hoje sobre as casas do seu mapa.</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>O tema</h3><p>${T.prof[casaAno]}</p></div>
 <div><h3>Onde a vida abre</h3><p>${H ? `Júpiter está na sua sala ${casasPl.jupiter}: ${TA.casa[casasPl.jupiter].campo}.` : `Júpiter está em ${L.SIGNS[L.signOf(Pnow.jupiter.lon)]}, trazendo ${T.pl.jupiter.tema}.`}</p></div>
 <div><h3>Onde a vida pede</h3><p>${H ? `Saturno está na sua sala ${casasPl.saturno}: ${TA.casa[casasPl.saturno].campo}.` : `Saturno está em ${L.SIGNS[L.signOf(Pnow.saturno.lon)]}, pedindo ${T.pl.saturno.tema}.`}</p></div>
</div></div>
${b.semhora ? '<p class="note" style="max-width:1180px;margin:20px auto">Sem a hora de nascimento, esta leitura não mostra casas, Ascendente e Meio do Céu, e a profecção parte do signo do Sol.</p>' : ''}

<section class="band" id="tema"><div class="in">
 <h2>O tema do ano</h2>
 <p>${T.intro}</p>
 <h3 style="margin-top:26px">A sala do seu ano</h3>
 <p>${T.profeccaoIntro}${H ? '' : ' Sem a hora de nascimento, a contagem parte do signo do Sol.'}</p>
 <p>Aos ${idade} anos, você está na <b>sala ${casaAno}</b>${H ? ` (${TA.casa[casaAno].campo})` : ''}, com ${L.SIGNS[signoAno]} na porta. ${T.prof[casaAno]}</p>
 <h3 style="margin-top:26px">O senhor do seu ano</h3>
 ${senhorTxt}
 <h3 style="margin-top:26px">O planeta que domina a sua carta</h3>
 <p><b>${NM[DOM.d1]}</b> é o planeta que domina a sua carta de nascimento.</p>
 <p><b>Por que esse planeta:</b> ${DOM.porque}.</p>
 <p>${tr.filter(t => t.pt === DOM.d1).length ? `Neste ano, ${tr.filter(t => t.pt === DOM.d1).length === 1 ? 'um trânsito toca' : 'trânsitos tocam'} esse planeta, e por isso o ano <b>mexe com o seu centro</b>:</p><ul class="pontos">${tr.filter(t => t.pt === DOM.d1).slice(0, 2).map(t => `<li>${titulo(t)}</li>`).join('')}</ul><p>` : 'Neste ano, nenhum planeta lento toca esse ponto com força: o seu centro fica mais protegido, e as mudanças vêm pelas bordas.'}</p>${DOM.alto ? `<p>No alto do seu céu natal está <b>${NM[DOM.alto.k]}</b>. ${root.LapisDom.TX[DOM.alto.k].alto}</p>` : ''}
 ${H ? `<h3 style="margin-top:26px">Onde a vida abre e onde ela pede</h3>
 <p>${T.jupCasa.replace('{n}', casasPl.jupiter).replace('{campo}', TA.casa[casasPl.jupiter].campo)}${ingressos.filter(x => x.pl === 'jupiter').map(x => x.ret ? ` <b>Em ${mesAno(x.date)}</b>, recua para a sala ${x.casa}.` : ` <b>Em ${mesAno(x.date)}</b>, ${x.casa === casasPl.jupiter ? 'retoma ' : 'entra n'}a sala ${x.casa}${x.casa === casasPl.jupiter ? '' : ': ' + TA.casa[x.casa].campo}.`).join('')}</p>
 <p>${T.satCasa.replace('{n}', casasPl.saturno).replace('{campo}', TA.casa[casasPl.saturno].campo)}${ingressos.filter(x => x.pl === 'saturno').map(x => x.ret ? ` <b>Em ${mesAno(x.date)}</b>, recua para a sala ${x.casa}.` : ` <b>Em ${mesAno(x.date)}</b>, ${x.casa === casasPl.saturno ? 'retoma ' : 'entra n'}a sala ${x.casa}${x.casa === casasPl.saturno ? '' : ': ' + TA.casa[x.casa].campo}.`).join('')}</p>` : ''}
</div></section>

<section class="band" id="transitos" style="background:var(--card)"><div class="in">
 <h2>Os grandes trânsitos</h2>
 <p>Os planetas lentos ficam meses perto do mesmo ponto, e por isso os seus efeitos se sentem de algumas semanas antes a algumas semanas depois da data exata. Estes são os mais fortes do seu ano.</p>
 ${grandes.length ? `<div class="ritos">${grandes.map(trCard).join('')}</div>` : '<p>Neste ano nenhum planeta lento toca com força os pontos centrais do seu mapa. É um tempo mais leve, bom para cultivar o que já existe.</p>'}
</div></section>

<section class="band" id="meses"><div class="in">
 <h2>Mês a mês</h2>
 <p>O calendário do seu ano. Para cada marco, como ele costuma aparecer na vida: o tema, a área e uma sugestão. Em destaque, os marcos mais fortes. Os efeitos começam algumas semanas antes da data e se dissolvem algumas semanas depois.</p>
 <div class="meses">${meses.join('')}</div>
</div></section>

<section class="band" id="eclipses" style="background:var(--card)"><div class="in">
 <h2>Os eclipses</h2>
 <p>Os eclipses vêm em pares, a cada seis meses, e são as viradas do ano. Os antigos os temiam; hoje os lemos como portais: o que um eclipse toca no seu mapa muda de direção.</p>
 ${ecl.length ? `<div class="ritos">${eclCards}</div>` : '<p>Não há eclipses neste período.</p>'}
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Síntese e perguntas para crescer</h2>
 <p>Este é um ano de <b>${CURTO[casaAno - 1]}</b>, guiado por <b>${NM[senhor]}</b>. ${T.prof[casaAno]}</p>
 <p>${top ? `O trânsito mais forte é <b>${titulo(top)}</b>: ${T.pl[top.pl][fam(top.key)].charAt(0).toLowerCase() + T.pl[top.pl][fam(top.key)].slice(1)}` : ''}</p>
 <h3 style="margin-top:28px">Perguntas chave para crescer</h3>
 <ol class="perguntas">${T.perguntas.map(q => `<li>${q}</li>`).join('')}</ol>
 <blockquote>${T.semente}<cite>Lápis · Ano pessoal</cite></blockquote>
 <p class="small">Trânsitos de Júpiter, Saturno, Urano, Netuno, Plutão e Quíron aos pontos do seu mapa, com as datas exatas. Eclipses calculados pelo Astronomy Engine. A profecção anual segue a astrologia helenística.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o seu Ano pessoal em PDF e volte a ele a cada mês.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisAno = { render, transitos, eclipses };
})(window);
