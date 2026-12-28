/* Lápis — textos do relatório "Onde o Sol renasce". Linha: astrologia psicológica e esotérica. */
(function (root) {
  const T = {};

  /* O Sol da Revolução em cada casa: o tema central do ano. */
  T.solCasa = [null,
    { tema: 'Um ano de recomeço pessoal', texto: 'O Sol nasce junto com você. É um ano de colocar o próprio corpo e a própria vontade no centro, o que pede cuidado com a vitalidade e com o excesso de esforço. A alma aprende a começar sem esperar que alguém dê a permissão.', semente: 'Eu me apresento ao mundo como sou.' },
    { tema: 'Um ano de construir segurança', texto: 'O ano gira em torno do que você tem e do que você vale. Dinheiro, talentos e recursos pedem atenção e estrutura. A alma aprende que segurança verdadeira nasce de reconhecer o próprio valor, não só de acumular.', semente: 'Meu valor é a terra onde planto.' },
    { tema: 'Um ano de palavra e aprendizado', texto: 'Estudos, escrita, conversas e pequenas viagens ganham força. Irmãos, vizinhos e o cotidiano trazem mensagens. É um ano para nomear o que você sente e pensa, e descobrir que a palavra também cria realidade.', semente: 'O que eu nomeio, eu compreendo.' },
    { tema: 'Um ano de raízes', texto: 'A casa, a família e a história de origem pedem presença. Pode haver mudança de lar, reforma ou reencontro com os antepassados. Na leitura de Jung, é tempo de olhar para a infância e cuidar das memórias que ainda pesam na vida adulta.', semente: 'Minhas raízes me sustentam para eu crescer.' },
    { tema: 'Um ano de criar e amar', texto: 'Amor, prazer, filhos e criatividade ocupam o centro. O coração quer se expressar e ser visto. É um ano para brincar com seriedade, criar algo seu e lembrar que a alegria também é um caminho espiritual.', semente: 'Meu coração cria quando se permite brincar.' },
    { tema: 'Um ano de ajustar a rotina', texto: 'Trabalho diário, saúde e hábitos estão em foco. O corpo cobra coerência entre o que você pensa e o que você faz. O cansaço, quando vem, avisa que o cuidado precisa incluir você. Vivido assim, é um ano de purificação e de serviço consciente.', semente: 'Cada gesto do dia é uma oferenda.' },
    { tema: 'Um ano de encontros', texto: 'O outro vira espelho. Casamento, sociedade, parcerias e também conflitos abertos revelam quem você é. Liz Greene lembra que atraímos no outro aquilo que ainda não reconhecemos em nós. É um ano de relação, e por isso de autoconhecimento.', semente: 'No encontro com o outro, eu me encontro.' },
    { tema: 'Um ano de transformação profunda', texto: 'Crises, heranças, sexualidade e finanças compartilhadas pedem coragem. Algo precisa morrer para que outra coisa nasça. É um ano intenso, menos confortável, que guarda a força da regeneração para quem aceita olhar o que estava escondido.', semente: 'Eu deixo morrer o que já cumpriu seu tempo.' },
    { tema: 'Um ano de horizonte', texto: 'Viagens longas, estudos superiores, filosofia e fé abrem a visão. É um ano para buscar sentido, sair do conhecido e escutar mestres. A alma quer ampliar o mapa do mundo e encontrar uma verdade que seja sua.', semente: 'Eu caminho em direção ao sentido.' },
    { tema: 'Um ano de realização', texto: 'O que amadureceu por dentro pede para ser posto no mundo. Carreira, vocação e lugar no mundo ganham luz e reconhecimento. É um ano para assumir publicamente aquilo que você veio fazer, com a responsabilidade que a visibilidade traz.', semente: 'Eu ocupo meu lugar no mundo com inteireza.' },
    { tema: 'Um ano de pertencimento', texto: 'Amigos, grupos e projetos de futuro florescem. Sonhos que são de muitos ganham corpo, e os amigos mostram o que você ainda não via em si. É um ano para descobrir sua tribo e colocar seus dons a serviço de algo maior que você.', semente: 'Juntos, meus sonhos ganham asas.' },
    { tema: 'Um ano de recolhimento', texto: 'É um ano mais interior, de fechamento de ciclo, retiro e trabalho espiritual. A casa 12 pode ser prisão ou retiro: quem se recolhe por escolha volta com algo para dar. Muita coisa se prepara sem fazer barulho.', semente: 'No silêncio, eu me preparo para renascer.' }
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
    jupiter: { titulo: 'o grande presente', conj: 'Júpiter traz crescimento, confiança e portas que se abrem', harm: 'Júpiter traz boas chances e convida a confiar', tens: 'Júpiter expande, mas pede medida para o excesso não virar desperdício' },
    saturno: { titulo: 'o mestre', conj: 'Saturno pede maturidade e dá forma ao que era vago', harm: 'Saturno ajuda a construir algo sólido com paciência', tens: 'Saturno testa o que está frágil e cobra responsabilidade' },
    urano: { titulo: 'o despertar', conj: 'Urano traz mudanças rápidas e solta o que estava preso', harm: 'Urano traz ideias novas e mudanças que fluem bem', tens: 'Urano pede mais liberdade, e convém mudar sem quebrar tudo' },
    netuno: { titulo: 'o véu', conj: 'Netuno aumenta a sua sensibilidade e o seu lado espiritual', harm: 'Netuno inspira a imaginação, a arte e a compaixão', tens: 'Netuno pode confundir e pede discernimento entre sonho e ilusão' },
    plutao: { titulo: 'a metamorfose', conj: 'Plutão muda algo por completo e devolve uma força esquecida', harm: 'Plutão dá força para recomeçar', tens: 'Plutão mostra o que estava escondido e pede que algo termine' },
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
    fogo: 'Como o seu Sol está num signo de fogo, você começa o ano com entusiasmo. Escolha bem onde pôr essa força, para não gastar tudo nos primeiros meses.',
    terra: 'Como o seu Sol está num signo de terra, você vai medir o ano pelo que conseguiu fazer. Inclua nessa conta o descanso e o tempo para a vida interior.',
    ar: 'Como o seu Sol está num signo de ar, o ano passa por ideias, encontros e conversas. Lembre de perguntar também o que você está sentindo.',
    agua: 'Como o seu Sol está num signo de água, você vai sentir o ano com força, o seu e o dos outros. Guarde um tempo a sós para saber o que é de quem.'
  };

  /* "O que a alma pede neste ano": o Ascendente do ano e o seu regente esotérico (Alice Bailey), na casa onde ele cai. */
  T.chave = [
    'Neste ano a alma pede <b>coragem com um motivo</b>. Antes de agir, vale parar um pouco e perguntar por quê.',
    'Neste ano a alma pede <b>clareza no que você deseja</b>. Querer não é errado: só olhe o que existe por trás de cada vontade.',
    'Neste ano a alma pede <b>paz entre a cabeça e o coração</b>. Uma explica, o outro sente, e nenhum precisa ganhar.',
    'Neste ano a alma pede <b>um cuidado maior</b>, que inclua também quem não é da família.',
    'Neste ano a alma pede <b>que você faça com o coração, mesmo sem plateia</b>. O valor é o mesmo quando ninguém está olhando.',
    'Neste ano a alma pede <b>paciência com o que cresce devagar</b>. Há coisas importantes acontecendo no meio das tarefas simples.',
    'Neste ano a alma pede <b>uma escolha justa</b>. Equilíbrio não é ficar em cima do muro: é decidir sem precisar ferir o outro lado.',
    'Neste ano a alma pede <b>uma vitória sobre si</b>, sem dureza. A força que você usa para se defender também serve para mudar.',
    'Neste ano a alma pede <b>um objetivo só</b>. Muita coisa vai parecer interessante, e uma delas é a que importa.',
    'Neste ano a alma pede <b>um motivo para tanto esforço</b>. Chegar é bom, e é melhor ainda quando ajuda mais alguém.',
    'Neste ano a alma pede <b>que você divida o que sabe</b>. Uma ideia guardada não ajuda ninguém.',
    'Neste ano a alma pede <b>entrega com os pés no chão</b>. Sentir com o outro é o seu dom, e voltar para si também faz parte.'
  ];
  T.chaveSala = [null,
    'na casa 1, a da presença: comece por ser você, sem esconder nada', 'na casa 2, a do valor: comece por separar o que você tem do que você é', 'na casa 3, a da palavra: comece por uma conversa verdadeira',
    'na casa 4, a das raízes: comece por uma conversa com a família ou por cuidar da sua casa', 'na casa 5, a da criação: comece pelo que faz o seu coração brincar', 'na casa 6, a do serviço: comece pelo gesto que você repete todos os dias',
    'na casa 7, a do encontro: comece por olhar de verdade quem está à sua frente', 'na casa 8, a das transformações: comece por soltar o que já terminou', 'na casa 9, a da busca de sentido: comece por perguntar para quê',
    'na casa 10, a da obra no mundo: comece por lembrar a quem o seu trabalho serve', 'na casa 11, a dos ideais: comece por quem sonha o mesmo sonho', 'na casa 12, a do silêncio: comece por alguns minutos sem explicar nada'
  ];

  if (typeof module !== 'undefined') module.exports = T; else root.LapisTextosRS = T;
})(typeof window !== 'undefined' ? window : globalThis);
