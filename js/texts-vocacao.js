/* Lápis — textos do relatório Vocação da Alma. */
(function (root) {
  const T = {};

  T.intro = 'Vocação vem do latim vocare, chamar. Não é só o que você faz para viver: é <b>aquilo que a vida chama você a ser e a oferecer</b>. No mapa:';
  T.introPontos = [['O chamado', 'aparece no alto do céu (no Meio do Céu e na casa 10).'], ['O trabalho de cada dia', 'mora na casa 6.'], ['Os talentos e o valor que você dá a eles', 'moram na casa 2.']];
  T.introFim = 'E por trás de tudo está a pergunta que Alice Bailey fazia: <b>a que serviço a alma veio?</b>';

  /* Campos de trabalho por signo (para MC, Sol e regente do MC). */
  T.campos = [
    ['empreender e liderar', 'esporte e movimento', 'cirurgia, emergência e resgate', 'começar projetos e negócios'],
    ['finanças e patrimônio', 'gastronomia, agricultura e natureza', 'arte, música e design', 'construção, artesanato e beleza'],
    ['comunicação e jornalismo', 'ensino e escrita', 'comércio e vendas', 'tecnologia, redes e tradução'],
    ['cuidado e acolhimento', 'educação infantil e família', 'nutrição, hotelaria e casa', 'história, memória e patrimônio'],
    ['artes cênicas e criação', 'direção e liderança visível', 'trabalho com crianças e juventude', 'moda, entretenimento e cultura'],
    ['saúde e terapias', 'análise, pesquisa e organização', 'serviço, qualidade e ofícios minuciosos', 'nutrição, ecologia e cuidado com o corpo'],
    ['direito, mediação e diplomacia', 'arte, estética e design', 'relações públicas e parcerias', 'aconselhamento e consultoria'],
    ['psicologia e psicanálise', 'investigação e pesquisa', 'finanças, heranças e crises', 'medicina, cura e transformação'],
    ['ensino superior e filosofia', 'viagens, turismo e culturas', 'direito, ética e espiritualidade', 'editoras e grandes ideias'],
    ['gestão e administração', 'política e instituições', 'engenharia e arquitetura', 'carreiras de longo prazo e autoridade'],
    ['tecnologia e inovação', 'ciência e pesquisa de ponta', 'causas sociais e coletivos', 'astrologia e saberes de vanguarda'],
    ['artes, música e cinema', 'terapias, cura e espiritualidade', 'trabalho social e voluntariado', 'oceano, fotografia e imaginação']
  ];

  /* Regente do Meio do Céu nas casas. */
  T.regCasa = [null,
    'O regente do seu Meio do Céu está na casa 1: a vocação passa pela sua própria pessoa. Você é a sua obra; o seu jeito de ser é o seu cartão de visita.',
    'O regente do seu Meio do Céu está na casa 2: a vocação se realiza ao dar forma e valor aos seus talentos, e o trabalho tende a ter ligação direta com recursos e dinheiro.',
    'O regente do seu Meio do Céu está na casa 3: a vocação passa pela palavra, pelo ensino, pela troca e pelo movimento.',
    'O regente do seu Meio do Céu está na casa 4: a vocação tem raiz na casa, na família ou na origem. Trabalhar em casa ou com o que é seu pode ser o caminho.',
    'O regente do seu Meio do Céu está na casa 5: a vocação pede criação, alegria e expressão pessoal. Trabalho sem coração não serve.',
    'O regente do seu Meio do Céu está na casa 6: a vocação se cumpre no serviço, no ofício bem feito e na arte do cuidado diário.',
    'O regente do seu Meio do Céu está na casa 7: a vocação acontece com o outro: sociedades, clientes, parcerias e atendimento.',
    'O regente do seu Meio do Céu está na casa 8: a vocação mexe com o que é profundo: crises, recursos alheios, psicologia e transformação.',
    'O regente do seu Meio do Céu está na casa 9: a vocação pede horizonte: ensinar, viajar, publicar, buscar sentido.',
    'O regente do seu Meio do Céu está na própria casa 10: a vocação é forte e clara, e pede visibilidade e responsabilidade pública.',
    'O regente do seu Meio do Céu está na casa 11: a vocação se cumpre em grupo, em redes e em projetos que servem ao futuro coletivo.',
    'O regente do seu Meio do Céu está na casa 12: a vocação tem algo de oculto ou espiritual. Hospitais, retiros, arte silenciosa e serviço aos que sofrem.'
  ];

  /* Planetas na casa 10. */
  T.na10 = {
    sol: 'O Sol na casa 10 pede que você brilhe em público: a carreira é parte da sua identidade.',
    lua: 'A Lua na casa 10 traz uma vocação de cuidado e contato com o público, e uma carreira que muda por fases.',
    mercurio: 'Mercúrio na casa 10 faz da palavra e da inteligência o seu instrumento de trabalho.',
    venus: 'Vênus na casa 10 traz graça, diplomacia e talento para a beleza no trabalho.',
    marte: 'Marte na casa 10 dá ambição e coragem: você precisa conquistar o seu lugar com as próprias mãos.',
    jupiter: 'Júpiter na casa 10 abre portas e traz reconhecimento: a vocação tem a ver com ensinar, orientar e ampliar.',
    saturno: 'Saturno na casa 10 constrói devagar uma autoridade sólida. O sucesso vem com o tempo, e dura.',
    urano: 'Urano na casa 10 pede uma carreira livre e original. Mudanças de rumo fazem parte do caminho.',
    netuno: 'Netuno na casa 10 traz uma vocação de inspiração, arte ou serviço espiritual. O cuidado é não se perder em ilusões.',
    plutao: 'Plutão na casa 10 dá força de transformação e poder. A vocação passa por crises que renovam.',
    quiron: 'Quíron na casa 10 transforma uma ferida ligada ao reconhecimento em vocação de cura e ensino.',
    nodoNorte: 'O Nodo Norte na casa 10 diz que a alma veio para assumir um lugar no mundo, com responsabilidade.'
  };

  /* Elemento dominante: o modo de trabalhar. */
  T.modo = {
    fogo: 'Com fogo forte, você trabalha por entusiasmo. Precisa de desafio, autonomia e sentido; a rotina sem propósito apaga a sua chama.',
    terra: 'Com terra forte, você trabalha por construção. Precisa de resultados concretos, método e tempo para fazer bem feito.',
    ar: 'Com ar forte, você trabalha por ideias e contatos. Precisa de troca, variedade e espaço para pensar e comunicar.',
    agua: 'Com água forte, você trabalha por vínculo. Precisa sentir que o que faz cuida de alguém e tem alma.'
  };

  /* Signo na cúspide da casa 6: o trabalho de cada dia. */
  T.casa6 = [
    'Com a cúspide da casa 6 em Áries, o dia a dia pede ritmo rápido, iniciativa e tarefas que tenham começo e fim.',
    'Com a cúspide da casa 6 em Touro, o dia a dia pede constância, conforto e tempo: você rende melhor sem pressa.',
    'Com a cúspide da casa 6 em Gêmeos, o dia a dia pede variedade, conversa e várias tarefas ao mesmo tempo.',
    'Com a cúspide da casa 6 em Câncer, o dia a dia pede um ambiente acolhedor, quase familiar, para render.',
    'Com a cúspide da casa 6 em Leão, o dia a dia pede reconhecimento e espaço para pôr o seu toque pessoal no que faz.',
    'Com a cúspide da casa 6 em Virgem, o ofício é um caminho de aperfeiçoamento: método, cuidado e utilidade.',
    'Com a cúspide da casa 6 em Libra, o dia a dia pede harmonia, beleza no ambiente e trabalho em parceria.',
    'Com a cúspide da casa 6 em Escorpião, o dia a dia pede profundidade e foco total; tarefas superficiais cansam.',
    'Com a cúspide da casa 6 em Sagitário, o dia a dia pede liberdade, movimento e um sentido maior para cada tarefa.',
    'Com a cúspide da casa 6 em Capricórnio, o dia a dia pede estrutura, metas claras e responsabilidade.',
    'Com a cúspide da casa 6 em Aquário, o dia a dia pede autonomia, horários flexíveis e espaço para inovar.',
    'Com a cúspide da casa 6 em Peixes, o dia a dia pede um trabalho com alma, sensível, e pausas para recarregar.'
  ];

  /* Signo na cúspide da casa 2: talentos e dinheiro, pelo elemento. */
  T.casa2 = {
    fogo: 'O dinheiro vem pela iniciativa e pela coragem de se lançar. O seu talento maior é inspirar.',
    terra: 'O dinheiro vem pelo trabalho paciente e pelo que é concreto. O seu talento maior é construir valor que dura.',
    ar: 'O dinheiro vem pelas ideias, pela palavra e pelas conexões. O seu talento maior é ligar pessoas e saberes.',
    agua: 'O dinheiro vem pelo cuidado, pela intuição e pela confiança. O seu talento maior é perceber o que o outro precisa.'
  };

  T.ondeIntro = 'O mesmo céu do seu nascimento, visto de outra cidade, muda de lugar nas casas. Na relocação, procuramos as cidades onde os planetas de sucesso e de sentido ficam no alto do céu, perto do Meio do Céu ou dentro da casa 10: ali o seu trabalho tende a ser mais visto. Quando um deles fica no Ascendente, é a sua presença que ganha força.';
  T.ondePl = { sol: 'o Sol, o brilho próprio', jupiter: 'Júpiter, a expansão', venus: 'Vênus, o talento e o prazer', mercurio: 'Mercúrio, a palavra', lua: 'a Lua, o público', saturno: 'Saturno, a autoridade', marte: 'Marte, a força de conquista' };
  T.quandoIntro = 'O tempo da vocação também tem estações. Júpiter abre as portas, Saturno consolida, Urano muda o rumo. Estes são os momentos dos próximos cinco anos em que o céu toca o seu Meio do Céu, o regente dele e o seu Sol.';
  T.quando = {
    jupiter: { harm: 'janela de oportunidade', tens: 'crescimento com excesso', conj: 'grande abertura de portas' },
    saturno: { harm: 'consolidação e reconhecimento', tens: 'prova e ajuste de rumo', conj: 'colheita do esforço e nova responsabilidade' },
    urano: { harm: 'mudança bem-vinda', tens: 'virada de carreira', conj: 'despertar vocacional' },
    netuno: { harm: 'inspiração no trabalho', tens: 'névoa: não decida às pressas', conj: 'chamado espiritual ou artístico' },
    plutao: { harm: 'poder de regeneração', tens: 'morte e renascimento profissional', conj: 'transformação profunda da vocação' }
  };
  /* "A quem o seu trabalho serve": o Ascendente é a chave da alma, e o seu regente esotérico (Alice Bailey) mostra por onde ela trabalha.
     guia: [planeta, como aparece no texto]. */
  T.guia = [['mercurio', 'Mercúrio'], ['vulcano', 'Vulcano, que caminha junto do Sol'], ['venus', 'Vênus'], ['netuno', 'Netuno'], ['sol', 'o próprio Sol'], ['lua', 'a Lua'], ['urano', 'Urano'], ['marte', 'Marte'], ['terra', 'a Terra, o ponto oposto ao Sol'], ['saturno', 'Saturno'], ['jupiter', 'Júpiter'], ['plutao', 'Plutão']];
  T.serve = [
    'O seu trabalho serve <b>a quem ainda não se atreveu</b>. Você abre a trilha, e o que a alma pede é que a coragem venha de uma ideia clara, para que outros possam passar depois.',
    'O seu trabalho serve <b>a quem precisa ver para crer</b>. Você dá corpo ao que era só valor ou beleza, e o que a alma pede é que a matéria, nas suas mãos, deixe passar luz.',
    'O seu trabalho serve <b>a quem está separado</b>: duas pessoas, duas ideias, dois mundos. Você é ponte, e o que a alma pede é que a palavra una em vez de apenas circular.',
    'O seu trabalho serve <b>a quem está sem abrigo</b>, por fora ou por dentro. Você sabe acolher, e o que a alma pede é que esse colo se alargue para além dos seus.',
    'O seu trabalho serve <b>a quem esqueceu a própria luz</b>. Você aquece, e o que a alma pede é que o seu brilho acenda o dos outros, em vez de pedir que olhem para ele.',
    'O seu trabalho serve <b>ao que está nascendo e ainda é frágil</b>. Você cuida do detalhe, e o que a alma pede é lembrar que, por trás da tarefa, há uma vida sendo guardada.',
    'O seu trabalho serve <b>a quem perdeu a medida do outro</b>. Você escuta os dois lados, e o que a alma pede é uma justiça que liberte, e não só uma paz que agrade.',
    'O seu trabalho serve <b>a quem atravessa o escuro</b>. Você não se assusta com o fundo, e o que a alma pede é que essa força, já vencida em você, ajude outros a sair de lá.',
    'O seu trabalho serve <b>a quem perdeu o rumo</b>. Você enxerga longe, e o que a alma pede é que a visão desça ao chão e vire caminho para os pés de alguém.',
    'O seu trabalho serve <b>a quem precisa de um chão firme</b>. Você sabe subir, e o que a alma pede é que, lá do alto, você se lembre do vale e volte com o que viu.',
    'O seu trabalho serve <b>a muitos, inclusive a quem você nunca vai conhecer</b>. Você pensa no conjunto, e o que a alma pede é que a ideia chegue como água, a quem tem sede.',
    'O seu trabalho serve <b>a quem sofre sem saber dizer</b>. Você sente com o outro, e o que a alma pede é que a compaixão tenha margem, para curar sem se afogar.'
  ];
  T.serveSala = [null,
    'a da presença: antes de qualquer tarefa, o que serve é o modo como você está inteiro diante de alguém',
    'a do valor: o que você tem e sabe fazer está nas suas mãos para circular, e não para provar quanto você vale',
    'a da palavra: uma conversa, uma aula, um texto simples podem carregar mais alma do que um grande projeto',
    'a das raízes: a obra de fora só se sustenta quando a casa de dentro está habitada',
    'a da criação: o que você faz com alegria verdadeira serve mais do que aquilo que faz para ser visto',
    'a do serviço: o sagrado se esconde no gesto repetido, no cuidado com o corpo e no ofício bem feito',
    'a do encontro: é diante de alguém, um de cada vez, que o seu trabalho encontra o seu motivo',
    'a da entrega: o seu ofício toca o que termina e recomeça, e pede que você também saiba soltar',
    'a da busca de sentido: o que você faz precisa responder a um para quê, e ajudar outros a fazerem a mesma pergunta',
    'a da obra no mundo: a responsabilidade diante de todos é, para você, o próprio caminho espiritual',
    'a dos ideais: a sua obra cresce entre companheiros, a serviço de algo que não é de ninguém',
    'a do silêncio: uma parte do seu serviço ninguém vê, e talvez seja a mais importante'
  ];
  T.transformar = 'Para Bailey, a vocação da alma não é um cargo, é uma qualidade de serviço. Ela aparece quando o que você faz bem (os talentos), o que o mundo precisa (o Meio do Céu) e o que a alma veio aprender (o Nodo Norte) se encontram.';
  T.perguntas = [
    'O que eu faço que me faz perder a noção do tempo?',
    'Que dor do mundo me toca tanto que eu gostaria de ajudar a curar?',
    'Se o dinheiro não fosse problema, o que eu estaria fazendo daqui a cinco anos?',
    'Que primeiro passo pequeno eu posso dar neste mês?'
  ];
  T.semente = 'O trabalho é o amor tornado visível. (Khalil Gibran)';

  /* ---- A vocação vista pela alma ----
     Base: blog LOGOS, "A casa 10" (a essência da casa 1 encontra o seu destino na 10; o talento herdado da 4 vira ação consciente na 10;
     o regente esotérico do Meio do Céu completa a chave do Ascendente; Saturno como oportunidade e o hábito de projetar a sua casa no outro),
     "O poder dos 4 ângulos" (planeta no ângulo é lente de aumento) e Alice Bailey, Astrologia Esotérica (regentes esotéricos).
     As frases são leitura nossa. Dois usos de cada força, sem dizer em qual a pessoa está, e nada de previsão. */

  /* Meio do Céu: [quando a ambição age sozinha; com consciência, a obra em poucas palavras (completa "servir a quem..., ")]. */
  T.obra = [
    ['a pressa de chegar primeiro escolhe o caminho, e cada obra vira uma disputa', 'a ação nasce de uma ideia clara, e o que você começa abre passagem para outras pessoas', 'abrindo caminhos onde ainda não havia'],
    ['a obra serve para juntar e garantir, e o medo de perder decide por você', 'a matéria é trabalhada com amor até deixar passar beleza, e o que você constrói alimenta mais gente', 'dando forma e beleza ao que tem valor'],
    ['são muitos começos e muitas palavras, e o essencial fica por dizer', 'a palavra une o que estava separado, e o saber circula sem dono', 'unindo pessoas e ideias pela palavra'],
    ['o trabalho vira um refúgio, e o cuidado cobra gratidão', 'a obra é uma casa iluminada, onde outros podem entrar e descansar', 'construindo lugares onde se possa descansar'],
    ['o aplauso passa a medir o valor do que você faz', 'a sua luz é firme e aquece sem pedir retorno, e quem está perto descobre a própria', 'acendendo a luz de quem está por perto'],
    ['a perfeição vira cobrança, e nenhuma obra parece pronta', 'o detalhe é cuidado com ternura, porque dentro dele há uma vida crescendo', 'cuidando do pequeno com inteligência e ternura'],
    ['a vontade de agradar decide, e a sua verdade espera', 'a justa medida aparece no silêncio, e o seu trabalho reconcilia', 'devolvendo a justa medida às relações'],
    ['o poder vira defesa, e a obra se fecha em segredo', 'a força que atravessou a sombra fica a serviço de quem ainda está atravessando', 'transformando a dor em força e em clareza'],
    ['há sempre uma meta mais longe, e a de hoje perde o sentido assim que é alcançada', 'a visão desce ao chão: um só alvo, uma palavra justa, e o ideal vira caminho para outros', 'abrindo um horizonte de sentido'],
    ['subir vale mais do que o motivo da subida, e o coração fica no vale', 'você alcança uma visão, dá as costas a ela e volta para servir', 'construindo algo firme, que outros possam usar'],
    ['a ideia fica brilhante e distante, e as pessoas viram um conceito', 'o que você sabe é repartido como água, na medida da sede de cada um', 'repartindo o que sabe com muitos'],
    ['a entrega não tem margem, e você se perde naquilo que queria salvar', 'a compaixão ganha forma, e o que você compreende já começa a curar', 'dando forma à compaixão']
  ];

  /* O regente esotérico do Meio do Céu, pela casa: o sentido por trás da profissão. Completa "O sentido da sua obra ...". */
  T.sentido = [null,
    'está no seu modo de ser: o que você realiza é a sua presença, tornada visível',
    'está em reconhecer o que tem valor de verdade e fazer com que isso circule',
    'está na palavra e na escuta: o que você aprende pede para ser partilhado com quem está perto',
    'está na raiz: a obra cresce para fora na mesma medida em que você faz paz com a sua origem',
    'está na alegria de criar: a alma assina o que nasce do coração',
    'está no serviço simples: é no trabalho bem feito, repetido com atenção, que a alma toca a matéria',
    'está no outro: quem chega até você também guia a sua alma, e o encontro é parte da obra',
    'está no desapego: a cada coisa que você solta, a sua obra fica mais verdadeira',
    'está no ideal: a mente livre busca um significado, e o trabalho é o modo de vivê-lo',
    'está na própria responsabilidade: fazer bem, à vista de todos, já é um ato espiritual',
    'está no grupo: a sua obra se completa quando se soma à de outros que têm o mesmo ideal',
    'está no que não aparece: o silêncio, a compaixão e o recolhimento alimentam tudo o que você mostra ao mundo'
  ];

  /* A chave da alma (regente esotérico do Ascendente) e o regente esotérico do Meio do Céu. */
  T.encontro = {
    mesma: 'O mesmo astro guarda o seu Ascendente e o seu Meio do Céu. O que a alma veio ser e a obra que ela veio fazer têm uma só fonte, e por isso o seu trabalho mostra muito de quem você é.',
    conjuncao: '{A} caminha com {b} no céu, em conjunção. O que a alma pede e o que a obra oferece agem como uma força só: quando uma desperta, a outra responde.',
    fluida: '{A} e {b} se entendem bem. O caminho da alma e a obra no mundo se alimentam um do outro, e essa facilidade é um talento que espera ser usado com intenção.',
    quadratura: '{A} e {b} se atritam. A alma pede uma coisa, a obra pede outra, e a tensão entre as duas é criadora: ela obriga você a buscar uma forma de trabalhar que ainda não existia.',
    oposicao: '{A} e {b} estão frente a frente. O chamado de dentro e a obra de fora se olham como num espelho, e a sua tarefa é fazer com que um complete o outro.',
    nenhuma: '{A} e {b} não se tocam no céu. A ligação entre o chamado de dentro e a obra de fora é feita por você, com atenção, cada vez que se pergunta por que faz o que faz.'
  };

  /* Da raiz (Fundo do Céu) ao alto (Meio do Céu), pelo signo do Meio do Céu. */
  T.raiz = [
    'A sua raiz está em Libra: você já nasceu sabendo conviver, pesar os lados e fazer a paz. Esse dom, sozinho, pode se acomodar em agradar. Em Áries, no alto, ele ganha coragem, e a harmonia vira iniciativa.',
    'A sua raiz está em Escorpião: você já nasceu conhecendo a intensidade e o que se esconde. Esse dom, sozinho, pode ficar remoendo o que passou. Em Touro, no alto, ele repousa, e a força das crises vira algo sólido e belo.',
    'A sua raiz está em Sagitário: você já nasceu com fé e com sede de horizonte. Esse dom, sozinho, pode se contentar com grandes certezas. Em Gêmeos, no alto, ele aprende a conversar, e a visão vira palavra que chega a todos.',
    'A sua raiz está em Capricórnio: você já nasceu sabendo suportar e cumprir o dever. Esse dom, sozinho, pode endurecer. Em Câncer, no alto, ele amolece, e a disciplina vira abrigo para outras pessoas.',
    'A sua raiz está em Aquário: você já nasceu pensando no conjunto, um pouco à parte. Esse dom, sozinho, pode virar distância. Em Leão, no alto, ele ganha calor, e a ideia de todos passa a ter o seu rosto e o seu coração.',
    'A sua raiz está em Peixes: você já nasceu sentindo o que não se diz. Esse dom, sozinho, pode se perder em sonho e em cansaço. Em Virgem, no alto, ele encontra método, e a compaixão vira cuidado que funciona.',
    'A sua raiz está em Áries: você já nasceu com impulso e com vontade própria. Esse dom, sozinho, pode virar pressa. Em Libra, no alto, ele aprende a escutar, e a coragem se põe a serviço do que é justo.',
    'A sua raiz está em Touro: você já nasceu sabendo cuidar, juntar e permanecer. Esse dom, sozinho, pode virar apego. Em Escorpião, no alto, ele aprende a soltar, e a calma da terra sustenta quem passa por uma crise.',
    'A sua raiz está em Gêmeos: você já nasceu com curiosidade, com facilidade para aprender e para falar. Esse dom, sozinho, pode se espalhar em mil assuntos. Em Sagitário, no alto, ele encontra um alvo, e a informação vira sabedoria que orienta.',
    'A sua raiz está em Câncer: você já nasceu sabendo sentir, proteger e guardar memórias. Esse dom, sozinho, pode ficar preso aos seus. Em Capricórnio, no alto, ele ganha estrutura, e o cuidado da casa vira responsabilidade por muitos.',
    'A sua raiz está em Leão: você já nasceu com brilho e com vontade de criar. Esse dom, sozinho, pode esperar aplauso. Em Aquário, no alto, ele se abre, e a sua luz passa a servir a um grupo.',
    'A sua raiz está em Virgem: você já nasceu com olhar atento e mãos que sabem fazer. Esse dom, sozinho, pode se fechar na crítica. Em Peixes, no alto, ele se entrega, e o ofício bem feito vira compaixão.'
  ];

  /* Um planeta na casa 10 ou ligado ao Meio do Céu: o que ele dá à obra, visto pela alma. */
  T.alto = {
    sol: 'a consciência de si no lugar mais visível: a sua obra ilumina quando você não precisa provar nada com ela',
    lua: 'a memória e o cuidado a serviço de todos: um hábito antigo de proteger que pode amadurecer em vocação',
    mercurio: 'a mente que faz ponte: a sua palavra traduz o que a alma percebe para uma língua que os outros entendem',
    venus: 'a inteligência que ama: você une, embeleza e mostra que a bondade também é uma forma de saber',
    marte: 'a coragem de lutar por um ideal: a força que disputava lugar pode defender algo maior do que você',
    jupiter: 'o coração que se expande: a sua obra cresce quando reparte sabedoria e confiança',
    saturno: 'a disciplina que constrói: cada limite aceito com consciência vira degrau, para você e para quem vem depois',
    urano: 'a ideia nova que pede forma: há na sua obra algo que ainda não tinha sido visto, e que precisa de liberdade para nascer',
    netuno: 'a sensibilidade que percebe o invisível: a sua obra pode levar aos outros uma compaixão que não cabe em palavras',
    plutao: 'a vontade que renova: a sua obra deixa ir o que já não serve à alma, para que o essencial apareça',
    quiron: 'a ferida que ensina: o que doeu em você vira escuta para a dor dos outros',
    nodoNorte: 'a direção da alma no alto do mapa: assumir a sua obra diante dos outros faz parte do seu crescimento'
  };
  /* Um planeta ligado ao Ascendente: o que ele dá ao caminho da alma. */
  T.rumo = {
    sol: 'A vontade consciente ajuda a alma a se mostrar, e o trabalho pede que você apareça por inteiro.',
    lua: 'O sentir e a memória tocam o caminho da alma: a sua vocação passa por acolher, sem se prender ao que já passou.',
    mercurio: 'A mente toca o caminho da alma: compreender, ensinar e escrever são modos de avançar.',
    venus: 'O amor inteligente toca o caminho da alma: unir pessoas e criar beleza fazem parte do seu serviço.',
    marte: 'O guerreiro toca o caminho da alma: a sua energia encontra paz quando tem um ideal para servir.',
    jupiter: 'A confiança toca o caminho da alma: a sua presença amplia o olhar de quem trabalha com você.',
    saturno: 'O mestre toca o caminho da alma: a sua vocação amadurece com tempo, silêncio e responsabilidade.',
    urano: 'A liberdade toca o caminho da alma: o seu modo original de fazer é parte do que você veio trazer.',
    netuno: 'A sensibilidade ao invisível toca o caminho da alma: você percebe o que os outros sentem, e isso guia o seu trabalho.',
    plutao: 'A força que transforma toca o caminho da alma: o que você solta com consciência abre lugar para um serviço mais verdadeiro.'
  };
  T.angulo = {
    conjuncao: 'Um planeta junto de um ângulo age como lente de aumento: tudo nele fica mais visível.',
    fluida: 'O acesso a essa força é natural, e por isso ela pede para ser usada com intenção.',
    quadratura: 'Há atrito nessa ligação, e é ele que faz você ajustar o passo até encontrar um modo próprio.',
    oposicaoAsc: 'Essa força costuma chegar pelo outro: sócios, clientes e parceiros mostram a você o que também é seu.',
    oposicaoMc: 'Essa força mora junto da raiz: vem da sua história e pede para subir, como a seiva, até a sua obra.'
  };

  /* Relações entre planetas, lidas pela vocação: [quando há atrito (quadratura, oposição), quando há fluidez ou união]. */
  T.liga = {
    'sol+lua': ['O que você quer construir e o que você precisa para se sentir em paz puxam para lados diferentes. A vocação amadurece quando o trabalho deixa de vencer a necessidade e passa a escutá-la.', 'O que você quer construir e o que você sente trabalham juntos. Isso dá ao seu ofício uma verdade que os outros percebem.'],
    'sol+marte': ['A vontade se inflama depressa, e o trabalho pode virar campo de batalha. Essa mesma força, posta a serviço de um ideal, é coragem.', 'A vontade e a ação andam juntas. Você realiza, e a alma pede apenas que haja um motivo digno de tanta força.'],
    'lua+mercurio': ['O sentir e o pensar se interrompem. O ofício ganha profundidade quando você espera a emoção assentar para depois dar nome a ela.', 'O sentir encontra palavras. Você sabe dizer aquilo que os outros só conseguem sentir, e esse é um instrumento de trabalho.'],
    'lua+venus': ['O carinho e a carência se confundem, e você pode dar demais à espera de retorno. O serviço fica livre quando o afeto não precisa de recibo.', 'O cuidado vem com delicadeza. As pessoas se sentem bem no espaço que você cria, e isso já é parte da sua obra.'],
    'lua+marte': ['A emoção reage antes da reflexão. O trabalho pede uma pausa, pequena que seja, entre o que dói e o que você faz com isso.', 'O instinto de proteger tem força e prontidão. Você age quando alguém precisa, e a alma se reconhece nesse gesto.'],
    'mercurio+marte': ['A palavra pode sair como lâmina. A mesma mente afiada, quando se recolhe um instante, corta a confusão e não a pessoa.', 'O pensamento vira ação sem demora. Você defende ideias com vigor, e o seu trabalho ganha quando elas servem a mais gente.'],
    'venus+marte': ['O desejo e o amor disputam a direção. O que você cria nasce dessa tensão, quando o querer aprende a cuidar do que quer.', 'O desejo e o amor se dão as mãos. Há calor e graça no que você faz, e isso atrai as pessoas para a sua obra.'],
    'sol+jupiter': ['A vontade de ser grande pode passar da medida. A expansão que a alma procura é para dentro, e o trabalho a mostra com simplicidade.', 'A confiança sustenta o que você faz. A sua vocação cresce ao repartir, e o que você dá volta como sentido.'],
    'sol+saturno': ['O reconhecimento parece sempre exigir mais um esforço. A dificuldade faz o seu ofício: ela pede que você pare, escute e construa uma autoridade que vem de dentro.', 'A vontade aceita a disciplina. Você sustenta uma obra no tempo, e a responsabilidade é para você um modo de amar.'],
    'sol+urano': ['O molde aperta, e a vontade de romper aparece. A liberdade que a alma pede é a de criar um jeito próprio, sem precisar quebrar tudo.', 'A sua originalidade tem passagem livre. A alma usa essa porta para trazer ideias novas a um trabalho que os outros já conheciam.'],
    'sol+netuno': ['O ideal é tão alto que a obra real parece pouca. O chamado ganha corpo quando você aceita servir com o que tem, no tamanho que tem.', 'A sua vontade é sensível a algo maior. Arte, cura e serviço são modos de dar contorno a essa inspiração.'],
    'sol+plutao': ['A sua identidade profissional passa por perdas e refazimentos. Plutão só leva o que já não serve à alma, e o que fica é mais seu.', 'Há uma força de renovação à sua disposição. Você sabe recomeçar, e pode ajudar outros a fazer o mesmo.'],
    'lua+jupiter': ['O coração promete mais do que o corpo aguenta. A generosidade vira vocação quando tem medida e descanso.', 'O seu cuidado é largo e confiante. Quem trabalha com você se sente acolhido, e a fé que você tem na vida também cuida.'],
    'lua+saturno': ['Uma parte sua precisa de colo, e outra responde com dever. No trabalho, isso pode aparecer como dar conta de tudo sem pedir ajuda. Vista com carinho, essa solidão vira nobreza: você constrói para os outros a segurança que aprendeu a fazer por dentro.', 'O sentir tem estrutura. Você cuida com constância, e as pessoas confiam porque você permanece.'],
    'lua+urano': ['O coração quer ninho e quer vento. A vocação encontra ritmo quando o seu trabalho dá pertencimento sem prender.', 'A sua intuição é rápida e livre. Você percebe o novo antes de saber explicá-lo, e isso renova o que você faz.'],
    'lua+netuno': ['Você absorve o clima dos lugares, e o cansaço pode não ser seu. A sensibilidade vira serviço quando tem margem e silêncio.', 'A compaixão é o seu modo natural de perceber. A alma trabalha por essa porta quando você escuta alguém sem pressa.'],
    'lua+plutao': ['O sentir vai ao fundo e às vezes segura com força. Ao soltar um hábito antigo, você libera a energia que o seu trabalho precisava.', 'As suas emoções sabem se regenerar. Você pode acompanhar quem atravessa uma perda sem se assustar com ela.'],
    'mercurio+jupiter': ['As ideias são grandes, e os detalhes escapam. A palavra ganha verdade quando cabe na vida de quem escuta.', 'A mente e a visão caminham juntas. Ensinar, orientar e escrever são modos naturais de a sua alma servir.'],
    'mercurio+saturno': ['A dúvida sobre a própria palavra pesa. Ela também é o seu mestre: faz você pensar com rigor, até dizer só o que se sustenta.', 'O pensamento tem peso e forma. A sua palavra constrói, e as pessoas voltam a ela porque é confiável.'],
    'mercurio+urano': ['A ideia chega como relâmpago, e a frase tropeça. A alma pede paciência para dar forma ao que você viu de repente.', 'A sua mente capta o que ainda está por vir. O trabalho é o lugar de traduzir essa inspiração em algo útil.'],
    'mercurio+netuno': ['A razão e a intuição se embaçam uma à outra. O ofício ganha clareza quando você separa o que percebe do que imagina.', 'A mente escuta o invisível. Imagem, poesia e símbolo são ferramentas do seu trabalho, mesmo quando o assunto é prático.'],
    'mercurio+plutao': ['O pensamento desce ao fundo e pode ficar preso numa ideia, ou ferir com uma palavra. Entregue à alma, vira o dom de nomear o que estava escondido: uma palavra sua pode libertar.', 'A mente vai à raiz das coisas. Investigar, compreender e revelar é um serviço que você presta quase sem perceber.'],
    'venus+jupiter': ['O gosto pelo bom e pelo belo pode se espalhar demais. O talento se firma quando você escolhe a quem ele serve.', 'O amor e a sabedoria se somam. Há generosidade no que você faz, e o seu talento cresce ao ser repartido.'],
    'venus+saturno': ['A ideia de precisar merecer pode baixar o valor do que você faz. A alma ensina devagar que o seu talento já tem valor, e que o tempo só o aprofunda.', 'A beleza tem disciplina. O que você cria é sóbrio, bem acabado e leal, e fica.'],
    'venus+urano': ['O que você valoriza muda de repente, e as parcerias sentem. A liberdade ajuda a obra quando é combinada com clareza.', 'O seu gosto é próprio e à frente do seu tempo. Você aproxima pessoas e ideias que ninguém tinha pensado em juntar.'],
    'venus+netuno': ['Você enxerga o ideal nas pessoas e nos projetos, e o real pode doer. O amor que vê com clareza trabalha melhor do que o amor que sonha sozinho.', 'A beleza abre uma porta para o sagrado. Arte e compaixão são, em você, o mesmo gesto.'],
    'venus+plutao': ['O amor pelo que você faz pode virar posse. A obra respira quando você a entrega, e o valor dela aumenta.', 'O seu talento transforma. O que você cria toca fundo, e as pessoas saem diferentes do encontro com ele.'],
    'marte+jupiter': ['O entusiasmo corre à frente do corpo. A força encontra sentido quando escolhe uma causa de cada vez.', 'A ação tem fé. Você põe grandes ideais em movimento e leva outros junto.'],
    'marte+saturno': ['A força pisa ao mesmo tempo no acelerador e no freio. Essa tensão ensina a hora certa, e com ela o esforço deixa de se gastar em vão.', 'A força aceita direção. Você trabalha com método e fôlego longo, e o que se propõe a fazer ganha corpo.'],
    'marte+urano': ['A ação sai de repente, e pode romper o que só precisava de ajuste. A alma pede que o raio ilumine antes de cair.', 'A coragem é inventiva. Você abre caminhos novos com rapidez, e outros passam por eles depois.'],
    'marte+netuno': ['A energia se dispersa quando falta um ideal que a chame. O desejo pessoal pode se cansar para que nasça uma vontade mais funda, a de servir.', 'A ação segue uma inspiração. O guerreiro, em você, trabalha para aquilo que ama.'],
    'marte+plutao': ['A força é imensa e pode querer controlar. Posta a serviço da alma, ela limpa, reconstrói e protege.', 'Há em você uma energia que não desiste. Ela serve à alma quando transforma sem dominar.']
  };

  /* Casa com três planetas ou mais: a oficina da alma. */
  T.oficina = [null,
    'A sua pessoa é o instrumento. O trabalho interior sobre o temperamento vem antes de qualquer obra, e já é parte dela.',
    'O valor é a matéria que você trabalha: dons, recursos, merecimento. O que circula nas suas mãos cresce.',
    'A palavra e o aprendizado são a sua oficina. É conversando, estudando e ensinando que a alma ganha forma.',
    'A origem é a sua oficina. O que você compreende da própria história sustenta tudo o que faz fora de casa.',
    'A criação é a sua oficina. O coração pede para dar à luz algo seu, e a autenticidade é o seu ofício.',
    'O serviço é a sua oficina. É no trabalho de cada dia, no corpo e no cuidado com o que parece pequeno, que a alma se constrói. No automático, isso vira cobrança sem descanso; com consciência, vira amor em ação.',
    'O encontro é a sua oficina. O outro mostra a você quem você é, e a obra nasce entre dois.',
    'A transformação é a sua oficina. Você trabalha com o que termina, com o que é partilhado e com o que renasce.',
    'A busca de sentido é a sua oficina. Estudar, viajar por dentro e por fora e partilhar uma visão são o seu trabalho mais verdadeiro.',
    'A obra pública é a sua oficina. Muitas forças suas procuram o alto do mapa, e a responsabilidade é o que as une.',
    'O grupo é a sua oficina. O seu talento se afina junto dos outros, e amigos corrigem o que, a sós, não se vê.',
    'O silêncio é a sua oficina. Muito do que você realiza se prepara longe dos olhos, e pede recolhimento para nascer.'
  ];

  /* Saturno, regente natural da casa 10, pela casa onde está: a dificuldade como pedra angular. [o que se vê nos outros, o que é seu]. */
  T.pedra = [null,
    ['pessoas duras, que parecem julgar você logo na chegada', 'uma presença firme, que não precisa de armadura'],
    ['quem controla os recursos ou não reconhece o seu valor', 'a certeza calma do que você vale'],
    ['quem fala com autoridade e faz você se calar', 'uma palavra pensada, que tem peso'],
    ['a família ou a casa que cobra', 'um chão interior que você mesmo constrói'],
    ['quem julga o que você cria', 'uma criação madura, que não depende de aprovação'],
    ['chefes, tarefas e rotinas que nunca se dão por satisfeitos', 'a maestria de quem faz bem e sabe parar'],
    ['sócios e parceiros exigentes ou distantes', 'a capacidade de assumir um compromisso por inteiro'],
    ['quem retém, controla ou não partilha', 'a coragem de confiar e de soltar'],
    ['mestres e crenças que se dizem donos da verdade', 'uma sabedoria própria, provada na vida'],
    ['chefes e autoridades que parecem fechar a passagem', 'uma autoridade que serve'],
    ['grupos frios, onde parece não haver lugar para você', 'a responsabilidade de sustentar um ideal junto com outros'],
    ['um peso sem nome, que parece vir de fora', 'a força do silêncio e do recolhimento escolhido']
  ];

  /* O modo do Sol, em poucas palavras: completa "... com ...". */
  T.jeito = ['a coragem de Áries', 'a constância de Touro', 'a curiosidade de Gêmeos', 'o acolhimento de Câncer', 'o calor de Leão', 'o discernimento de Virgem', 'a justa medida de Libra', 'a profundidade de Escorpião', 'a fé de Sagitário', 'a paciência de Capricórnio', 'a visão de Aquário', 'a compaixão de Peixes'];

  root.LapisTextosVocacao = T;
})(window);
