/* Lápis — textos do relatório "Onde o Sol renasce". Linha: astrologia psicológica e esotérica. */
(function (root) {
  const T = {};

  /* O Sol da Revolução em cada casa: o tema central do ano. */
  T.solCasa = [null,
    { tema: 'Um ano de recomeço pessoal', texto: 'O Sol nasce junto com você. É um ano de colocar o próprio corpo e a própria vontade no centro, o que pede cuidado com a vitalidade e com o excesso de esforço. A tradição prefere evitar esta posição quando há escolha, porque tudo passa a depender só de você.', semente: 'Eu me apresento ao mundo como sou.' },
    { tema: 'Um ano de construir segurança', texto: 'O ano gira em torno do que você tem e do que você vale. Dinheiro, talentos e recursos pedem atenção e estrutura. A alma aprende que segurança verdadeira nasce de reconhecer o próprio valor, não só de acumular.', semente: 'Meu valor é a terra onde planto.' },
    { tema: 'Um ano de palavra e aprendizado', texto: 'Estudos, escrita, conversas e pequenas viagens ganham força. Irmãos, vizinhos e o cotidiano trazem mensagens. É um ano para nomear o que você sente e pensa, e descobrir que a palavra também cria realidade.', semente: 'O que eu nomeio, eu compreendo.' },
    { tema: 'Um ano de raízes', texto: 'A casa, a família e a história de origem pedem presença. Pode haver mudança de lar, reforma ou reencontro com os antepassados. Na leitura de Jung, é tempo de descer ao porão da psique e cuidar das memórias que sustentam a vida adulta.', semente: 'Minhas raízes me sustentam para eu crescer.' },
    { tema: 'Um ano de criar e amar', texto: 'Amor, prazer, filhos e criatividade ocupam o centro. O coração quer se expressar e ser visto. É um ano para brincar com seriedade, criar algo seu e lembrar que a alegria também é um caminho espiritual.', semente: 'Meu coração cria quando se permite brincar.' },
    { tema: 'Um ano de ajustar a rotina', texto: 'Trabalho diário, saúde e hábitos estão em foco. O corpo cobra coerência entre o que você pensa e o que você faz. A tradição pede cautela com esta posição, porque tende a trazer cansaço. Bem vivida, vira um ano de purificação e de serviço consciente.', semente: 'Cada gesto do dia é uma oferenda.' },
    { tema: 'Um ano de encontros', texto: 'O outro vira espelho. Casamento, sociedade, parcerias e também conflitos abertos revelam quem você é. Liz Greene lembra que atraímos no outro aquilo que ainda não reconhecemos em nós. É um ano de relação, e por isso de autoconhecimento.', semente: 'No encontro com o outro, eu me encontro.' },
    { tema: 'Um ano de transformação profunda', texto: 'Crises, heranças, sexualidade e finanças compartilhadas pedem coragem. Algo precisa morrer para que outra coisa nasça. É um ano intenso, menos confortável, que guarda a força da regeneração para quem aceita olhar o que estava escondido.', semente: 'Eu deixo morrer o que já cumpriu seu tempo.' },
    { tema: 'Um ano de horizonte', texto: 'Viagens longas, estudos superiores, filosofia e fé abrem a visão. É um ano para buscar sentido, sair do conhecido e escutar mestres. A alma quer ampliar o mapa do mundo e encontrar uma verdade que seja sua.', semente: 'Eu caminho em direção ao sentido.' },
    { tema: 'Um ano de realização', texto: 'O Sol no alto do mapa é a posição mais desejada da Revolução Solar. Carreira, vocação e lugar no mundo ganham luz e reconhecimento. É um ano para assumir publicamente aquilo que você veio fazer, com a responsabilidade que a visibilidade traz.', semente: 'Eu ocupo meu lugar no mundo com inteireza.' },
    { tema: 'Um ano de pertencimento', texto: 'Amigos, grupos e projetos de futuro florescem. Pessoas certas aparecem e sonhos coletivos ganham corpo. É um ano para descobrir sua tribo e colocar seus dons a serviço de algo maior que você.', semente: 'Juntos, meus sonhos ganham asas.' },
    { tema: 'Um ano de recolhimento', texto: 'O Sol se esconde no bastidor do mapa. É um ano mais interior, de fechamento de ciclo, retiro e trabalho espiritual. A tradição evita esta posição quando há escolha, porque pode trazer isolamento. Vivida com consciência, é uma gestação silenciosa.', semente: 'No silêncio, eu me preparo para renascer.' }
  ];

  /* O signo que nasce no Ascendente da Revolução: o tom do ano. */
  T.ascSigno = [
    'Áries no Ascendente dá ao ano um tom de iniciativa e coragem. Coisas começam rápido e pedem decisão.',
    'Touro no Ascendente dá ao ano um tom de calma, corpo e constância. O que for plantado devagar tende a durar.',
    'Gêmeos no Ascendente dá ao ano um tom curioso e movimentado, cheio de conversas, ideias e deslocamentos.',
    'Câncer no Ascendente dá ao ano um tom afetivo e protetor. As emoções e a família guiam as escolhas.',
    'Leão no Ascendente dá ao ano um tom luminoso e expressivo. É hora de aparecer e de criar com o coração.',
    'Virgem no Ascendente dá ao ano um tom de cuidado, método e aperfeiçoamento. Os detalhes fazem diferença.',
    'Libra no Ascendente dá ao ano um tom de harmonia e diplomacia. As relações e a beleza ganham peso.',
    'Escorpião no Ascendente dá ao ano um tom intenso e profundo. Nada fica na superfície.',
    'Sagitário no Ascendente dá ao ano um tom expansivo e otimista, com sede de horizonte e de sentido.',
    'Capricórnio no Ascendente dá ao ano um tom sério e construtivo. O esforço de hoje vira estrutura amanhã.',
    'Aquário no Ascendente dá ao ano um tom de liberdade e renovação. O inesperado traz ar novo.',
    'Peixes no Ascendente dá ao ano um tom sensível e intuitivo. Sonhos, arte e espiritualidade falam mais alto.'
  ];

  /* Trânsitos: o que cada planeta lento traz, conforme o tipo de aspecto. */
  T.transito = {
    jupiter: { titulo: 'o grande presente', conj: 'Júpiter traz crescimento, confiança e portas que se abrem', harm: 'Júpiter favorece com leveza, trazendo oportunidades sem esforço', tens: 'Júpiter expande, mas pede medida para o excesso não virar desperdício' },
    saturno: { titulo: 'o mestre', conj: 'Saturno pede maturidade e dá forma ao que era vago', harm: 'Saturno ajuda a construir algo sólido com paciência', tens: 'Saturno testa o que está frágil e cobra responsabilidade' },
    urano: { titulo: 'o despertar', conj: 'Urano chega como um raio, libertando o que estava preso', harm: 'Urano traz ideias novas e mudanças que fluem bem', tens: 'Urano agita a estrutura e pede liberdade sem ruptura cega' },
    netuno: { titulo: 'o véu', conj: 'Netuno dissolve fronteiras e abre a sensibilidade espiritual', harm: 'Netuno inspira a imaginação, a arte e a compaixão', tens: 'Netuno pode confundir e pede discernimento entre sonho e ilusão' },
    plutao: { titulo: 'a metamorfose', conj: 'Plutão transforma pela raiz e devolve um poder esquecido', harm: 'Plutão dá força para regenerar com profundidade', tens: 'Plutão expõe o que estava na sombra e pede que algo morra' },
    quiron: { titulo: 'a ferida que cura', conj: 'Quíron toca uma ferida antiga para que ela vire sabedoria', harm: 'Quíron facilita a cura e o ensinar pelo que foi vivido', tens: 'Quíron reabre uma dor conhecida, agora com a chance de curá-la' }
  };
  T.ponto = {
    sol: 'o seu Sol, a sua identidade e o seu propósito',
    lua: 'a sua Lua, o seu mundo emocional e a sua casa interior',
    mercurio: 'o seu Mercúrio, a sua mente e a sua palavra',
    venus: 'a sua Vênus, o seu jeito de amar e de dar valor',
    marte: 'o seu Marte, a sua coragem e o seu desejo',
    asc: 'o seu Ascendente, o seu corpo e o seu jeito de estar no mundo',
    mc: 'o seu Meio do Céu, a sua vocação e o seu caminho público'
  };
  T.aspNome = { conjuncao: 'sobre', oposicao: 'em oposição a', quadratura: 'em quadratura com', trigono: 'em trígono com', sextil: 'em sextil com' };
  T.aspGlifo = { conjuncao: '☌', oposicao: '☍', quadratura: '□', trigono: '△', sextil: '⚹' };

  /* Ritual para o instante do retorno, pelo elemento do Ascendente da Revolução. */
  T.ritual = {
    fogo: ['Acenda uma vela dourada alguns minutos antes do instante exato.', 'No minuto do retorno, diga em voz alta a intenção do seu ano, olhando a chama.', 'Deixe a vela queimar até o fim enquanto escreve três ações concretas para os próximos meses.'],
    terra: ['Separe uma pedra, uma semente ou um vaso de planta.', 'No minuto do retorno, segure a pedra ou plante a semente, nomeando o que você quer ver crescer.', 'Guarde a pedra num lugar visível ou cuide da planta ao longo do ano, como lembrança do compromisso.'],
    ar: ['Escreva num papel a frase-semente do seu ano.', 'No minuto do retorno, leia a frase em voz alta e respire fundo três vezes, devagar.', 'Leve o papel com você no primeiro dia do novo ano solar e releia sempre que precisar.'],
    agua: ['Prepare uma tigela com água limpa e, se quiser, pétalas de flor.', 'No minuto do retorno, toque a água e deixe ir, em silêncio, o que não precisa continuar.', 'Devolva a água à terra, a uma planta ou a um rio, agradecendo o ciclo que termina.']
  };
  T.elemento = ['fogo', 'terra', 'ar', 'agua', 'fogo', 'terra', 'ar', 'agua', 'fogo', 'terra', 'ar', 'agua'];

  /* Leitura da alma do ano, pelo elemento do signo onde está o Sol natal. */
  T.almaAno = {
    fogo: 'Para uma alma de fogo, o ano é sempre um convite a acender e a inspirar. Arroyo lembra que o fogo precisa de algo para queimar: escolha onde colocar o seu entusiasmo para que ele aqueça em vez de consumir.',
    terra: 'Para uma alma de terra, o ano é medido pelo que se torna concreto. Arroyo descreve a terra como a energia que dá forma: deixe que o espiritual também se encarne no corpo, no ofício e no tempo.',
    ar: 'Para uma alma de ar, o ano é feito de ideias, encontros e palavras. O desafio do ar é descer ao coração: deixe que o que você compreende também seja sentido e vivido.',
    agua: 'Para uma alma de água, o ano é atravessado pela sensibilidade. A água conhece os outros por dentro: o trabalho do ano é proteger essa porosidade sem fechar a fonte.'
  };

  /* "O que a alma pede neste ano": o Ascendente do ano e o seu regente esotérico (Alice Bailey), na casa onde ele cai. */
  T.chave = [
    'Neste ano a alma pede <b>uma coragem que saiba por quê</b>. O impulso é seu; a direção, deixe que venha de um lugar mais quieto.',
    'Neste ano a alma pede <b>um desejo mais limpo</b>. O que você quer não é errado, só precisa ser olhado até mostrar o que há por trás dele.',
    'Neste ano a alma pede <b>paz entre as suas duas vozes</b>. Uma explica, a outra sente, e nenhuma delas precisa vencer.',
    'Neste ano a alma pede <b>um colo maior</b>. O cuidado que você conhece bem quer alcançar também quem não é da família.',
    'Neste ano a alma pede <b>um coração que não precise de plateia</b>. O calor é o mesmo, com ou sem alguém olhando.',
    'Neste ano a alma pede <b>paciência com o que cresce devagar</b>. Há uma luz sendo guardada no que parece só tarefa.',
    'Neste ano a alma pede <b>o caminho do meio</b>, que não é ficar em cima do muro. É escolher sem precisar ferir o outro lado.',
    'Neste ano a alma pede <b>uma vitória sobre si</b>, sem dureza. A força que você usa para se defender também serve para se libertar.',
    'Neste ano a alma pede <b>um só alvo</b>. São muitos os horizontes, e um deles olha de volta para você.',
    'Neste ano a alma pede <b>que a subida tenha um motivo</b>. O alto da montanha é bonito, e fica mais bonito para quem volta com algo nas mãos.',
    'Neste ano a alma pede <b>que o que você sabe circule</b>. Uma ideia guardada é água parada; partilhada, mata a sede de alguém.',
    'Neste ano a alma pede <b>entrega com os pés no chão</b>. Sentir com o outro é o seu dom, e voltar para si também faz parte dele.'
  ];
  T.chaveSala = [null,
    'na casa 1, a da presença: comece por habitar por inteiro o que você já é', 'na casa 2, a do valor: comece por separar o que você tem do que você é', 'na casa 3, a da palavra: comece por uma conversa verdadeira',
    'na casa 4, a das raízes: comece pela casa que você leva por dentro', 'na casa 5, a da criação: comece pelo que faz o seu coração brincar', 'na casa 6, a do serviço: comece pelo gesto que você repete todos os dias',
    'na casa 7, a do encontro: comece por olhar de verdade quem está à sua frente', 'na casa 8, a das transformações: comece por abrir a mão do que já terminou', 'na casa 9, a da busca de sentido: comece por perguntar para quê',
    'na casa 10, a da obra no mundo: comece por lembrar a quem o seu trabalho serve', 'na casa 11, a dos ideais: comece por quem sonha o mesmo sonho', 'na casa 12, a do silêncio: comece por alguns minutos sem explicar nada'
  ];

  if (typeof module !== 'undefined') module.exports = T; else root.LapisTextosRS = T;
})(typeof window !== 'undefined' ? window : globalThis);
