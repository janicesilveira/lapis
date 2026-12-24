/* Lápis — textos de "Análise esotérica" (Mapa da Alma).
   Linha: Alice Bailey e o grupo LOGOS de astrologia esotérica. A voz é de conversa: curta, direta, de quem fala com uma pessoa. */
(function (root) {
  const T = {};

  /* A chave da alma: a casa do regente esotérico do Ascendente. */
  T.alma = [null,
    'Está na sala 1, a da própria presença. A sua alma não pede que você vá longe: pede que seja inteiro o que você já é quando entra num lugar. O seu jeito de estar diante dos outros é o trabalho.',
    'Está na sala 2, a do valor. A sua alma aprende com o que você tem, com o que ganha e com o que perde. A pergunta por trás do dinheiro e dos bens é sempre a mesma: o que, em você, não tem preço?',
    'Está na sala 3, a da palavra. A sua alma trabalha nas conversas de todo dia, no que você lê, escreve, escuta e ensina. Uma palavra verdadeira, dita na hora certa, vale mais do que um grande gesto.',
    'Está na sala 4, a das raízes. A sua alma trabalha para dentro, na casa, na família e na memória. Compreender de onde você veio, sem se prender ali, já é caminho espiritual.',
    'Está na sala 5, a da criação. A sua alma quer dar à luz alguma coisa: uma obra, um filho, uma alegria. O que você cria com o coração, e não para agradar, é o que abre a porta.',
    'Está na sala 6, a do serviço. A sua alma trabalha no que é pequeno e diário: o ofício, o corpo, o cuidado. O sagrado, para você, se esconde nas tarefas simples.',
    'Está na sala 7, a do encontro. A sua alma se reconhece no espelho do outro. Uma relação honesta vale, para você, por muitos anos de busca solitária.',
    'Está na sala 8, a das transformações. A sua alma cresce quando algo termina. As perdas e as crises, por mais que doam, foram os seus portais, e talvez você já saiba disso.',
    'Está na sala 9, a da busca de sentido. A sua alma aprende por travessias: um estudo que muda tudo, uma viagem que é iniciação, uma fé que morre para que outra nasça. Os seus ideais não são enfeite, são direção.',
    'Está na sala 10, a da obra no mundo. A sua alma pede responsabilidade diante dos outros. Não se trata de fama, mas de pôr o que você sabe a serviço de algo maior.',
    'Está na sala 11, a dos amigos e dos ideais. A sua alma trabalha em grupo. Procure as pessoas que sonham o mesmo sonho: com elas, o que era só seu passa a ser de muitos.',
    'Está na sala 12, a do silêncio. A sua alma trabalha longe dos olhos, no recolhimento, na oração, no cuidado com quem sofre. O que ninguém vê em você é, muitas vezes, o mais importante.'
  ];

  /* O Ascendente como dom ainda novo: o que a alma veio experimentar (blog LOGOS, "O Signo Ascendente para a Astrologia Esotérica" e textos dos signos). */
  T.dom = [
    'O dom que a alma traz é o <b>começo consciente</b>. Não é a pressa de chegar antes: é a ideia clara que se acende e só então vira gesto. Cada vez que você pensa antes de avançar, sem perder o fogo, abre uma passagem que outros também poderão usar.',
    'O dom que a alma traz é o <b>olhar que ilumina a matéria</b>. Ele amadurece devagar, nas mãos, no corpo e no que você cultiva. Quando o desejo de ter se aquieta, o que era só coisa passa a mostrar a sua beleza, e você descobre que já estava em meio à fartura.',
    'O dom que a alma traz é a <b>ponte entre dois mundos</b>. Você sente em si duas vozes, e por muito tempo parece que é preciso escolher uma delas. O que a alma pede é que as duas se reconheçam como irmãs. Aí a sua palavra deixa de correr e começa a aproximar.',
    'O dom que a alma traz é a <b>casa iluminada</b>. Primeiro ela abriga você, os seus, a memória. Depois pede janelas. Sentir tanto deixa de ser peso quando vira acolhimento, e o amor que era de poucos descobre que pode ser de muitos sem se gastar.',
    'O dom que a alma traz é um <b>centro que irradia</b>. Não é o papel principal: é a presença calma de quem sabe quem é. Quando você não precisa mais provar o seu valor, a sua luz esquenta sem ofuscar, e as pessoas se lembram da luz delas.',
    'O dom que a alma traz é a <b>gestação</b>. Algo cresce em você em silêncio, sem pressa e sem plateia. As suas mudanças são lentas e suaves, e nem por isso menores. O corpo, os hábitos e os sentimentos são o barro dessa obra: pedem cuidado, não castigo.',
    'O dom que a alma traz é a <b>pausa que encontra o caminho do meio</b>. O que por fora parece hesitação pode ser, por dentro, um lugar de escuta. Quando você suporta esse silêncio sem correr para agradar, a escolha amadurece sozinha, e costuma ser justa.',
    'O dom que a alma traz é a <b>coragem de olhar o escuro</b>. A decepção, no seu caminho, muitas vezes é o primeiro passo: cai o que era engano e fica o que é verdadeiro. A batalha é por dentro, e se vence de joelhos, com humildade, mais do que com força.',
    'O dom que a alma traz é a <b>direção</b>. Você precisa de uma meta que valha a vida, e cada meta alcançada mostra outra, mais alta. O segredo é que a flecha seja uma só, e que o caminho até ela seja feito com pensamentos e palavras que não ferem ninguém.',
    'O dom que a alma traz é a <b>subida que termina em volta</b>. Você conhece o esforço, a pedra, a solidão do alto. O que a alma pede é que, ao ver a luz lá em cima, você se vire para o vale. O que foi conquistado só se completa quando serve a quem ainda sobe.',
    'O dom que a alma traz é a <b>água que se reparte</b>. Por muito tempo parece que você procura a fonte: a ideia certa, o grupo certo. Um dia percebe que a água já corre em você. O trabalho é derrubar paredes e deixar que ela chegue a quem tem sede.',
    'O dom que a alma traz é a <b>compaixão que compreende</b>. Você sente o que não foi dito, e isso pode pesar como se a dor fosse sua. O que a alma pede é um passo a mais: compreender. Quando você entende uma dor sem se afogar nela, alguma coisa já começa a se curar, em você e no outro.'
  ];
  /* O signo onde está o regente esotérico: o modo como ele trabalha. Completa "Em {signo}, {regente} ...". */
  T.tom = [
    'trabalha abrindo caminho: a alma pede o primeiro passo, e a compreensão chega andando',
    'trabalha com paciência: a alma pede tempo, raiz, e um valor que se possa tocar',
    'trabalha pela palavra: a alma pede perguntas, encontros e ideias que circulem',
    'trabalha pelo sentimento: a alma pede intimidade, memória e um lugar onde se possa baixar a guarda',
    'trabalha pelo coração: a alma pede que você se mostre com verdade, sem representar',
    'trabalha no detalhe: a alma pede cuidado, ordem e a humildade de aprender com o pequeno',
    'trabalha pela relação: a alma pede medida, beleza e justiça no trato com o outro',
    'trabalha em profundidade: a alma pede que se vá até a raiz, e que se solte o que já terminou',
    'trabalha pelo sentido: a alma pede horizonte, e um ideal que se possa viver',
    'trabalha com o tempo: a alma pede compromisso, estrutura e a palavra cumprida',
    'trabalha pelo que é comum a todos: a alma pede liberdade, amizade e um olhar para o futuro',
    'trabalha pela entrega: a alma pede silêncio, confiança e um coração sem muros'
  ];
  T.geracao = '{A} passa anos no mesmo signo, e por isso essa tônica é partilhada por toda uma geração. A sala é o que faz dela algo só seu.';
  /* Como reconhecer a chave girando, pela casa do regente esotérico. Completa "Você reconhece que ela gira ...". */
  T.gira = [null,
    'quando chega a um lugar sem armadura e alguém, só por isso, também relaxa',
    'quando dá ou recebe sem fazer contas, e nada falta por dentro',
    'quando uma conversa comum toca em algo verdadeiro, e os dois saem dela diferentes',
    'quando uma velha história da família deixa de doer e vira compreensão',
    'quando perde a noção do tempo fazendo algo que ninguém pediu',
    'quando uma tarefa simples, feita com atenção, traz uma paz que os grandes planos não trazem',
    'quando ouve alguém até o fim e descobre, na fala do outro, algo sobre si',
    'quando solta o que segurava com força e, em vez do vazio, encontra alívio',
    'quando aquilo em que acredita muda o seu jeito de viver, e não só o seu jeito de falar',
    'quando o reconhecimento deixa de ser o motivo, e o trabalho fica até melhor',
    'quando está entre pessoas que querem o mesmo bem, e ninguém precisa ser o centro',
    'quando fica em silêncio e sai dele com mais ternura do que entrou'
  ];

  /* A chave pessoal: a qualidade do signo solar. */
  T.sol = [
    'Você sabe começar. A coragem vem antes da explicação, e é bonito que seja assim.',
    'Você sabe ficar. Dá corpo às coisas, cuida, sustenta.',
    'Você sabe ligar as coisas. A mente corre, pergunta, faz pontes.',
    'Você sabe cuidar. Sente o clima de uma casa antes de entrar nela.',
    'Você sabe aquecer. Quando o coração está presente, os outros se acendem.',
    'Você sabe discernir. Vê o detalhe que falta e serve com inteligência.',
    'Você sabe ouvir os dois lados. Busca o justo e o belo.',
    'Você sabe ir ao fundo. Não se contenta com a superfície.',
    'Você sabe apontar para longe. Tem fé e fome de horizonte.',
    'Você sabe subir. Tem paciência e tem método.',
    'Você sabe ver adiante. Pensa no conjunto e no futuro.',
    'Você sabe sentir com o outro. A fronteira é fina e a compaixão é grande.'
  ];
  /* A mesma força em dois usos: [quando age por hábito, quando a alma conduz]. As duas vivem em todos: nunca dizer em qual a pessoa está.
     Do trabalho interior de cada signo no blog LOGOS (série dos trabalhos de Hércules e textos dos signos). */
  T.passagem = [
    ['a ação sai antes do pensamento, e uma palavra apressada pode ferir', 'a mente se recolhe primeiro, e o impulso vira uma ideia que abre caminho para outros'],
    ['o desejo nasce da falta, e segurança se confunde com posse', 'a vontade nasce do que já é pleno, e as mãos podem se abrir'],
    ['há sempre algo mais interessante do outro lado', 'você reconhece no outro uma parte sua, e a palavra passa a unir'],
    ['a casa vira concha, e o apego se disfarça de cuidado', 'a casa vira um lugar de luz, com a porta aberta para mais gente'],
    ['a luz fica à espera do aplauso', 'o seu centro é firme, e por isso cabe mais gente em volta dele'],
    ['a atenção vira crítica, e a primeira pessoa a sofrer com ela é você', 'você serve ao que está mais perto, com a paciência de quem guarda algo que ainda vai nascer'],
    ['a escolha é adiada para não desagradar', 'a dúvida vira pausa, e do silêncio vem a força para escolher'],
    ['a sombra é combatida de frente, e cresce', 'a sombra é trazida à luz com humildade, e a força que ela prendia volta para você'],
    ['são muitas flechas ao mesmo tempo, e a próxima meta apaga a de hoje', 'é uma flecha só, e o ideal desce ao chão em pensamentos e palavras justos'],
    ['o topo vale mais do que o motivo da subida', 'você chega ao alto, vê a luz e volta ao vale para ajudar quem ainda sobe'],
    ['a humanidade inteira cabe na ideia, e quem está ao lado fica esperando', 'você deixa de procurar a água e percebe que já pode reparti-la'],
    ['a dor do mundo entra sem pedir licença, e você se perde nela', 'sentir vira compreender, e o que você compreende já começa a se curar']
  ];

  /* A chave pessoal: a casa do regente comum do Sol. */
  T.pessoal = [null,
    'No dia a dia, isso aparece logo de saída, no corpo e na iniciativa.',
    'No dia a dia, isso se prova no modo de ganhar, guardar e dar valor.',
    'No dia a dia, isso passa pela palavra, pelos estudos e por quem está por perto.',
    'No dia a dia, isso tem raiz na casa e na família, mesmo quando você acha que já saiu de lá.',
    'No dia a dia, isso pede espaço para criar, amar e brincar.',
    'No dia a dia, isso se cumpre no trabalho, na rotina e na forma de servir.',
    'No dia a dia, isso depende do outro: é em parceria que você se organiza por dentro.',
    'No dia a dia, isso passa pelo que é partilhado e pelo que precisa ser transformado.',
    'No dia a dia, isso procura um porquê: sem sentido, nem o que dá certo satisfaz.',
    'No dia a dia, isso quer resultado e lugar no mundo.',
    'No dia a dia, isso vive entre amigos, grupos e projetos.',
    'No dia a dia, isso age em silêncio, e nem sempre você percebe o quanto.'
  ];

  /* Como as duas chaves conversam: aspecto entre os dois regentes. */
  T.conversa = {
    mesma: 'No seu caso há uma só chave para as duas portas: {a} responde pela alma e também pela personalidade. Isso dá inteireza, e pede atenção, porque o que você faz por hábito e o que faz por propósito ficam muito parecidos. Pergunte-se de onde vem o impulso.',
    conjuncao: '{A} e {b} estão juntos no céu. As duas chaves giram ao mesmo tempo, e quando você se alinha por dentro a vida de fora responde depressa. O risco é não ter distância para ver o que acontece.',
    fluida: '{A} e {b} se entendem bem. O caminho entre o que você é e o que a alma pede está aberto. Por ser fácil, pode passar despercebido: uma porta aberta também precisa que alguém a atravesse.',
    quadratura: '{A} e {b} se atritam. Uma parte de você quer seguir como sempre fez, e outra pede algo que ainda não tem explicação. Dizer que a alma deve conduzir é fácil; viver isso é outra coisa. Não se culpe pelo atrito: é ele que acorda você.',
    oposicao: '{A} e {b} estão frente a frente. Em alguns dias você vive de um lado, em outros dias do outro, e quase sempre alguém de fora representa o lado que falta. Não é para vencer um dos dois: é para servir de ponte.',
    nenhuma: '{A} e {b} não se tocam no céu. As duas chaves vivem em quartos separados, e a ligação entre elas não vem pronta: é você que a faz, com atenção, um pouco a cada dia.',
    oculta: 'Vulcano trabalha escondido, bem perto do Sol, e por isso a chave da alma fica por trás de tudo o que você já faz. Você não precisa procurá-la em outro lugar: precisa olhar com mais calma para o que move as suas mãos.'
  };

  /* A via principal: por onde tudo passa. "nome" completa a frase "a sua via é ...". */
  T.via = [null,
    { nome: 'a sua própria presença', texto: 'Em outras pessoas o caminho passa pela família, pelo trabalho ou pelo amor. No seu caso, começa em você: no temperamento, no corpo, na força com que chega. É uma energia que precisa ser bem conduzida, sem ser apagada e sem passar por cima de ninguém.' },
    { nome: 'o que você valoriza', texto: 'Em outras pessoas o caminho passa pelos vínculos ou pela vocação. No seu caso, passa pela relação com o que é seu: dinheiro, talentos, corpo, merecimento. Quando você reconhece o próprio valor, deixa de negociar o que é essencial.' },
    { nome: 'a palavra e o aprendizado', texto: 'Em outras pessoas o caminho passa por grandes viradas. No seu caso, passa pelo que parece pequeno: uma conversa, um livro, um irmão, uma pergunta bem feita. A sua mente é a ponte, e a alma atravessa por ela.' },
    { nome: 'a família e as raízes', texto: 'Em outras pessoas o caminho aponta para fora. No seu caso, tudo volta à casa: a que você teve, a que faz e a que leva por dentro. O que se cura nas raízes aparece depois em cada galho da sua vida.' },
    { nome: 'a criação', texto: 'Em outras pessoas o caminho passa pelo dever. No seu caso, passa pela alegria: criar, amar, brincar, dar forma ao que ainda não existe. Não trate isso como sobra de tempo. É por aí que você se encontra.' },
    { nome: 'o serviço de cada dia', texto: 'Em outras pessoas o caminho pede grandes palcos. No seu caso, passa pelo trabalho bem feito, pela saúde e pelo cuidado. Servir é a sua forma de amar, desde que você também esteja entre as pessoas de quem cuida.' },
    { nome: 'as relações', texto: 'Em outras pessoas o caminho passa pela vocação, pela família ou por um grande poder criativo. No seu caso, passa pelos outros. Se você quer tomar consciência de quem é, faça isso nas relações: sinceras, honestas, profundas. Não é depender de alguém. É deixar que o encontro mostre o que, a sós, não se vê.' },
    { nome: 'as transformações', texto: 'Em outras pessoas o caminho sobe em linha reta. No seu caso, ele desce e volta a subir. Crises, perdas, intimidade, tudo o que obriga a soltar também devolve uma força que parecia alheia e era sua.' },
    { nome: 'a busca de sentido', texto: 'Em outras pessoas o caminho passa pelo que é próximo. No seu caso, passa pelos ideais, pelos estudos, pela fé e pelas viagens, as de fora e as de dentro. Você precisa acreditar no que vive. Só cuide para que a convicção não feche os ouvidos.' },
    { nome: 'a vocação', texto: 'Em outras pessoas o caminho é mais íntimo. No seu caso, passa pelo que você constrói à vista de todos. O trabalho não é só trabalho: é o lugar onde a alma assume um compromisso.' },
    { nome: 'os amigos e os ideais em comum', texto: 'Em outras pessoas o caminho é solitário ou a dois. No seu caso, passa pelo grupo: amigos, causas, projetos que são de muitos. É ali que você descobre o seu lugar, sem precisar se apagar para pertencer.' },
    { nome: 'a vida interior', texto: 'Em outras pessoas o caminho faz barulho. No seu caso, passa pelo silêncio, pelos sonhos, pelo que não se explica. Você precisa de recolhimento como quem precisa de água. Recolher-se não é fugir: a diferença é voltar com algo para dar.' }
  ];

  /* O nó que resiste: a necessidade (planeta pessoal) e o que a aperta (planeta lento). */
  T.precisa = {
    sol: 'a necessidade de ser quem você é', lua: 'a necessidade de colo e de segurança', mercurio: 'a necessidade de entender e de falar',
    venus: 'a necessidade de amar e de receber amor', marte: 'a necessidade de agir e de querer'
  };
  T.aperta = {
    jupiter: { t: 'encontra {o}, que promete mais do que cabe', como: 'Pode aparecer como exagero, como pressa de chegar, como dificuldade de dizer "já basta".', dica: 'A medida certa, para você, também é uma forma de fé.' },
    saturno: { t: 'encontra {o}, que responde com exigência', como: 'Quase sempre age sem que você perceba: um fechar-se, um "eu dou conta", uma certa intransigência com você e com os outros.', dica: 'O que ali parece frieza costuma ser medo antigo. Ele amolece quando é visto, não quando é forçado.' },
    urano: { t: 'encontra {o}, que não aceita ficar preso', como: 'Pode aparecer como inquietação, como cortes repentinos, como vontade de ir embora justamente quando algo começa a ficar bom.', dica: 'Liberdade não é sair sempre. Às vezes é ficar por escolha.' },
    netuno: { t: 'encontra {o}, que dissolve os contornos', como: 'Pode aparecer como idealização, como cansaço sem causa, como uma decepção que se repete.', dica: 'Ver com clareza não diminui o amor nem o sonho. Dá chão aos dois.' },
    plutao: { t: 'encontra {o}, que quer tudo ou nada', como: 'Pode aparecer como controle, como intensidade que assusta, como dificuldade de confiar.', dica: 'O poder que você teme perder é o que cresce quando a mão se abre.' },
    quiron: { t: 'encontra {o}, que guarda uma ferida antiga', como: 'Pode aparecer como a sensação de que ali falta algo em você, mesmo quando todos veem o contrário.', dica: 'É essa mesma ferida que ensina você a cuidar dos outros. Comece por você.' }
  };
  /* A ajuda: o planeta que faz trígono ou sextil com um dos dois. */
  T.ajuda = {
    sol: 'lembrar quem você é, com simplicidade', lua: 'permitir-se sentir e pedir colo', mercurio: 'dar nome ao que acontece e conversar sobre isso', venus: 'deixar entrar o afeto e a beleza',
    marte: 'dar um passo concreto, mesmo pequeno, em vez de esperar', jupiter: 'confiar e olhar de mais longe', saturno: 'ter paciência e constância, um dia depois do outro',
    urano: 'mudar o jeito de sempre', netuno: 'entregar o que não se controla', plutao: 'ir ao fundo de uma vez, sem rodeios'
  };
  T.semNo = 'Não há, na sua carta, um nó apertado entre os planetas pessoais e os lentos. Isso não quer dizer vida sem dor. Quer dizer que o esforço precisa partir de você, porque a carta não empurra.';

  /* Os seis eixos: o que cada signo dá ao seu oposto. */
  T.eixo = [
    ['Áries dá a Libra a coragem de escolher.', 'Libra dá a Áries a presença do outro.'],
    ['Touro dá a Escorpião a calma de quem pisa em terra firme.', 'Escorpião dá a Touro a coragem de soltar.'],
    ['Gêmeos dá a Sagitário a curiosidade que não se fecha em certezas.', 'Sagitário dá a Gêmeos uma direção.'],
    ['Câncer dá a Capricórnio o coração.', 'Capricórnio dá a Câncer a coluna que sustenta o cuidado.'],
    ['Leão dá a Aquário o calor de um rosto e de um nome.', 'Aquário dá a Leão um motivo maior do que ele mesmo.'],
    ['Virgem dá a Peixes discernimento, para não se perder em mil emoções.', 'Peixes dá a Virgem compaixão, para que o cuidado não vire cobrança.']
  ];
  /* A ponte: o signo intermediário entre o signo do Sol e o seu oposto. Lista de Alice Bailey, Astrologia Esotérica, tabela que abre o
     capítulo de Câncer (p. 332-333); Peixes não tem um signo só. Bailey avisa que essas relações amadurecem tarde no caminho:
     apresentar como horizonte, nunca como etapa já alcançada. Os textos de Áries, Libra, Sagitário, Aquário e Peixes são leitura nossa. */
  T.ponte = [
    [9, 'Ele dá paciência e altura ao impulso: quem aprende a subir devagar descobre que não sobe só para si.'],
    [8, 'Ele dá um ideal ao desejo: quando há para onde olhar, fica mais fácil soltar o que se tem.'],
    [6, 'Ele dá a balança: pesar com calma, sem se prender à aparência, até saber qual é a direção.'],
    [4, 'Ele dá consciência ao que você herdou: a memória da família vira um dom que é seu.'],
    [7, 'Ele dá verdade ao brilho: cada ilusão que cai abre mais espaço para os outros no seu coração.'],
    [10, 'Ele tira a obra do canto da oficina: o cuidado que era de poucos encontra um sentido que é de muitos.'],
    [2, 'Ele dá a conversa: os dois lados da balança se reconhecem como irmãos, e a escolha deixa de ser perda.'],
    [4, 'Ele dá um centro: no meio da crise, um "eu sou" tranquilo, que não precisa lutar para existir.'],
    [11, 'Ele dá compaixão à flecha: a meta deixa de ser chegar e passa a ser levar alguém junto.'],
    [7, 'Ele dá profundidade à subida: a prova que tira o orgulho devolve o coração.'],
    [5, 'Ele dá mãos à visão: o ideal vira cuidado concreto, no pequeno, com quem está perto.'],
    null
  ];
  T.ponteTxt = '<b>A ponte: {signo}.</b> Entre {sol} e {oposto}, Alice Bailey vê um terceiro signo que ajuda a aproximar os dois. {txt}';
  T.pontePeixes = '<b>A ponte: todos os signos.</b> Para Alice Bailey, Peixes não tem um só signo que ajude a aproximar os opostos: recolhe um pouco de cada um. Nada do que você viveu foi em vão, e tudo pode virar compaixão.';

  /* A Terra, sempre oposta ao Sol: a casa onde a luz do Sol ganha chão. Completa "O propósito vira vida concreta ...". */
  T.chao = [null,
    'no seu corpo e no seu modo de chegar', 'no que você faz com os seus dons e com os seus bens', 'nas conversas e nos aprendizados de todo dia',
    'dentro de casa, com os seus e com a sua história', 'no que você cria e ama sem pedir nada em troca', 'no trabalho simples e no cuidado com o corpo',
    'diante de alguém, numa relação de verdade', 'no que você aceita soltar e transformar', 'numa fé e num saber que você vive, e não só defende',
    'numa obra que os outros podem ver e usar', 'entre amigos, num projeto que é de muitos', 'no silêncio, no recolhimento e no cuidado com quem sofre'];
  T.chaoTxt = '<b>Onde isso ganha chão: a sala {n}.</b> A Terra fica sempre diante do Sol: ali, o propósito vira vida concreta {txt}.';

  /* A união vivida: um parágrafo por eixo (blog LOGOS, os pares de opostos e a casa 7). */
  T.uniao = [
    'Na vida de todo dia, essa união aparece quando você consegue dizer "eu quero" e perguntar "e você?" na mesma conversa. O impulso ganha ordem, o equilíbrio ganha iniciativa. Não é ceder nem vencer: é agir com o outro dentro do gesto.',
    'Na vida de todo dia, essa união aparece quando você cuida do que tem sem medo de perder. A experiência dá firmeza ao que é profundo, e a profundidade limpa o desejo do que era só apego. O que fica é o que tem raiz.',
    'Na vida de todo dia, essa união aparece quando a pergunta e a resposta deixam de brigar. A palavra dispersa ganha rumo, o ideal rígido ganha escuta. Você pode ter uma convicção e, ainda assim, continuar aprendendo.',
    'Na vida de todo dia, essa união aparece quando a firmeza não endurece e o cuidado não prende. O sentimento ganha estrutura, a ambição aprende a repartir. A casa e a obra deixam de disputar você.',
    'Na vida de todo dia, essa união é como o coração, que se contrai e se expande. Há a hora de estar em si e a hora de se dar, e uma não existe sem a outra. Quem sabe quem é pode servir a muitos sem se perder.',
    'Na vida de todo dia, essa união aparece quando você cuida de alguém sem corrigir e sente com alguém sem se perder. O serviço ganha ternura, e a sensibilidade ganha uma forma que a protege. As mãos sabem o que fazer, e o coração sabe por quê.'
  ];
  /* A síntese: a alma dá o sentido, a personalidade dá os meios, e a via principal é o lugar do encontro. */
  T.sintese = 'O seu Ascendente em {asc} dá o <b>para quê</b>. O seu Sol em {sol} dá o <b>como</b>. A personalidade não é inimiga da alma: é a ferramenta que ela usa. E o lugar onde as duas se encontram, no seu mapa, é este: <b>{via}</b>. {fecho}';
  T.sinteseIgual = 'O seu Ascendente e o seu Sol, os dois em {sol}, dão ao mesmo tempo o <b>para quê</b> e o <b>como</b>. A personalidade não é inimiga da alma: é a ferramenta que ela usa. E o lugar onde as duas se encontram, no seu mapa, é este: <b>{via}</b>. {fecho}';
  T.fecho = [null,
    'Comece por habitar o próprio corpo e a própria vida. O resto se organiza em volta disso.',
    'Cada vez que você reconhece o que vale, sem se comparar, a alma ganha um pouco mais de chão.',
    'Cada palavra dita com verdade é um pequeno encontro entre a alma e o mundo.',
    'Cada paz feita com a sua história abre uma janela na casa de dentro.',
    'Cada coisa criada com alegria é a alma dizendo que está aqui.',
    'Cada gesto de cuidado, por menor que seja, já é a alma em serviço.',
    'Cada relação vivida com honestidade é um lugar onde a alma aprende a dizer "nós" sem deixar de dizer "eu".',
    'Cada vez que você solta e confia, algo mais verdadeiro ocupa o lugar vazio.',
    'Cada passo dado de acordo com o que você acredita aproxima a vida do seu sentido.',
    'Cada compromisso assumido com o coração faz da sua obra um serviço.',
    'Cada vez que você soma a sua parte à dos outros, o que era sonho ganha corpo.',
    'Cada silêncio de onde você volta com algo para dar é uma porta entre os dois mundos.'
  ];
  T.eixoAtivo = 'O seu Sol está em {sol} e o seu Ascendente em {asc}, dois signos opostos que se completam. É uma grande oportunidade: a carta já traz as duas metades, e a tarefa é uni-las, com a alma à frente.';
  T.eixoIgual = 'O seu Sol e o seu Ascendente estão no mesmo signo, {sol}. A força é grande e vai numa só direção. O que equilibra vem do signo oposto, {oposto}, que você costuma encontrar nos outros antes de achar em si.';
  T.eixoOutro = 'Para que {sol} se abra à alma, procure o seu complemento, {oposto}. Não é virar outra pessoa: é deixar entrar o que falta.';

  root.LapisTextosChaves = T;
})(typeof window !== 'undefined' ? window : globalThis);
