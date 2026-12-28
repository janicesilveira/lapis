/* Lápis — "Conhece alguém que ia gostar disso?": convite para mandar o site a outra pessoa, com um botão só.
   A mensagem é sempre genérica: nunca leva nome, data, hora ou cidade de nascimento de quem envia.
   O link com ?leitura=alma (ou sol, kids, par…) abre direto a leitura indicada. */
(function (root) {
  const SITE = 'https://janicesilveira.github.io/lapis/';
  const GERAL = 'Lembrei de você. Este site lê o céu do dia em que você nasceu: o seu jeito de ser, os seus dons e os seus desafios. É grátis.';
  /* msg: o texto enviado, antes do link. feito: chamada no fim da própria leitura. */
  const CONVITES = {
    alma: { msg: 'Lembrei de você. Este site lê o Mapa da Alma: o seu jeito de ser, os seus dons e os seus desafios. É grátis e leva uns dois minutos.', feito: 'Quem veio à sua cabeça enquanto você lia? Mande o Mapa da Alma para essa pessoa.' },
    sol: { msg: 'Seu aniversário está chegando! Olha que interessante: este site mostra em que cidade passar a data para começar bem o seu novo ano. É grátis.', feito: 'Alguém que você ama faz aniversário logo? Mande esta leitura de presente.' },
    par: { msg: 'Vamos fazer juntos? Este site lê dois mapas lado a lado e mostra o que um desperta no outro. É grátis.', feito: 'Conhece outra dupla que ia gostar de se ler? Casal, amigos, irmãos: mande para eles.' },
    kids: { msg: 'Achei a sua cara. É o mapa da criança, escrito para quem cuida dela: o jeito de ser, do que ela precisa e como aprende. Sem rótulos e grátis.', feito: 'Tem alguém com criança pequena por perto? Mande o Astro Kids para essa família.' },
    vocacao: { msg: 'Pensei em você nessa fase de mudança. Este site faz uma leitura sobre vocação: o seu chamado, os seus talentos e os melhores momentos para agir. É grátis.', feito: 'Tem alguém diante de uma escolha de trabalho? Esta leitura pode chegar em boa hora.' },
    ciclos: { msg: 'Acho que isto conversa com o seu momento. É uma leitura dos ciclos da vida, com as datas das grandes passagens. É grátis.', feito: 'Conhece alguém que está virando uma página? Mande os Ciclos da vida.' },
    semana: { msg: 'Olha que bonito para começar a semana: este site mostra as energias destes dias e em que campos da sua vida elas atuam. É grátis.', feito: 'Quem ia gostar de começar a semana com esse olhar? Mande as Influências da semana.' },
    ano: { msg: 'Para começar o ano com mais consciência: este site mostra o chamado da alma para os seus próximos 12 meses. É grátis.', feito: 'Quem você gostaria que lesse o próprio ano com esse olhar? Mande o Ano pessoal para essa pessoa.' }
  };

  /* No celular abre a lista de aplicativos do aparelho; no computador, o WhatsApp. */
  async function enviar(k) {
    const msg = k ? CONVITES[k].msg : GERAL, url = k ? `${SITE}?leitura=${k}` : SITE;
    if (root.LapisMedida) root.LapisMedida.track('convite', { convite: k || 'geral', onde: k ? 'leitura' : 'inicio' });
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      try { await navigator.share({ title: 'Lápis', text: msg, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const zap = 'https://wa.me/?text=' + encodeURIComponent(`${msg}\n${url}`);
    const w = root.open(zap, '_blank'); if (w) w.opener = null; else location.href = zap;
  }
  function botao(caixa, k) {
    caixa.insertAdjacentHTML('beforeend', '<button class="cta conv-b" type="button">Mandar para alguém</button>');
    caixa.lastElementChild.onclick = () => enviar(k);
  }

  /* Convite no fim de uma leitura, dentro de "Leve com você". */
  function attach(rel, kind) {
    const fim = rel.querySelector('.endbar .in'); if (!fim || !CONVITES[kind]) return;
    fim.insertAdjacentHTML('beforeend', `<div class="conv-fim"><h3>Conhece alguém que ia gostar disso?</h3><p>${CONVITES[kind].feito}</p></div>`);
    botao(fim.lastElementChild, kind);
  }

  /* Quem chega por um convite cai direto na leitura indicada. */
  function chegada() {
    const k = new URLSearchParams(location.search).get('leitura');
    if (!k || !Object.hasOwn(CONVITES, k)) return;
    history.replaceState(null, '', location.pathname);
    root.LapisUI.startForm(k);
  }

  root.LapisConvite = { attach };
  botao(document.querySelector('#convite .in'));
  chegada();
})(window);
