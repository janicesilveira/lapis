/* Lápis — glossário: toca-se numa palavra técnica da leitura e abre uma explicação curta.
   Cada palavra é marcada só na primeira vez em que aparece em cada parte, para não carregar o texto. */
(function (root) {
  /* id: [glifo, título, como aparece no texto, o que é, o que diz à alma] */
  const T = {
    ascendente: ['AC', 'Ascendente', 'Ascendentes?|AC', 'O signo que nascia no horizonte leste no minuto do seu primeiro respiro. Por isso a hora de nascimento é tão importante.', 'É por onde a alma se apresenta: o modo como você chega ao mundo e como os outros o encontram. Para Alice Bailey, aponta também para o propósito que a alma veio desenvolver.'],
    descendente: ['DC', 'Descendente', 'Descendente|DC', 'O ponto oposto ao Ascendente, onde o céu se punha quando você nasceu.', 'Fala do encontro com o outro. Muitas vezes admiramos, ou estranhamos, em alguém aquilo que ainda não reconhecemos em nós.'],
    mc: ['MC', 'Meio do Céu', 'Meio do Céu|MC', 'O ponto mais alto do mapa, no topo do céu na hora do nascimento.', 'Mostra a vocação e o que você constrói à vista de todos: o fruto que a árvore oferece ao mundo.'],
    fc: ['FC', 'Fundo do Céu', 'Fundo do Céu|FC', 'O ponto mais baixo do mapa, oposto ao Meio do Céu.', 'São as raízes: a família, a infância e o lugar íntimo para onde a alma volta quando precisa de abrigo.'],
    casa: ['⌂', 'Casa', 'casas? \\d{1,2}|casas do (?:seu )?mapa|nas casas|as casas', 'O mapa se divide em doze casas, cada uma um campo da vida: o corpo, o dinheiro, a família, o amor, o trabalho e assim por diante.', 'O planeta diz que força age; o signo, de que jeito; a casa, onde na sua vida isso acontece.'],
    cuspide: ['⌂', 'Cúspide', 'cúspides?', 'O ponto exato onde uma casa começa. O signo que está ali dá o tom da casa inteira.', 'Mostra com que qualidade você entra naquele campo da vida, mesmo quando não há planetas nele.'],
    angular: ['✛', 'Planeta angular', 'planeta angular|é angular|ângulos', 'Um planeta em conjunção com um dos quatro ângulos do mapa: Ascendente, Descendente, Meio do Céu ou Fundo do Céu.', 'A sua força aparece ampliada, e por isso pede mais consciência.'],
    regente: ['♛', 'Regente', 'regente da natividade|regentes?|rege', 'Cada signo tem um planeta que cuida dele, como o dono de uma casa. Áries é cuidado por Marte, Touro por Vênus, e assim com todos.', 'Quando um tema da vida parece travado, olhe para o seu regente: ele mostra com quem está a chave. O planeta que mais pesa no mapa inteiro é chamado regente da natividade.'],
    aspecto: ['✶', 'Aspecto', 'aspectos?', 'A distância entre dois planetas no céu, medida em graus. Certas distâncias colocam os dois em conversa.', 'São os diálogos dentro de você. Alguns correm fáceis, outros discutem, e todos têm algo a ensinar.'],
    conjuncao: ['☌', 'Conjunção', 'conjunção|conjunções', 'Dois planetas juntos, no mesmo ponto do céu ou quase.', 'As duas forças se misturam e agem como uma só. É um ponto de grande intensidade.'],
    sextil: ['⚹', 'Sextil', 'sext(?:il|is)', 'Dois planetas a cerca de 60 graus um do outro.', 'É uma porta entreaberta: a ajuda existe, e floresce quando você dá o primeiro passo.'],
    quadratura: ['□', 'Quadratura', 'quadraturas?', 'Dois planetas a cerca de 90 graus, como numa esquina: cada um puxa para um lado.', 'Causa atrito, e o atrito acende o fogo. É onde a vida insiste até que a alma crie uma resposta nova.'],
    trigono: ['△', 'Trígono', 'trígonos?', 'Dois planetas a cerca de 120 graus, quase sempre em signos do mesmo elemento.', 'É um dom que flui sem esforço. Por ser tão natural, às vezes esquecemos de usá-lo.'],
    oposicao: ['☍', 'Oposição', 'oposição|oposições', 'Dois planetas frente a frente, a cerca de 180 graus.', 'Pede equilíbrio entre dois lados verdadeiros. Muitas vezes vivemos um deles e encontramos o outro nas pessoas à nossa volta.'],
    tquadrada: ['⊤', 'T-quadrada', 'T-quadradas?', 'Dois planetas em oposição e um terceiro em quadratura com os dois. No desenho, forma um triângulo.', 'É um motor da vida: gera tensão, e também a força para crescer. O planeta do meio mostra por onde essa energia procura saída.'],
    nodos: ['☊', 'Nodos da Lua', 'Nodos? (?:Norte|Sul|da Lua)|Nodos', 'Os dois pontos onde o caminho da Lua cruza o caminho do Sol no céu. Não são planetas, são encruzilhadas.', 'O Nodo Sul guarda o que a alma já conhece bem. O Nodo Norte aponta para onde ela quer crescer, mesmo que no começo dê um pouco de medo.'],
    quiron: ['⚷', 'Quíron', 'Quíron', 'Um pequeno corpo celeste que gira entre Saturno e Urano. No mito, é o centauro sábio que curava a todos e tinha uma ferida que não fechava.', 'Mostra um lugar sensível em nós. Quando cuidamos dele com ternura, vira compaixão e capacidade de ajudar os outros.'],
    fortuna: ['⊗', 'Parte da Fortuna', 'Parte da Fortuna', 'Um ponto calculado pelos antigos a partir do Sol, da Lua e do Ascendente.', 'Indica onde corpo e alma se entendem, e a vida costuma correr com mais naturalidade e alegria.'],
    transito: ['↻', 'Trânsito', 'trânsitos?', 'A passagem dos planetas de hoje pelos pontos do seu mapa de nascimento.', 'É o clima da estação. O trânsito não decide por você; mostra o que está maduro para ser vivido agora.'],
    profeccao: ['⟳', 'Profecção', 'profecção', 'Uma técnica da astrologia antiga: a cada aniversário, o foco da vida avança uma casa do mapa. Em doze anos, dá a volta completa.', 'Ajuda a saber qual casa do seu mapa está com a luz acesa neste ano.'],
    senhor: ['♄', 'Senhor do ano', 'senhor do (?:seu )?ano', 'O planeta que cuida da casa ativada pelo seu aniversário, segundo a profecção.', 'É o seu guia do ano. O que acontece com ele no céu costuma ecoar com mais força na sua vida.'],
    eclipse: ['◐', 'Eclipse', 'eclipses?', 'O alinhamento do Sol, da Terra e da Lua. No eclipse solar, a Lua cobre o Sol; no lunar, a sombra da Terra cobre a Lua.', 'Marca viradas. O solar costuma abrir um começo; o lunar traz à luz algo que pede para ser concluído.'],
    rs: ['☉', 'Revolução Solar', 'Revolução Solar', 'O mapa do momento exato em que o Sol volta ao lugar onde estava quando você nasceu, perto de cada aniversário.', 'É o retrato do seu novo ano: o Sol renasce, e com ele uma parte de você.'],
    relocacao: ['⌖', 'Relocação', 'relocad[ao]s?|relocação', 'Refazer o mapa para outra cidade. Os planetas ficam nos mesmos signos, mas mudam de casa.', 'Cada lugar da Terra acende em nós uma casa diferente.'],
    sinastria: ['⚭', 'Sinastria', 'sinastria', 'A comparação entre os mapas de duas pessoas, para ver como os planetas de uma tocam os da outra.', 'Mostra o que cada um desperta no outro: o carinho, o espelho e também as lições.'],
    composto: ['◎', 'Mapa composto', 'mapa composto|(?:Sol|Lua|Ascendente|Vênus) compost[oa]|composto', 'Um só mapa, feito do ponto médio entre os planetas de duas pessoas.', 'É o retrato da própria relação, como se ela fosse um terceiro ser, com alma e propósito seus.'],
    domicilio: ['⌂', 'Domicílio', 'domicílio', 'Quando o planeta está no signo que ele mesmo rege. Está em casa.', 'A força age à vontade, do seu jeito mais puro. É um apoio natural com que você pode contar.'],
    exaltacao: ['▲', 'Exaltação', 'exaltação|exaltad[ao]', 'Quando o planeta está num signo que o recebe como convidado de honra.', 'A força se expressa no seu lado mais elevado. É um dom que pede para ser bem usado.'],
    exilio: ['◌', 'Exílio', 'em exílio|exílio', 'Quando o planeta está no signo oposto ao que ele rege. Está longe de casa.', 'Não é defeito. A força precisa aprender outro idioma, e disso nasce um jeito muito próprio de ser.'],
    queda: ['▽', 'Queda', 'em queda', 'Quando o planeta está no signo oposto ao da sua exaltação. Sente-se pouco reconhecido.', 'Não é azar. É uma força humilde, que amadurece com atenção e paciência.'],
    dignidade: ['♕', 'Dignidades', 'dignidades?', 'O quanto cada planeta se sente bem no signo em que está: em casa, honrado, longe ou pouco à vontade.', 'Mostra o que já flui em você e o que pede mais cuidado. Nenhuma posição é boa ou má em si.'],
    ritmo: ['✦', 'Cardinal, fixo e mutável', 'Cardina(?:l|is)|Fixo|Mutáve(?:l|is)', 'Os três ritmos dos signos. O cardinal começa, o fixo sustenta e o mutável adapta.', 'São como as fases de cada estação do ano: a chegada, o auge e a passagem. Todos temos os três, em doses diferentes.'],
    yin: ['☯', 'Yin e Yang', 'Yin|Yang', 'As duas correntes da vida. Yang é a que vai para fora e age; Yin é a que recolhe e recebe. Fogo e ar são Yang; terra e água são Yin.', 'Não têm a ver com ser homem ou mulher. Toda alma respira com as duas.'],
    temperamento: ['🜂', 'Temperamento', 'colérico|sanguíneo|melancólico|fleumático', 'Os antigos descreviam quatro naturezas, ligadas aos elementos: colérico (fogo), sanguíneo (ar), melancólico (terra) e fleumático (água).', 'É a matéria-prima com que a alma trabalha. Conhecê-la ajuda a viver no próprio ritmo.'],
    sombra: ['☾', 'Sombra', 'a sombra|da sombra', 'Para Carl Jung, é a parte de nós que ficou no escuro: o que não quisemos ou não pudemos ver.', 'Não é só o que é difícil. Na sombra também dormem talentos, à espera de serem reconhecidos.'],
    retrogrado: ['℞', 'Retrógrado', 'retrógrad[ao]s?', 'Quando, visto da Terra, o planeta parece andar para trás no céu. É um efeito de perspectiva.', 'A força se volta para dentro: revê, repensa e amadurece antes de se mostrar.'],
    cartanoturna: ['☽', 'Carta diurna ou noturna', '(?:carta|mapa é) (?:diurn|noturn)[ao]', 'Diurna, se o Sol estava acima do horizonte no nascimento; noturna, se estava abaixo.', 'Os antigos diziam que o Sol guia quem nasce de dia, e a Lua, quem nasce de noite.']
  };
  const ids = Object.keys(T);
  /* Os mais longos primeiro, para "Parte da Fortuna" ou "senhor do ano" não serem partidos. */
  const alts = ids.flatMap(id => T[id][2].split(/\|(?![^(]*\))/).map(p => [id, p])).sort((a, b) => b[1].length - a[1].length);
  /* Siglas e nomes próprios valem só com maiúscula; o resto aceita maiúscula no começo da frase. */
  const RX = new RegExp('(?<![\\p{L}\\d-])(?:' + alts.map(([, p]) => '(' + p.replace(/^[a-zà-ú]/, c => `[${c}${c.toUpperCase()}]`) + ')').join('|') + ')(?![\\p{L}\\d-])', 'gu');
  const SKIP = '.g, .qg, [aria-hidden=true], h1, h2, button, a, summary, svg, select, label, input, .gl, .gl-dica, [data-k], [role=button], .dock, .leitor, .ouvir-dica, .wheelbox, .ch-pick, .acc-next, .endbar';

  function marcarParte(parte, onde) {
    const feitos = new Set([...parte.querySelectorAll('.gl')].map(e => e.dataset.gl));
    const w = document.createTreeWalker(onde || parte, NodeFilter.SHOW_TEXT), nos = [];
    while (w.nextNode()) if (w.currentNode.data.trim() && !w.currentNode.parentElement.closest(SKIP)) nos.push(w.currentNode);
    for (const no of nos) {
      const s = no.data, frag = document.createDocumentFragment(); let fim = 0;
      for (const m of s.matchAll(RX)) {
        const id = alts[m.slice(1).findIndex(x => x !== undefined)][0];
        if (feitos.has(id)) continue; feitos.add(id);
        const b = document.createElement('span');
        b.className = 'gl'; b.dataset.gl = id; b.tabIndex = 0; b.textContent = m[0];
        b.setAttribute('role', 'button'); b.setAttribute('aria-haspopup', 'dialog');
        frag.append(s.slice(fim, m.index), b); fim = m.index + m[0].length;
      }
      if (fim) { frag.append(s.slice(fim)); no.replaceWith(frag); }
    }
  }

  const verTodas = '<button type="button" class="linkb gl-todas" data-gl-lista>Ver todas as palavras</button>';
  function verbete(id) {
    const [g, t, , oque, alma] = T[id];
    return `<div class="gl-v"><span class="g" aria-hidden="true">${g}&#xFE0E;</span><h3 id="info-h">${t}</h3><p>${oque}</p><p class="gl-alma">${alma}</p>${verTodas}</div>`;
  }
  const palavras = () => `<div class="gl-l">${[...ids].sort((a, b) => T[a][1].localeCompare(T[b][1], 'pt-BR')).map(id => `<button type="button" data-gl="${id}">${T[id][1]}</button>`).join('')}</div>`;
  const lista = () => `<div class="gl-v"><h3 id="info-h">Glossário</h3><p>Toque numa palavra para ver o que ela quer dizer.</p>${palavras()}</div>`;

  let abrir = null;
  function mostrar(id) {
    if (root.LapisMedida) root.LapisMedida.track('glossario', { termo: id });
    abrir(verbete(id));
  }
  /* Na página inicial: a seção com todas as palavras e o link do rodapé. abrirInfo: a janela de explicação do site. */
  function iniciar(abrirInfo) {
    abrir = abrirInfo;
    const sec = document.querySelector('#glossario'), d = sec.querySelector('details');
    d.insertAdjacentHTML('beforeend', palavras());
    d.addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b) mostrar(b.dataset.gl); });
    document.querySelector('#info-body').addEventListener('click', e => {
      if (e.target.closest('[data-gl-lista]')) abrir(lista());
      else { const b = e.target.closest('[data-gl]'); if (b) mostrar(b.dataset.gl); }
    });
    /* Dentro de uma leitura a seção está escondida: abre a lista na janela, sem sair da leitura. */
    document.querySelector('#gl-rodape').addEventListener('click', e => {
      if (sec.offsetParent) d.open = true; else { e.preventDefault(); abrir(lista()); }
    });
  }
  /* rel: a leitura. */
  function attach(rel) {
    for (const p of rel.querySelectorAll(':scope > header, :scope > .summary, details.acc > section')) marcarParte(p);
    const alvo = rel.querySelector('details.acc > section .in') || rel.querySelector('details.acc > section');
    if (alvo && rel.querySelector('.gl')) alvo.insertAdjacentHTML('afterbegin', '<div class="gl-dica">Toque nas palavras com <span>pontinhos</span> para ver o que querem dizer. <button type="button" class="linkb" data-gl-lista>Ver o glossário</button></div>');
    if (rel._gl) return; rel._gl = true;
    /* Na fase de captura, para o toque na palavra não disparar também a leitura em voz alta do parágrafo. */
    rel.addEventListener('click', e => {
      const b = e.target.closest('.gl'), l = e.target.closest('[data-gl-lista]'); if (!b && !l) return;
      e.stopPropagation(); if (b) mostrar(b.dataset.gl); else abrir(lista());
    }, true);
    rel.addEventListener('keydown', e => {
      const b = e.target.closest('.gl'); if (!b || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); mostrar(b.dataset.gl);
    });
  }
  /* Trecho refeito depois de a leitura estar pronta (troca de cidade). */
  function atualizar(el) { const p = el && el.closest('details.acc > section'); if (p) marcarParte(p, el); }

  /* Só leitura: os verbetes para a busca do site. */
  const busca = () => ids.map(id => ({ id, glifo: T[id][0], titulo: T[id][1], texto: [T[id][3], T[id][4]] }));

  root.LapisGlossario = { iniciar, attach, atualizar, busca };
})(window);
