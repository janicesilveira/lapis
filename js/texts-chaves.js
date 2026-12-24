/* Lápis — textos de "As duas chaves" (Mapa da Alma).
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

  /* A chave pessoal: a qualidade do signo solar. */
  T.sol = [
    'Você sabe começar. A coragem vem antes da explicação, e é bonito que seja assim, desde que alguém mais caiba no caminho.',
    'Você sabe ficar. Dá corpo às coisas, cuida, sustenta, e precisa lembrar que segurança não é o mesmo que posse.',
    'Você sabe ligar as coisas. A mente corre, pergunta, faz pontes, e precisa de vez em quando pousar numa só margem.',
    'Você sabe cuidar. Sente o clima de uma casa antes de entrar nela, e precisa lembrar que proteger não é fechar a porta.',
    'Você sabe aquecer. Quando o coração está presente, os outros se acendem, e o que se pede é que a luz não dependa do aplauso.',
    'Você sabe discernir. Vê o detalhe que falta, serve com inteligência, e precisa ter consigo a mesma paciência que tem com o trabalho.',
    'Você sabe ouvir os dois lados. Busca o justo e o belo, e chega uma hora em que é preciso escolher, mesmo sem agradar a todos.',
    'Você sabe ir ao fundo. Não se contenta com a superfície, e a mesma força que desconfia é a que, um dia, regenera.',
    'Você sabe apontar para longe. Tem fé e fome de horizonte, e precisa cuidar para que a próxima meta não apague a de hoje.',
    'Você sabe subir. Tem paciência, tem método, e precisa se perguntar, de tempos em tempos, para quem é essa montanha.',
    'Você sabe ver adiante. Pensa no conjunto e no futuro, e precisa lembrar que a humanidade começa em quem está ao lado.',
    'Você sabe sentir com o outro. A fronteira é fina, a compaixão é grande, e às vezes falta saber onde você termina e o outro começa.'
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
    { nome: 'a sua própria presença', texto: 'Em outras pessoas o caminho passa pela família, pelo trabalho ou pelo amor. No seu caso, começa em você: no temperamento, no corpo, na força com que chega. É uma energia que precisa ser bem conduzida, sem ser apagada e sem passar por cima de ninguém.', reflita: 'Quando você entra numa sala, o que chega primeiro: a sua defesa ou a sua verdade?' },
    { nome: 'o que você valoriza', texto: 'Em outras pessoas o caminho passa pelos vínculos ou pela vocação. No seu caso, passa pela relação com o que é seu: dinheiro, talentos, corpo, merecimento. Quando você reconhece o próprio valor, deixa de negociar o que é essencial.', reflita: 'O que você continua segurando por medo, e não por amor?' },
    { nome: 'a palavra e o aprendizado', texto: 'Em outras pessoas o caminho passa por grandes viradas. No seu caso, passa pelo que parece pequeno: uma conversa, um livro, um irmão, uma pergunta bem feita. A sua mente é a ponte, e a alma atravessa por ela.', reflita: 'Que conversa você vem adiando, e o que ela poderia abrir?' },
    { nome: 'a família e as raízes', texto: 'Em outras pessoas o caminho aponta para fora. No seu caso, tudo volta à casa: a que você teve, a que faz e a que leva por dentro. O que se cura nas raízes aparece depois em cada galho da sua vida.', reflita: 'O que você herdou que já pode agradecer, e o que já pode devolver?' },
    { nome: 'a criação', texto: 'Em outras pessoas o caminho passa pelo dever. No seu caso, passa pela alegria: criar, amar, brincar, dar forma ao que ainda não existe. Não trate isso como sobra de tempo. É por aí que você se encontra.', reflita: 'O que você criaria se ninguém fosse avaliar?' },
    { nome: 'o serviço de cada dia', texto: 'Em outras pessoas o caminho pede grandes palcos. No seu caso, passa pelo trabalho bem feito, pela saúde e pelo cuidado. Servir é a sua forma de amar, desde que você também esteja entre as pessoas de quem cuida.', reflita: 'O seu trabalho de hoje serve ao que há de mais verdadeiro em você?' },
    { nome: 'as relações', texto: 'Em outras pessoas o caminho passa pela vocação, pela família ou por um grande poder criativo. No seu caso, passa pelos outros. Se você quer tomar consciência de quem é, faça isso nas relações: sinceras, honestas, profundas. Não é depender de alguém. É deixar que o encontro mostre o que, a sós, não se vê.', reflita: 'Em que relação você consegue aparecer por inteiro, sem precisar ser útil nem forte?' },
    { nome: 'as transformações', texto: 'Em outras pessoas o caminho sobe em linha reta. No seu caso, ele desce e volta a subir. Crises, perdas, intimidade, tudo o que obriga a soltar também devolve uma força que parecia alheia e era sua.', reflita: 'O que já terminou, e você ainda carrega?' },
    { nome: 'a busca de sentido', texto: 'Em outras pessoas o caminho passa pelo que é próximo. No seu caso, passa pelos ideais, pelos estudos, pela fé e pelas viagens, as de fora e as de dentro. Você precisa acreditar no que vive. Só cuide para que a convicção não feche os ouvidos.', reflita: 'Que certeza sua está pedindo para crescer?' },
    { nome: 'a vocação', texto: 'Em outras pessoas o caminho é mais íntimo. No seu caso, passa pelo que você constrói à vista de todos. O trabalho não é só trabalho: é o lugar onde a alma assume um compromisso.', reflita: 'Se o cargo e o título sumissem, o que da sua obra ficaria?' },
    { nome: 'os amigos e os ideais em comum', texto: 'Em outras pessoas o caminho é solitário ou a dois. No seu caso, passa pelo grupo: amigos, causas, projetos que são de muitos. É ali que você descobre o seu lugar, sem precisar se apagar para pertencer.', reflita: 'Com quem você constrói o futuro, e com quem apenas passa o tempo?' },
    { nome: 'a vida interior', texto: 'Em outras pessoas o caminho faz barulho. No seu caso, passa pelo silêncio, pelos sonhos, pelo que não se explica. Você precisa de recolhimento como quem precisa de água. Recolher-se não é fugir: a diferença é voltar com algo para dar.', reflita: 'O que o seu silêncio vem tentando dizer?' }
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
  T.eixoAtivo = 'O seu Sol está em {sol} e o seu Ascendente em {asc}, dois signos opostos que se completam. É uma grande oportunidade: a carta já traz as duas metades, e a tarefa é uni-las, com a alma à frente.';
  T.eixoIgual = 'O seu Sol e o seu Ascendente estão no mesmo signo, {sol}. A força é grande e vai numa só direção. O que equilibra vem do signo oposto, {oposto}, que você costuma encontrar nos outros antes de achar em si.';
  T.eixoOutro = 'Para que {sol} se abra à alma, procure o seu complemento, {oposto}. Não é virar outra pessoa: é deixar entrar o que falta.';

  root.LapisTextosChaves = T;
})(typeof window !== 'undefined' ? window : globalThis);
