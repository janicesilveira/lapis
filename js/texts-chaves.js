/* Lápis — textos de "Análise esotérica" (Mapa da Alma).
   Linha: Alice Bailey e o grupo LOGOS de astrologia esotérica. A voz é de conversa: curta, direta, de quem fala com uma pessoa. */
(function (root) {
  const T = {};

  /* A chave da alma: a casa do regente esotérico do Ascendente. */
  T.alma = [null,
    'Está na casa 1, a da própria presença. A sua alma não pede que você vá longe: pede que seja inteiro o que você já é quando entra num lugar. O seu jeito de estar diante dos outros é o trabalho.',
    'Está na casa 2, a do valor. A sua alma aprende com o que você tem, com o que ganha e com o que perde. A pergunta por trás do dinheiro e dos bens é sempre a mesma: o que, em você, não tem preço?',
    'Está na casa 3, a da palavra. A sua alma trabalha nas conversas de todo dia, no que você lê, escreve, escuta e ensina. Uma palavra verdadeira, dita na hora certa, vale mais do que um grande gesto.',
    'Está na casa 4, a das raízes. A sua alma trabalha para dentro, na casa, na família e na memória. Compreender de onde você veio, sem se prender ali, já é caminho espiritual.',
    'Está na casa 5, a da criação. A sua alma quer dar à luz alguma coisa: uma obra, um filho, uma alegria. O que você cria com o coração, e não para agradar, é o que abre a porta.',
    'Está na casa 6, a do serviço. A sua alma trabalha no que é pequeno e diário: o ofício, o corpo, o cuidado. O sagrado, para você, se esconde nas tarefas simples.',
    'Está na casa 7, a do encontro. A sua alma se reconhece no espelho do outro. Uma relação honesta vale, para você, por muitos anos de busca solitária.',
    'Está na casa 8, a das transformações. A sua alma cresce quando algo termina. As perdas e as crises, por mais que doam, foram os seus portais, e talvez você já saiba disso.',
    'Está na casa 9, a da busca de sentido. A sua alma aprende por travessias: um estudo que muda tudo, uma viagem que é iniciação, uma fé que morre para que outra nasça. Os seus ideais não são enfeite, são direção.',
    'Está na casa 10, a da obra no mundo. A sua alma pede responsabilidade diante dos outros. Não se trata de fama, mas de pôr o que você sabe a serviço de algo maior.',
    'Está na casa 11, a dos amigos e dos ideais. A sua alma trabalha em grupo. Procure as pessoas que sonham o mesmo sonho: com elas, o que era só seu passa a ser de muitos.',
    'Está na casa 12, a do silêncio. A sua alma trabalha longe dos olhos, no recolhimento, na oração, no cuidado com quem sofre. O que ninguém vê em você é, muitas vezes, o mais importante.'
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
  /* A mesma força em dois usos: [no automático da personalidade, repetindo o conhecido; com consciência, a serviço de algo maior]. As duas vivem em todos: nunca dizer em qual a pessoa está.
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
  // s: signo que faz a ponte; por: por que é ele; vai: o que faz pelo signo do Sol; chega: como leva ao signo oposto
  T.ponte = [
    { s: 9, por: 'Áries é a primeira faísca, e uma faísca se apaga depressa se não tem para onde ir. Bailey diz que Áries se volta para Capricórnio: o fogo que começa procura a montanha, onde aprende a durar.',
      vai: 'dá paciência e altura ao impulso, que passa a servir a um propósito e não só à vontade do momento', chega: 'quem sobe devagar percebe que não sobe só para si, e essa responsabilidade abre espaço para o outro, que é o que Libra ensina' },
    { s: 8, por: 'Touro tem uma força enorme, e às vezes avança de olhos fechados atrás do que deseja. Para Bailey, é Sagitário que lhe dá direção: o arqueiro que levanta o olhar e mostra um alvo além da posse.',
      vai: 'dá um ideal ao desejo, e a teimosia vira firmeza', chega: 'com algo maior no horizonte, fica possível soltar o que se tem, que é a prova de Escorpião' },
    { s: 6, por: 'Gêmeos se move sem parar entre duas margens. Para Bailey, esse movimento caminha para Libra, a balança, que põe os dois irmãos frente a frente e faz com que se escutem.',
      vai: 'dá uma pausa à mente, que pesa com calma em vez de pular de uma ideia para outra', chega: 'quando os dois lados estão em paz, nasce uma direção só, e a flecha de Sagitário pode partir' },
    { s: 4, por: 'Câncer guarda a memória, a família, o sentir de muitos. Para Bailey, essa visão do todo se expressa em Leão, onde alguém finalmente diz "eu". É como na parábola dos talentos: primeiro se herda, depois se toma consciência do que se herdou.',
      vai: 'tira o sentimento da concha e faz da herança um dom com o seu nome', chega: 'só quem sabe o que tem pode multiplicá-lo e pô-lo a serviço no alto da montanha, em Capricórnio' },
    { s: 7, por: 'Leão é a luz do "eu sou", e uma luz forte pode ofuscar quem a carrega. Para Bailey, é Escorpião que a liberta: na prova, cai a imagem que se fez de si e fica o que é verdadeiro.',
      vai: 'troca o brilho que precisa de aplauso por uma presença que não teme a sombra', chega: 'sem o peso da própria imagem, sobra lugar para os outros, e o coração se abre ao grupo de Aquário' },
    { s: 10, por: 'Virgem guarda uma luz e cuida dela em silêncio, como o artesão na oficina ou a mãe que espera o filho. Para Bailey, a luz que Virgem esconde é a mesma que, em Aquário, ilumina o mundo. Aquário é quem carrega a água e a leva a quem tem sede. Por isso é ele que abre a porta da oficina.',
      vai: 'alivia a carga de ter que deixar tudo perfeito: o que foi cuidado com tanto esmero já pode ser dado, e o cuidado vira serviço', chega: 'quem tem Peixes por horizonte sente a dor de todos e pode se perder nela. Aquário dá a essa compaixão uma mente clara e um gesto: ver do que o outro precisa e repartir a água, sem se afogar' },
    { s: 2, por: 'Libra pesa os dois lados e pode ficar parada entre eles. Para Bailey, Libra põe em relação os dois irmãos de Gêmeos: a balança encontra sentido quando os opostos conversam, e não quando ficam iguais.',
      vai: 'troca a dúvida pela conversa, e o que parecia rivalidade se revela parentesco', chega: 'quem já não teme perder um dos lados consegue escolher, e a escolha é a coragem que Áries traz' },
    { s: 4, por: 'Escorpião luta, desce, perde o que não era verdadeiro. Para Bailey, essa batalha prepara a libertação de Leão: no fim da prova aparece um "eu sou" que não precisa mais lutar para existir.',
      vai: 'dá um centro no meio da crise, um lugar em você que a tempestade não alcança', chega: 'a partir desse centro a luz deixa de ser ameaça, e a vida pode repousar na paz de Touro' },
    { s: 11, por: 'Sagitário persegue um alvo, e quando o alcança vê outro. Para Bailey, essa busca amadurece em Peixes: quem procurava a verdade para si passa a usá-la para salvar o que sofre.',
      vai: 'dá compaixão à flecha: a meta deixa de ser chegar e passa a ser levar alguém junto', chega: 'a certeza se torna escuta, e volta a haver lugar para a pergunta e para o diálogo de Gêmeos' },
    { s: 7, por: 'Capricórnio sobe, e na subida pode endurecer. Para Bailey, ele leva até o fim a obra que Escorpião começou: antes do topo é preciso ter vencido, por dentro, a ambição e o orgulho.',
      vai: 'transforma a ambição em aspiração, e o impedimento em pedra que sustenta a casa', chega: 'a prova que tira o orgulho devolve o coração, e com ele se pode descer e acolher, como Câncer acolhe' },
    { s: 5, por: 'Aquário vê longe e quer levar água a todos, mas uma ideia sem forma escorre entre os dedos. Virgem é quem faz o vaso. Para Bailey, os dois se ajudam: Virgem prepara em silêncio o que Aquário reparte, e Aquário alivia Virgem do peso que ela carrega.',
      vai: 'dá mãos à visão, e o ideal vira cuidado concreto com quem está perto', chega: 'no serviço simples o coração se aquece, e a humanidade inteira ganha um rosto e um nome, como Leão pede' },
    null
  ];
  T.ponteTxt = 'Entre {sol} e {oposto}, Alice Bailey coloca um terceiro signo, que ajuda os dois a se encontrarem. {por}';
  T.pontePeixes = 'Entre os outros signos e os seus opostos, Alice Bailey coloca um terceiro, que ajuda os dois a se encontrarem. Peixes é o fim da roda e não tem um só: recolhe um pouco de cada signo. Nada do que você viveu foi em vão. É dessa colheita que a compaixão aprende a ter forma, e a forma é o que Virgem ensina.';

  /* A Terra, sempre oposta ao Sol: a casa onde a luz do Sol ganha chão. Completa "O propósito vira vida concreta ...". */
  T.chao = [null,
    'no seu corpo e no seu modo de chegar', 'no que você faz com os seus dons e com os seus bens', 'nas conversas e nos aprendizados de todo dia',
    'dentro de casa, com os seus e com a sua história', 'no que você cria e ama sem pedir nada em troca', 'no trabalho simples e no cuidado com o corpo',
    'diante de alguém, numa relação de verdade', 'no que você aceita soltar e transformar', 'numa fé e num saber que você vive, e não só defende',
    'numa obra que os outros podem ver e usar', 'entre amigos, num projeto que é de muitos', 'no silêncio, no recolhimento e no cuidado com quem sofre'];
  T.chaoTxt = '<b>Onde isso ganha chão: a casa {n}.</b> A Terra fica sempre diante do Sol: ali, o propósito vira vida concreta {txt}.';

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
