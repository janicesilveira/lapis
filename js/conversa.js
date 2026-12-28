/* Lápis — a conversa sobre o mapa (Mapa da Alma): junta os textos de texts-conversa.js na ordem em que um astrólogo contaria.
   Cada planeta é contado uma vez, na casa onde está; cada contato entre dois planetas, uma vez, na primeira casa em que aparece.
   As ligações entre as frases giram a partir da carta, para não se repetirem numa leitura nem saírem iguais em cartas diferentes. */
(function (root) {
  const PL = ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'], PESSOAIS = PL.slice(0, 5);
  const NUM = ['', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'], NUMM = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
  const ELS = ['fogo', 'terra', 'ar', 'agua'];
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];

  /* r: LapisAlma.compute; ctx: { L, NOMES, T, T2, eso: lista de regentes da alma, chave: LapisChaves.calcular ou null, no } */
  function criar(r, ctx) {
    const { L, NOMES, T, T2, chave, no } = ctx, TC = root.LapisTextosConversa, { P, H, sign } = r, S = L.SIGNS;
    const com = k => ({ sol: 'o Sol', lua: 'a Lua', terra: 'a Terra', vulcano: 'Vulcano' })[k] || NOMES[k];
    const fem = k => ['lua', 'venus', 'terra'].includes(k);

    // rodízio: cada lista começa num ponto que depende da carta e só repete depois de dar a volta
    const base = Math.round(P.lua.lon * 60 + P.sol.lon * 60 + (H ? H.asc * 60 : 0)), pos = {};
    let ordem = 0;
    const gira = (id, l) => { if (!(id in pos)) pos[id] = (base + 7 * ordem++) % l.length; return l[pos[id]++ % l.length]; };
    const poe = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k]);

    /* Contatos entre planetas: os dois mais fortes de cada planeta pessoal, sem o nó, que a análise esotérica já contou. */
    const contatos = [];
    for (const a of PESSOAIS) for (const b of PL.concat('quiron')) {
      if (!P[b] || PESSOAIS.includes(b) && PL.indexOf(b) <= PL.indexOf(a)) continue;
      const x = L.aspect(P[a].lon, P[b].lon, 0.8), tx = TC.contato[`${a}-${b}`];
      if (!x || !tx || x.key === 'sextil' && x.orb > 3 || a === 'sol' && b === 'lua') continue;
      if (no && no.p === a && no.o === b) continue;
      const conj = x.key === 'conjuncao', bom = ['trigono', 'sextil'].includes(x.key) || conj && (PESSOAIS.includes(b) || b === 'jupiter');
      contatos.push({ a, b, conj, bom, tx: tx[bom ? 0 : 1], orb: x.orb });
    }
    contatos.sort((x, y) => x.orb - y.orb);
    const conta = {}, fica = contatos.filter(c => { if ((conta[c.a] || 0) >= 2) return false; conta[c.a] = (conta[c.a] || 0) + 1; return true; });
    const usados = new Set();
    const falaContatos = k => fica.filter(c => (c.a === k || c.b === k) && !usados.has(c)).map(c => {
      usados.add(c);
      const o = c.a === k ? c.b : c.a, onde = !H ? '' : r.casa[o] === r.casa[k] ? ', na mesma casa' : `, na casa ${r.casa[o]}`;
      const v = { e: cap(com(k)), k: com(k), o: com(o), O: cap(com(o)), onde, lugar: onde && onde + ',', x: c.tx, ele: fem(k) ? 'Ela' : 'Ele' };
      return poe(c.conj ? gira('cj', ['{ele} está bem ao lado de {o}: {x}.', '{O} está junto, e os dois agem ao mesmo tempo: {x}.', 'Quem caminha ao lado é {o}, e por isso {x}.'])
        : c.bom ? gira('cb', ['{ele} se entende bem com {o}{onde}: {x}.', 'Há uma boa ligação com {o}{onde}: {x}.', '{O}{lugar} ajuda: {x}.', 'Com {o}{onde}, a conversa é fácil: {x}.', 'Some a isso o apoio de {o}{onde}: {x}.'])
          : gira('cd', ['O atrito é com {o}{onde}: {x}.', '{ele} vive em tensão com {o}{onde}: {x}.', '{O}{lugar} puxa para o outro lado: {x}.', 'O que complica é {o}{onde}: {x}.', 'Aqui há um ponto delicado com {o}{onde}: {x}.']), v).replace(/ de o /g, ' do ').replace(/ de a /g, ' da ').replace(/ com o Sol/g, ' com o Sol').replace(/^O Sol,/, 'O Sol,');
    });

    /* Um planeta contado por inteiro: o que faz na casa, o jeito do signo, a força, os contatos. */
    function planeta(k, n) {
      const s = sign(k), fr = [];
      if (n) fr.push(TC.planeta[k][n].replace(NOMES[k], `<b>${NOMES[k]}</b>`));
      if (TC.modo[k]) fr.push(cap(gira('sg', ['em {S}, {x}.', 'no signo de {S}, {x}.', 'como está em {S}, {x}.']).replace('{S}', S[s]).replace('{x}', TC.modo[k][s])).replace(/^(\S+ (?:signo de |está em )?\S+?),/, '$1,'));
      const d = r.dign.find(x => x.k === k);
      if (d) fr.push(poe(gira('f' + d.t, TC.forca[d.t]), { e: com(k), E: cap(com(k)), o: fem(k) ? 'a' : 'o' }));
      if (TC.retro[k] && P[k].retro) fr.push(TC.retro[k]);
      if (n && chave && chave.alma === k) fr.push(`É também a chave da sua alma, de que falei na análise.`);
      fr.push(...falaContatos(k));
      return `<p>${fr.join(' ')}</p>`;
    }

    /* De uma casa para outra, pelo planeta que rege o signo da cúspide. */
    const ligadas = new Set();
    const liga = (n, s, reg, c) => {
      const v = { S: S[s], R: cap(com(reg)), r: com(reg), c };
      if (c === n) return poe(gira('lm', ['{R}, que rege {S}, está nesta mesma casa. Este é um assunto que você resolve por dentro dele, sem precisar de atalho.', 'O planeta que rege {S} é {r}, e ele está aqui mesmo. Isso dá ainda mais peso a esta parte da sua vida.', '{R} rege {S} e não saiu de casa: o que começa aqui se resolve aqui.']), v);
      const id = [n, c].sort((a, b) => a - b).join('-');
      if (ligadas.has(id)) return poe(gira('lr', ['Volta aqui a ligação com a casa {c}, porque {r}, que rege {S}, está lá.', '{R} rege {S} e está na casa {c}, então as duas casas se influenciam nos dois sentidos.', 'De novo a casa {c} aparece, agora por meio de {r}, que rege {S}.']), v);
      ligadas.add(id); v.x = TC.liga[id];
      return poe(gira('lg', ['Quem rege {S} é {r}, que está na sua casa {c}. Isso mostra que {x}.', 'Olhe também a casa {c}, onde está {r}, que rege {S}: {x}.', '{R}, que rege esta casa, está na {c}, e por isso {x}.', 'Esta casa responde a {r}, que está na sua casa {c}: {x}.', 'O planeta que cuida de {S} é {r}. Ele está na casa {c}, sinal de que {x}.', 'E repare: {r}, regente de {S}, está na casa {c}. Ou seja, {x}.',
        'O assunto desta casa continua na casa {c}, porque é lá que está {r}, que rege {S}: {x}.', 'Para entender melhor esta casa, veja onde está {r}, o planeta de {S}: na casa {c}. No seu caso, {x}.', '{S} é o signo de {r}, e no seu mapa {r} está na casa {c}: {x}.']), v).replace(/ a o Sol/, ' ao Sol').replace(/ a a Lua/, ' à Lua').replace('é a Lua. Ele está', 'é a Lua. Ela está').replace('é Vênus. Ele está', 'é Vênus. Ela está');
    };
    const abre = (n, s) => { const v = { S: S[s], x: TC.cuspide[n][s] };
      return poe(n === 1 ? 'Esta casa começa no Ascendente, em {S}: {x}.' : n === 7 ? 'O seu Descendente está em {S}: {x}.' : n === 10 ? 'O seu Meio do Céu está em {S}: {x}.' : n === 4 ? 'No ponto mais baixo do mapa está {S}: {x}.'
        : gira('ab', ['No seu mapa, esta casa começa em {S}, e por isso {x}.', 'Com {S} na cúspide, {x}.', 'Quem abre esta casa é {S}: {x}.', 'O signo daqui é {S}, e isso quer dizer que {x}.', '{S} dá o jeito desta casa: {x}.', 'Você entra nesta casa por {S}: {x}.', 'Aqui o signo da cúspide é {S}. No dia a dia, {x}.', 'Esta parte da sua vida tem o jeito de {S}: {x}.']), v); };

    function casas() {
      const tem = n => PL.filter(k => r.casa[k] === n), terra = L.houseOf(L.norm(P.sol.lon + 180), H.cusps), vazias = [], html = [];
      const C = root.LapisChart;
      for (let n = 1; n <= 12; n++) {
        const s = L.signOf(H.cusps[n - 1]), ks = tem(n), reg = T2.regente[s], c = r.casa[reg], qui = r.casa.quiron === n, ps = [];
        if (!ks.length) vazias.push(n);
        const nodo = r.casa.nodoNorte === n ? 'Norte' : (r.casa.nodoNorte + 5) % 12 + 1 === n ? 'Sul' : '';
        const fQui = qui ? (ks.length ? TC.quiron[n] : TC.quiron[n].replace('também está', 'está')).replace('Quíron', '<b>Quíron</b>') : '';
        const fNodo = nodo ? `O Nodo ${nodo} está aqui, e volto a ele no fim da leitura.` : '', extra = [fQui, fNodo].filter(Boolean).join(' ');
        if (ks.length) {
          ps.push(`<p>${abre(n, s)}${chave && chave.via === n ? ' Como vimos, é por esta casa que a sua vida passa com mais força.' : ''}${ks.length > 2 ? ' ' + gira('ch', [`${cap(NUMM[ks.length])} planetas estão aqui, e por isso muito do que você vive passa por este assunto.`, `São ${NUMM[ks.length]} planetas nesta casa. É muita coisa no mesmo lugar, e você sente isso.`]) + ` O risco é ${T.salaDois[n][0]}; o que ajuda é ${T.salaDois[n][1]}.` : ''}</p>`);
          ks.forEach(k => ps.push(planeta(k, n)));
          ps.push(`<p>${extra ? extra + ' ' : ''}${liga(n, s, reg, c)}</p>`);
        } else {
          const k2 = ctx.eso[s], c2 = k2 === 'terra' ? terra : k2 === 'vulcano' ? r.casa.sol : r.casa[k2], id = [n, c2].sort((a, b) => a - b).join('-');
          ps.push(`<p>${qui ? fQui : TC.silencio[n]} ${abre(n, s)}</p>`);
          let alma = '';
          if (k2 !== reg && c2 !== c) {
            const v = { S: S[s], k: com(k2) + (k2 === 'vulcano' ? ' (que a tradição coloca junto do Sol)' : ''), c: c2 };
            if (c2 === n) alma = poe(' No olhar da alma, quem cuida de {S} é {k}, e está nesta mesma casa.', v);
            else if (ligadas.has(id)) alma = poe(gira('al', [' No olhar da alma, quem cuida de {S} é {k}, na casa {c}, e é lá que este assunto ganha sentido.', ' Já para a alma, o regente de {S} é {k}. Ele leva você à casa {c}.']), v);
          }
          const l1 = liga(n, s, reg, c);
          if (!alma && k2 !== reg && c2 !== c && c2 !== n) {
            const v = { S: S[s], k: com(k2) + (k2 === 'vulcano' ? ' (que a tradição coloca junto do Sol)' : ''), c: c2 };
            if (!ligadas.has(id)) { ligadas.add(id); v.x = TC.liga[id]; alma = poe(gira('an', [' No olhar da alma, quem cuida de {S} é {k}, na sua casa {c}: {x}.', ' Alice Bailey dá a {S} outro regente, o da alma: {k}. No seu mapa, está na casa {c}, e {x}.', ' E há o regente da alma, {k}, na casa {c}, e isso lembra que {x}.']), v); }
          }
          ps.push(`<p>${l1}${alma}${fNodo ? ' ' + fNodo : ''}</p>`);
        }
        const quem = ks.concat(qui ? 'quiron' : []);
        html.push(`<details class="mais casa-v" id="casa-${n}"${n === 1 ? ' open' : ''}><summary data-t="Casa ${n}: ${T.casa[n].nome.toLowerCase()}"><span class="cv-n">${n}</span><span class="cv-t"><b>${T.casa[n].nome}</b><span class="tag">${quem.length ? lista(quem.map(k => `${NOMES[k]} em ${S[sign(k)]}`)) : `sem planetas, em ${S[s]}`}</span></span></summary>
 ${ps.join('\n ')}</details>`);
      }
      const chs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => [n, tem(n).length]).sort((a, b) => b[1] - a[1]);
      const pano = `<div class="pano" aria-label="As doze casas do seu mapa">${T.casa.slice(1).map((c, i) => { const ks = PL.concat('quiron').filter(k => r.casa[k] === i + 1); return `<a href="#casa-${i + 1}" data-casa="${i + 1}" class="${ks.length ? 'on' : ''}" aria-label="Casa ${i + 1}, ${c.nome.toLowerCase()}: ${ks.length ? ks.map(k => NOMES[k]).join(', ') : 'sem planetas'}"><b>${i + 1}</b><span class="pn-n">${c.nome}</span><span class="pn-g" aria-hidden="true">${ks.length ? ks.map(k => C.vs(C.GL[k])).join(' ') : '·'}</span></a>`; }).join('')}</div>`;
      const cheia = chs[0][1] > 2 ? ` A que tem mais planetas é a casa ${chs[0][0]}, ${TC.assunto[chs[0][0]]}.` : ' Eles estão bem espalhados, e nenhuma casa manda sozinha.';
      const tri = Object.values(TC.triade).find(t => t[0].every(n => vazias.includes(n)));
      const vz = vazias.length ? `<p>${vazias.length === 1 ? `A casa ${vazias[0]} não tem planetas` : `As casas ${lista(vazias)} não têm planetas`}, e isso não quer dizer que falte algo ali. O planeta mostra onde a vida chama você com mais força. Numa casa vazia quem fala é o signo, e você tem <b>mais liberdade para vivê-la do seu jeito</b>. ${tri ? `Repare que as casas ${lista(tri[0])} estão todas vazias. ${tri[1]}` : 'Todos os anos o Sol passa por elas, e nessas semanas o assunto fica mais presente.'}</p>` : '';
      return `<p>O mapa tem doze casas, e cada uma fala de uma parte da vida. No seu, os planetas ocupam ${NUM[12 - vazias.length]} delas.${cheia}</p>${vz}\n${pano}\n${html.join('\n')}`;
    }

    /* Sem a hora não há casas: os planetas são contados um a um, pelo signo. */
    const semHora = () => ['mercurio', 'venus', 'marte', 'jupiter', 'saturno'].map(k => planeta(k, 0).replace('<p>', `<p><b>${NOMES[k]}</b> ${({ mercurio: 'mostra como você pensa e fala.', venus: 'mostra como você ama e do que gosta.', marte: 'mostra como você age e o que faz quando quer alguma coisa.', jupiter: 'mostra onde você cresce com mais facilidade.', saturno: 'mostra o que você aprende com o tempo.' })[k]} `)).join('\n');

    function retrato(nome, D) {
      const ST = T.signo, sS = sign('sol'), sL = sign('lua'), sA = H ? sign('asc') : null, elRel = (a, c) => a === c ? 'igual' : ['ar,fogo', 'agua,terra'].includes([a, c].sort().join()) ? 'amigo' : 'tenso';
      const ps = [];
      ps.push(`${nome ? nome + ', você' : 'Você'} nasceu com o <b>Sol em ${S[sS]}</b>. ${ST[sS].sol} A <b>Lua</b>, que mostra o que acalma e alimenta você, está em <b>${S[sL]}</b>. ${ST[sL].lua}${P.lua.lon % 30 < 1.5 || P.lua.lon % 30 > 28.5 ? ` Ela estava quase trocando de signo, perto de ${S[(P.lua.lon % 30 < 15 ? sL + 11 : sL + 1) % 12]}, e por isso você tem um pouco dos dois.` : ''}`);
      const sl = r.sl && TC.contato['sol-lua'][r.sl.fam === 'tens' ? 1 : 0];
      ps.push(`${TC.solLua[elRel(ELS[sS % 4], ELS[sL % 4])]}${sl ? ` Os dois também se tocam no céu: ${sl}.` : ''}`);
      if (H) ps.push(`O <b>Ascendente em ${S[sA]}</b> é o jeito como você chega. ${ST[sA].asc}`);
      ps.push(`O planeta mais forte da sua carta é ${com(D.d1).replace(NOMES[D.d1], `<b>${NOMES[D.d1]}</b>`)}, porque ${D.porque}. ${TC.forte[D.d1]} Logo depois vem ${com(D.d2)}, que acrescenta ${TC.segundo[D.d2]}.`);
      if (D.perto) { const q = root.LapisDom.angulo(D.perto); if (q) ps.push(`${cap(com(D.perto.k))} está em conjunção com ${q.onde}, um dos quatro pontos principais do mapa, e por isso fala mais alto. No automático, ${q.a}. Quando você age com consciência, ${q.b}.`); }
      const lados = [];
      if (ctx.hemi) { const h = ctx.hemi; if (h.leste >= 6) lados.push(TC.lados.leste); else if (h.oeste >= 6) lados.push(TC.lados.oeste); const v = h.acima >= 7 ? TC.lados.acima : h.abaixo >= 7 ? TC.lados.abaixo : ''; if (v) lados.push(lados.length ? v : cap(v.replace(/^E como/, 'Como'))); }
      const i = T2.fase.indexOf(r.fase); if (i >= 0) lados.push(TC.fase[i]);
      if (lados.length) ps.push(lados.join(' '));
      return ps.map(p => `<p>${p}</p>`).join('\n ');
    }

    function nodos() {
      const nn = sign('nodoNorte'), n = H && r.casa.nodoNorte, s = H && (n + 5) % 12 + 1;
      return `<p>O Nodo Norte mostra para onde você cresce, e o Nodo Sul mostra o que você já traz pronto. O seu Nodo Norte está em <b>${S[nn]}</b> e o Sul em <b>${S[(nn + 6) % 12]}</b>. ${TC.nodo[nn]}${H ? ' ' + poe(TC.eixo[[n, s].sort((a, b) => a - b).join('-')], { n, s }) : ''} Não é para abandonar o que já sabe: é para usar isso como apoio e dar um passo na direção que ainda assusta um pouco.</p>`;
    }
    return { casas, retrato, nodos, semHora };
  }

  root.LapisConversa = { criar };
})(typeof window !== 'undefined' ? window : globalThis);
