/* Lápis — "Conhece alguém que ia gostar disso?": convite para mandar o site a outra pessoa.
   A mensagem é sempre genérica: nunca leva nome, data, hora ou cidade de nascimento de quem envia.
   O link com ?leitura=alma (ou sol, kids, par…) abre direto a leitura escolhida. */
(function (root) {
  const SITE = 'https://janicesilveira.github.io/lapis/';
  /* quem: o botão. msg: o texto enviado, antes do link. feito: chamada no fim da própria leitura. */
  const CONVITES = {
    alma: { quem: 'Quer se conhecer melhor', msg: 'Lembrei de você. Este site lê o Mapa da Alma: o seu jeito de ser, os seus dons e os seus desafios. É grátis e leva uns dois minutos.', feito: 'Quem veio à sua cabeça enquanto você lia? Mande o Mapa da Alma para essa pessoa.' },
    sol: { quem: 'Faz aniversário logo', msg: 'Seu aniversário está chegando! Olha que interessante: este site mostra em que cidade passar a data para começar bem o seu novo ano. É grátis.', feito: 'Alguém que você ama faz aniversário logo? Mande esta leitura de presente.' },
    par: { quem: 'Mora no meu coração', msg: 'Vamos fazer juntos? Este site lê dois mapas lado a lado e mostra o que um desperta no outro. É grátis.', feito: 'Conhece outra dupla que ia gostar de se ler? Casal, amigos, irmãos: mande para eles.' },
    kids: { quem: 'Tem criança em casa', msg: 'Achei a sua cara. É o mapa da criança, escrito para quem cuida dela: o jeito de ser, do que ela precisa e como aprende. Sem rótulos e grátis.', feito: 'Tem alguém com criança pequena por perto? Mande o Astro Kids para essa família.' },
    vocacao: { quem: 'Muda de trabalho', msg: 'Pensei em você nessa fase de mudança. Este site faz uma leitura sobre vocação: o seu chamado, os seus talentos e os melhores momentos para agir. É grátis.', feito: 'Tem alguém diante de uma escolha de trabalho? Esta leitura pode chegar em boa hora.' },
    ciclos: { quem: 'Vira uma página', msg: 'Acho que isto conversa com o seu momento. É uma leitura dos ciclos da vida, com as datas das grandes passagens. É grátis.', feito: 'Conhece alguém que está virando uma página? Mande os Ciclos da vida.' },
    ano: { quem: 'Planeja o ano', msg: 'Para os seus planos: este site mostra o tema dos seus próximos 12 meses, mês a mês. É grátis.', feito: 'Quem mais está fazendo planos? Mande o Ano pessoal para essa pessoa.' }
  };
  const link = k => `${SITE}?leitura=${k}`;
  const texto = k => `${CONVITES[k].msg}\n${link(k)}`;
  const medir = (como, k, onde) => { if (root.LapisMedida) root.LapisMedida.track('convite_' + como, { convite: k, onde }); };
  const aviso = m => root.LapisUI.toast(m);

  async function copiar(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch { }
    const a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { }
    a.remove(); return ok;
  }

  const botoes = `<div class="conv-b"><a class="cta" data-conv="whatsapp" target="_blank" rel="noopener">Enviar pelo WhatsApp</a><button class="ghost" type="button" data-conv="copiar">Copiar mensagem</button>${navigator.share ? '<button class="ghost" type="button" data-conv="outro">Outro aplicativo</button>' : ''}</div>`;

  /* Liga os botões de uma caixa; devolve a função que troca o convite. */
  function ligar(caixa, onde) {
    let k;
    const zap = caixa.querySelector('[data-conv=whatsapp]');
    caixa.addEventListener('click', async e => {
      const b = e.target.closest('[data-conv]'); if (!b) return;
      const como = b.dataset.conv;
      if (como === 'whatsapp') medir(como, k, onde);
      else if (como === 'copiar') {
        if (await copiar(texto(k))) { medir(como, k, onde); aviso('Mensagem copiada. Agora é só colar na conversa.'); }
        else aviso('Não consegui copiar. Tente pelo WhatsApp.');
      } else {
        try { await navigator.share({ title: 'Lápis', text: CONVITES[k].msg, url: link(k) }); medir(como, k, onde); }
        catch (err) { if (!err || err.name !== 'AbortError') aviso('Não consegui abrir. Tente copiar a mensagem.'); }
      }
    });
    return novo => { k = novo; zap.href = 'https://wa.me/?text=' + encodeURIComponent(texto(k)); };
  }

  /* Seção da página inicial. */
  function inicio() {
    const sec = document.getElementById('convite'); if (!sec) return;
    const quem = sec.querySelector('.conv-q'), msg = sec.querySelector('.conv-m');
    sec.querySelector('.conv-c').insertAdjacentHTML('beforeend', botoes);
    const usar = ligar(sec, 'inicio');
    const escolher = k => {
      usar(k);
      for (const b of quem.children) b.setAttribute('aria-pressed', b.dataset.k === k);
      msg.innerHTML = `${CONVITES[k].msg}<span>${link(k).replace('https://', '').replace('?', '<wbr>?')}</span>`;
    };
    quem.innerHTML = Object.keys(CONVITES).map(k => `<button type="button" data-k="${k}">${CONVITES[k].quem}</button>`).join('');
    quem.onclick = e => { const b = e.target.closest('[data-k]'); if (b) escolher(b.dataset.k); };
    escolher('alma');
  }

  /* Convite no fim de uma leitura, dentro de "Leve com você". */
  function attach(rel, kind) {
    const fim = rel.querySelector('.endbar .in'); if (!fim || !CONVITES[kind]) return;
    fim.insertAdjacentHTML('beforeend', `<div class="conv-fim"><h3>Conhece alguém que ia gostar disso?</h3><p>${CONVITES[kind].feito}</p>${botoes}<p class="fine">Vai só o convite. A sua leitura e os seus dados não são enviados.</p></div>`);
    ligar(fim.querySelector('.conv-fim'), 'leitura')(kind);
  }

  /* Quem chega por um convite cai direto na leitura indicada. */
  function chegada() {
    const k = new URLSearchParams(location.search).get('leitura');
    if (!k || !Object.hasOwn(CONVITES, k)) return;
    history.replaceState(null, '', location.pathname);
    root.LapisUI.startForm(k);
  }

  root.LapisConvite = { attach };
  inicio(); chegada();
})(window);
