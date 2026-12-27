/* Lápis — relatório Astro Kids: o mapa da criança, escrito para os pais. */
(function (root) {
  const YEAR = 365.2425 * 864e5;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const PASS = {
    sat90: 'Por volta dos 7 anos: a criança descobre que o mundo tem regras e que ela é alguém separado da família. Chegam a escola e a primeira consciência do dever. Paciência com os "nãos" dela.',
    nod180: 'Por volta dos 9 anos: uma fase de despedidas pequenas, como de um amigo, de uma casa, de um brinquedo, que ensinam a soltar. Ajude a dar nome à saudade.',
    jup0: 'Por volta dos 12 anos: Júpiter volta ao seu lugar e o mundo se abre. Novos interesses, fé e vontade de crescer. Ofereça horizontes.',
    sat180: 'Por volta dos 14 anos: o primeiro grande confronto com pais, escola e regras. Não é contra vocês: é ela se descobrindo. Firmeza com afeto.',
    nod0: 'Por volta dos 18 anos e meio: os Nodos da Lua voltam ao lugar do nascimento. Um reencontro com a direção da alma, muitas vezes na escolha do que estudar ou fazer.',
    sat270: 'Por volta dos 21 anos: a entrada na vida adulta. Ela passa a escolher os próprios valores. A família vira porto, não mais leme.',
    ura90: 'Por volta dos 21 anos: Urano pede independência. Rompimentos e experiências novas fazem parte do caminho.'
  };

  function render(b, u) {
    const { $, esc, L, C } = u;
    const T = root.LapisTextosKids, TA = root.LapisTextosAlma, UI = root.LapisUI;
    const r = root.LapisAlma.compute(b);
    const { P, H, sign } = r;
    const NM = C.NM, gl = k => C.vs(C.GL[k]), S = TA.signo;
    const EL = ['fogo', 'terra', 'ar', 'agua'], elOf = k => EL[sign(k) % 4];
    const sS = sign('sol'), sL = sign('lua'), sA = H ? sign('asc') : null;
    const e1 = r.elOrd[0], E = T.el[e1];
    const nm = b.nome ? esc(b.nome) : 'a criança';
    const Nm = b.nome ? esc(b.nome) : 'A criança';
    const total = r.total;
    const ART = { fogo: 'o', terra: 'a', ar: 'o', agua: 'a' };
    const pct = e => Math.round(r.el[e] / total * 100);

    // passagens até os 22 anos
    const ev = root.LapisCiclos.eventos(L, P, b.date, 23).filter(e => PASS[e.k] && e.age < 22 && e.n === 1);
    const now = new Date();
    const mesAno = d => `${MES[d.getUTCMonth()]}/${d.getUTCFullYear()}`;
    const passList = ev.map(e => { const st = e.last.getTime() + 0.5 * YEAR < now ? 'passado' : e.first.getTime() - YEAR > now ? '' : 'agora'; return `<li class="${st}${['sat90', 'sat180', 'sat270'].includes(e.k) ? ' maior' : ''}"><span class="tl-age">${Math.floor(e.age)}</span><span class="tl-gl">${gl(e.pl)}</span><div><b>${e.first.getUTCFullYear()}</b> <span class="tl-q">${e.passes > 1 && e.last - e.first > 40 * 864e5 ? `de ${mesAno(e.first)} a ${mesAno(e.last)}` : mesAno(e.first)}</span><br><span class="small">${PASS[e.k]}</span></div></li>`; }).join('');

    const idade = (now - b.date) / YEAR;
    const DOM = root.LapisDom.calc(L, r, root.LapisTextosAlma2), d1 = DOM.d1, d2 = DOM.d2, D1 = T.dom[d1], D2 = T.dom[d2], domPorque = DOM.porque;
    const wheel = UI.wheelBlock(P, H, { label: 'Mandala do mapa da criança' });
    UI.setCtx({ planets: P, houses: H, rs: false, crianca: true, file: `Astro Kids${b.nome ? ' - ' + b.nome : ''}.pdf`,
      card: { kicker: 'Astro Kids', nome: b.nome, title: `${S[sS].nome} · ${S[sL].nome}${H ? ' · ' + S[sA].nome : ''}`, sub: `Uma alma de ${T.el[e1].nome}`, seed: T.semente[sS], planets: P, houses: H || { asc: 0, mc: 270, cusps: Array.from({ length: 12 }, (_, i) => i * 30) } } });

    const bar = (lbl, e) => `<div class="ebar"><span>${lbl}</span><div class="bar"><i class="el-${e}" style="width:${Math.round(r.el[e] / Math.max(...Object.values(r.el)) * 100)}%"></i></div><b>${pct(e)}%</b></div>`;

    $('#v-rel').innerHTML = `
<header class="rhero sky" id="topo"><canvas class="stars" aria-hidden="true"></canvas>
 <div class="in hero-grid">
  <div>
   <p class="kicker">Astro Kids${b.nome ? ' · ' + esc(b.nome) : ''}</p>
   <h1>Uma alma de ${T.el[e1].nome} chegou</h1>
   <p class="lead">${T.sol[sS]}</p>
   <div class="big3">${['sol', 'lua'].map(k => `<button type="button" data-k="${k}"><span class="g">${gl(k)}</span>${NM[k]} em ${esc(S[sign(k)].nome)}</button>`).join('')}${H ? `<span class="chip"><b>AC</b> Ascendente em ${esc(S[sA].nome)}</span>` : ''}<span class="chip"><b class="chip-g">${gl(d1)}</b> criança ${D1.adj}</span></div>
   <p class="meta">Nascimento em ${String(b.local.d).padStart(2, '0')}/${String(b.local.m).padStart(2, '0')}/${b.local.y}${b.semhora ? ', hora desconhecida' : `, ${String(b.local.hh).padStart(2, '0')}h${String(b.local.mm).padStart(2, '0')}`}, ${esc(b.city.name)}.</p>
  </div>
  ${wheel}
 </div>
</header>
<div class="summary"><div class="box">
 <div><h3>Como brilha</h3><p>${T.sol[sS]}</p></div>
 <div><h3>Do que precisa</h3><p>${T.lua[sL]}</p></div>
 <div><h3>Como acalmar</h3><p>${E.acalmar}</p></div>
</div></div>

<section class="band" id="jeito"><div class="in">
 <h2>O jeito de ser</h2>
 <p>${T.intro}</p>
 <div class="three">
  <div class="t"><span class="g">${gl('sol')}</span><h3>Sol em ${S[sS].nome}</h3><p class="tag">como ${nm} brilha</p><p>${T.sol[sS]}</p></div>
  <div class="t"><span class="g">${gl('lua')}</span><h3>Lua em ${S[sL].nome}</h3><p class="tag">o que dá segurança</p><p>${T.lua[sL]}</p></div>
  ${H ? `<div class="t"><span class="g" style="font:600 30px Cinzel,serif">AC</span><h3>Ascendente em ${S[sA].nome}</h3><p class="tag">como chega ao mundo</p><p>${T.asc[sA]}</p></div>` : ''}
 </div>
 <h3 style="margin-top:26px">Os quatro elementos</h3>
 <div class="cols"><div>${bar('Fogo · entusiasmo', 'fogo')}${bar('Terra · constância', 'terra')}${bar('Ar · curiosidade', 'ar')}${bar('Água · sensibilidade', 'agua')}</div>
 <div><p>O elemento mais forte é ${ART[e1]} <b>${T.el[e1].nome}</b>, seguido ${ART[r.elOrd[1]] === 'a' ? 'da' : 'do'} ${T.el[r.elOrd[1]].nome}. Os antigos, de Hipócrates a Galeno, ligavam os elementos aos temperamentos; aqui eles servem só para entender o ritmo natural de ${nm}, nunca para rotular.${r.falta.length ? ` Pouco ${r.falta.map(e => T.el[e].nome).join(' e ')}: vale oferecer, sem forçar, experiências desse elemento.` : ''}</p></div></div>
</div></section>

<section class="band" id="dominante" style="background:var(--card)"><div class="in">
 <h2>O planeta que dá o tom</h2>
 <p>${T.domIntro}</p>
 <div class="dom-box"><span class="dom-g">${gl(d1)}</span><div>
  <h3>${NM[d1]}: uma criança ${D1.adj}</h3>
  <p class="tag">${NM[d1]} em ${L.SIGNS[sign(d1)]}${H ? `, na casa ${r.casa[d1]}` : ''}</p>
  <p><b>Por que esse planeta:</b> ${domPorque}.</p>
  <p>${D1.txt}</p>
  <p><b class="rot">Do que precisa.</b> ${D1.precisa}</p>
  <p><b class="rot">Um cuidado.</b> ${D1.cuidado}</p>
 </div></div>
 <p style="margin-top:18px"><b class="rot">A segunda voz: ${NM[d2]}.</b> ${D2.txt.replace(/^Uma criança \S+ /, `Logo depois vem ${NM[d2]}, que acrescenta um traço ${D2.adj.replace(/a$/, 'o').replace('solaro', 'solar').replace('lunaro', 'lunar').replace('mercurialo', 'mercurial')}: `)}</p>
 ${H ? `<p>Na <b>casa ${r.casa[d1]}</b> (${T.casa[r.casa[d1]]}) é onde essa força mais aparece na vida dela.</p>` : ''}
 ${DOM.alto ? `<p><b class="rot">No alto do céu: ${NM[DOM.alto.k]}.</b> O planeta mais alto do mapa, perto do Meio do Céu, é aquele que os outros vão notar primeiro nela, e que tende a guiar o que ela vai querer ser quando crescer. ${DOM.alto.k === d1 ? 'É o mesmo planeta que dá o tom à carta: uma marca forte.' : `Ele traz um traço ${T.dom[DOM.alto.k].adj.replace(/a$/, 'o').replace(/^(solar|lunar|mercurial)o$/, '$1')}: ${T.dom[DOM.alto.k].txt.replace(/^Uma criança \S+ /, '').replace(/^(é|tem) /, m => m)}`}</p>` : ''}
</div></section>

<section class="band" id="precisa" style="background:var(--card)"><div class="in">
 <h2>Do que ${nm} precisa</h2>
 <p>${T.lua[sL]} A Lua é a parte mais importante do mapa de uma criança: mostra o que a faz se sentir em casa.</p>
 <div class="com">
  <div class="t"><h3>Para acalmar</h3><p>${E.acalmar}</p></div>
  <div class="t"><h3>Para motivar</h3><p>${E.motivar}</p></div>
  <div class="t"><h3>Para brincar</h3><p>${E.brincar}</p></div>
 </div>
</div></section>

<section class="band" id="dons"><div class="in">
 <h2>Os dons e o jeito de aprender</h2>
 <ul class="bul hb">
  <li><span class="ab" aria-hidden="true">${gl('mercurio')}</span><div><b>Como aprende.</b> ${T.mercurio[elOf('mercurio')]} ${E.aprender}</div></li>
  <li><span class="ab" aria-hidden="true">${gl('venus')}</span><div><b>O que encanta.</b> ${T.venus[elOf('venus')]}</div></li>
  <li><span class="ab" aria-hidden="true">${gl('marte')}</span><div><b>A energia.</b> ${T.marte[elOf('marte')]}</div></li>
  <li><span class="ab" aria-hidden="true">${gl('jupiter')}</span><div><b>Onde a alegria cresce.</b> Júpiter em ${L.SIGNS[sign('jupiter')]} traz <b>${S[sign('jupiter')].oferece}</b>.${H ? ` Está na casa ${r.casa.jupiter}: ${T.casa[r.casa.jupiter]}. É ali que a vida sorri para ${nm}.` : ''}</div></li>
 </ul>
</div></section>

<section class="band" id="cuidado" style="background:var(--card)"><div class="in">
 <h2>Os pontos sensíveis</h2>
 <p>Todo mapa tem lugares mais delicados. Não são defeitos: são os pontos onde ${nm} vai precisar de mais apoio para crescer forte.</p>
 <ul class="bul hb">
  <li><span class="ab" aria-hidden="true">${gl('saturno')}</span><div><b>Saturno em ${L.SIGNS[sign('saturno')]}.</b> ${T.saturno[elOf('saturno')]}</div></li>
  ${r.motores.filter(m => m.fam === 'tens' && ['sol', 'lua'].includes(m.p) && ['saturno', 'urano', 'netuno', 'plutao'].includes(m.o)).slice(0, 1).map(m => `<li><span class="ab" aria-hidden="true">${gl(m.p)}</span><div><b>${NM[m.p]} e ${NM[m.o]}.</b> ${m.p === 'lua' ? 'As emoções podem ser intensas ou difíceis de mostrar. Um adulto calmo por perto é o melhor remédio.' : 'A vontade pode encontrar obstáculos cedo. Reconheça o esforço, não só o resultado.'}</div></li>`).join('')}
 </ul>
</div></section>

<section class="band" id="passagens"><div class="in">
 <h2>As passagens da infância</h2>
 <p>${T.passIntro}${idade < 22 ? '' : ' Como a criança já cresceu, as datas abaixo já passaram, mas ajudam a entender a história dela.'}</p>
 <ol class="tl">${passList}</ol>
</div></section>

<section class="band soul" id="sintese"><div class="in" style="display:block">
 <h2>Para os pais</h2>
 <p>${T.pais}</p>
 <p><b class="rot">Para lembrar no dia a dia.</b> ${T.frasePais[sS]}</p>
 <ul class="pontos"><li><b>O que ${nm} traz:</b> ${S[sS].oferece}.</li><li><b>O que a vida vai pedir dela, com o tempo:</b> ${S[sS].pede}.</li><li><b>A direção em que a alma quer crescer (Nodo Norte em ${L.SIGNS[sign('nodoNorte')]}):</b> ${S[sign('nodoNorte')].oferece}.</li></ul>
 <h3 style="margin-top:28px">Perguntas para quem cuida</h3>
 <ol class="perguntas">${T.perguntas.map(q => `<li>${q}</li>`).join('')}</ol>
 <blockquote>${T.semente[sS]}<cite>Frase-semente do Sol em ${S[sS].nome}</cite></blockquote>
 <p class="small">A astrologia descreve tendências. Cada criança é um mistério maior do que qualquer mapa.</p>
</div></section>

<section class="band endbar sky"><canvas class="stars" aria-hidden="true"></canvas><div class="in">
 <h2>Leve com você</h2>
 <p>Baixe o Astro Kids em PDF para reler e compartilhar com quem cuida da criança.</p>
 <div class="btns"><button class="cta" type="button" data-act="pdf">Baixar PDF</button><button class="ghost" type="button" data-act="card">Cartão para stories</button><button class="ghost" type="button" data-more="1">Outras leituras</button></div>
</div></section>`;
  }

  root.LapisKids = { render };
})(window);
