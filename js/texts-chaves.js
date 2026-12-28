/* Lápis — textos de "Análise esotérica" (Mapa da Alma).
   Linha: Alice Bailey e o grupo LOGOS de astrologia esotérica. A voz é de conversa: curta, direta, de quem fala com uma pessoa. */
(function (root) {
  const T = {};

  /* A chave da alma: a casa do regente esotérico do Ascendente. */
  T.alma = [null,
    'Está na casa 1, a da própria presença. A sua alma não pede que você vá longe: pede que você seja por inteiro o que já é quando entra num lugar.',
    'Está na casa 2, a do valor. A sua alma aprende com o que você tem, com o que ganha e com o que perde. A pergunta por trás do dinheiro e dos bens é sempre a mesma: o que, em você, não tem preço?',
    'Está na casa 3, a da palavra. A sua alma trabalha nas conversas de todo dia, no que você lê, escreve, escuta e ensina. Uma palavra verdadeira, dita na hora certa, vale mais do que um grande gesto.',
    'Está na casa 4, a das raízes. A sua alma trabalha para dentro, na casa, na família e na memória. Compreender de onde você veio, sem se prender ali, já é caminho espiritual.',
    'Está na casa 5, a da criação. A sua alma quer criar alguma coisa: uma obra, um filho, uma alegria. O que vale é o que você cria com o coração, e não para agradar.',
    'Está na casa 6, a do serviço. A sua alma trabalha no que é pequeno e diário: o ofício, o corpo, o cuidado. O sagrado, para você, se esconde nas tarefas simples.',
    'Está na casa 7, a do encontro. A sua alma aprende a se conhecer convivendo. Uma relação honesta ensina mais a você do que muitos anos de busca a sós.',
    'Está na casa 8, a das transformações. A sua alma cresce quando algo termina. As perdas e as crises, por mais que doam, mudaram você para melhor, e talvez você já saiba disso.',
    'Está na casa 9, a da busca de sentido. A sua alma aprende quando sai do conhecido: um estudo que muda tudo, uma viagem que marca, uma crença que você deixa para encontrar outra. Os seus ideais mostram a direção.',
    'Está na casa 10, a da obra no mundo. A sua alma pede responsabilidade diante dos outros. Não se trata de fama, mas de pôr o que você sabe a serviço de algo maior.',
    'Está na casa 11, a dos amigos e dos ideais. A sua alma trabalha em grupo. Procure pessoas que querem o mesmo que você: com elas, o que era só uma ideia sua acontece.',
    'Está na casa 12, a do silêncio. A sua alma trabalha longe dos olhos, no recolhimento, na oração, no cuidado com quem sofre. O que ninguém vê em você é, muitas vezes, o mais importante.'
  ];

  /* A mesma força em dois usos: [no automático da personalidade, repetindo o conhecido; com consciência, a serviço de algo maior]. As duas vivem em todos: nunca dizer em qual a pessoa está.
     Do trabalho interior de cada signo no blog LOGOS (série dos trabalhos de Hércules e textos dos signos). */
  T.passagem = [
    ['você faz antes de pensar, e às vezes magoa sem querer', 'você pensa primeiro, e a sua coragem abre caminho também para os outros'],
    ['você segura o que tem por medo de faltar', 'você sabe que já tem o bastante, e por isso consegue repartir'],
    ['você pula de um assunto para outro, sempre achando que o melhor está adiante', 'você escuta de verdade, e o que diz aproxima as pessoas'],
    ['você se fecha para se proteger, e às vezes chama de cuidado o que é apego', 'você continua a cuidar, e abre a casa para mais gente'],
    ['você espera o elogio para se sentir bem', 'você sabe o seu valor, e por isso ajuda os outros a mostrarem o deles'],
    ['você procura o defeito, e quem mais sofre com isso é você', 'você usa esse olhar atento para ajudar, e tem paciência com o que ainda não está pronto'],
    ['você adia a escolha para não desagradar ninguém', 'você para, pesa os dois lados e depois escolhe'],
    ['você briga com o que sente de pior em si, e isso só cresce', 'você olha para isso com sinceridade, e recupera a força que gastava na briga'],
    ['você quer muitas coisas ao mesmo tempo, e mal chega a uma já pensa na próxima', 'você escolhe um objetivo e o traz para a vida real, no que pensa e no que diz'],
    ['você só pensa em chegar lá, e esquece por que começou', 'você chega e volta para ajudar quem ainda está no começo'],
    ['você se preocupa com o mundo inteiro, e quem está ao seu lado fica esperando', 'você para de procurar o que falta e começa a dividir o que já tem'],
    ['você carrega a dor de todo mundo e se perde nela', 'você entende o que o outro sente sem se misturar, e assim consegue ajudar']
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
    mesma: 'No seu caso, as duas chaves são uma só: {a} cuida da alma e também da personalidade. Isso dá firmeza, mas pede atenção, porque o que você faz por costume e o que faz por propósito ficam muito parecidos. Quando tiver dúvida, pergunte de onde vem a vontade.',
    conjuncao: '{A} e {b} estão juntos no céu. As duas chaves agem ao mesmo tempo: quando você se acerta por dentro, a vida de fora responde depressa. O risco é não ter distância para ver o que está acontecendo.',
    fluida: '{A} e {b} se entendem bem. O que você quer e o que a alma pede não estão longe um do outro. Como isso é fácil, você pode nem notar que tem essa ajuda. Vale usá-la de propósito.',
    quadratura: '{A} e {b} estão em atrito. Uma parte sua quer continuar como sempre foi, e outra pede uma mudança que você ainda não sabe explicar. Não se culpe por isso: é esse incômodo que faz você crescer.',
    oposicao: '{A} e {b} estão frente a frente. Tem dias em que você vive um lado, tem dias em que vive o outro, e muitas vezes alguém de fora mostra o lado que está faltando. Não é para um vencer: é para os dois terem vez.',
    nenhuma: '{A} e {b} não se tocam no céu. O que a alma pede e o que você faz no dia a dia podem andar separados por muito tempo sem você perceber. A ligação depende da sua atenção, um pouco a cada dia.',
    oculta: 'Vulcano fica sempre bem perto do Sol. Por isso, a chave da sua alma está por trás de tudo o que você já faz. Você não precisa procurá-la em outro lugar: precisa olhar com calma para o motivo das suas escolhas.'
  };

  /* A via principal: por onde tudo passa. "nome" completa a frase "a sua via é ...". */
  T.via = [null,
    { nome: 'o seu próprio jeito de ser', texto: 'Para outras pessoas, o que mais ensina é a família, o trabalho ou o amor. Para você, tudo começa no seu jeito: no temperamento, no corpo, na força com que chega. É uma energia que precisa de direção, sem se apagar e sem passar por cima de ninguém.' },
    { nome: 'o que você valoriza', texto: 'O que mais ensina você é a relação com o que é seu: dinheiro, talentos, corpo, merecimento. Quando você reconhece o próprio valor, para de aceitar menos do que é justo.' },
    { nome: 'a palavra e o aprendizado', texto: 'O que mais ensina você parece pequeno: uma conversa, um livro, um irmão, uma pergunta bem feita. Você não precisa de grandes acontecimentos para mudar. Muitas vezes basta entender uma coisa.' },
    { nome: 'a família e as raízes', texto: 'No seu caso, tudo volta à casa: a que você teve, a que faz e o que leva dela por dentro. O que você resolve com a sua história aparece depois em todas as outras áreas da vida.' },
    { nome: 'a criação', texto: 'Muita gente cresce pelo dever. Você cresce pela alegria: criar, amar, brincar, fazer algo que ainda não existia. Não deixe isso só para quando sobra tempo. É aí que você se encontra.' },
    { nome: 'o trabalho e o cuidado de cada dia', texto: 'O que mais ensina você é o trabalho bem feito, a saúde e o cuidado com os outros. Servir é a sua forma de amar, desde que você também esteja entre as pessoas de quem cuida.' },
    { nome: 'as relações', texto: 'Para outras pessoas, o que mais ensina é a vocação ou a família. Para você, são os outros. É nas relações sinceras que você descobre quem é. Isso não é depender de alguém: é deixar que o outro mostre o que você, por conta própria, não veria.' },
    { nome: 'as crises e as transformações', texto: 'O seu caminho não é uma linha reta. Crises, perdas e intimidade obrigam você a soltar alguma coisa, e depois de cada uma você descobre uma força que nem sabia que tinha.' },
    { nome: 'a busca de sentido', texto: 'O que mais ensina você são os ideais, os estudos, a fé e as viagens. Você precisa acreditar no que vive. Só cuide para que a certeza não impeça você de escutar.' },
    { nome: 'a vocação', texto: 'O que mais ensina você é aquilo que constrói diante dos outros. Para você, trabalho não é só trabalho: é onde você assume um compromisso com algo maior.' },
    { nome: 'os amigos e os ideais em comum', texto: 'O que mais ensina você é o grupo: amigos, causas, projetos feitos com outras pessoas. É ali que você descobre o seu lugar, sem precisar se apagar para caber nele.' },
    { nome: 'a vida interior', texto: 'O que mais ensina você acontece em silêncio: nos sonhos, na oração, no tempo a sós. Você precisa desse tempo. Só é fuga quando você não volta. Quando volta, sempre traz algo para dar.' }
  ];

  /* O nó que resiste: a necessidade (planeta pessoal) e o que a aperta (planeta lento). */
  T.precisa = {
    sol: 'a necessidade de ser quem você é', lua: 'a necessidade de colo e de segurança', mercurio: 'a necessidade de entender e de falar',
    venus: 'a necessidade de amar e de receber amor', marte: 'a necessidade de agir e de querer'
  };
  T.aperta = {
    jupiter: { t: 'encontra {o}, que quer sempre mais', como: 'Isso pode aparecer como exagero, pressa de chegar ou dificuldade de dizer "já basta".', dica: 'Saber a medida certa também é uma forma de confiar.' },
    saturno: { t: 'encontra {o}, que responde com cobrança', como: 'Quase sempre acontece sem você perceber: você se fecha, diz "eu dou conta" e exige demais de si e dos outros.', dica: 'O que parece frieza costuma ser um medo antigo. Ele diminui quando você o reconhece, e não quando se força.' },
    urano: { t: 'encontra {o}, que não aceita ficar preso', como: 'Isso pode aparecer como inquietação, cortes repentinos ou vontade de ir embora justamente quando algo começa a ficar bom.', dica: 'Liberdade não é sair sempre. Às vezes é ficar por escolha.' },
    netuno: { t: 'encontra {o}, que mistura tudo e deixa pouco claro', como: 'Isso pode aparecer como idealização, cansaço sem motivo ou uma decepção que se repete.', dica: 'Quando algo estiver confuso, espere um pouco: o tempo separa o que é real do que você imaginou.' },
    plutao: { t: 'encontra {o}, que quer tudo ou nada', como: 'Isso pode aparecer como controle, intensidade que assusta ou dificuldade de confiar.', dica: 'Quanto menos você tenta controlar, mais força tem.' },
    quiron: { t: 'encontra {o}, que guarda uma ferida antiga', como: 'Isso pode aparecer como a sensação de que ali falta algo em você, mesmo quando todos veem o contrário.', dica: 'Essa ferida ensinou você a cuidar dos outros. Comece por você.' }
  };
  /* A ajuda: o planeta que faz trígono ou sextil com um dos dois. */
  T.ajuda = {
    sol: 'lembrar quem você é, com simplicidade', lua: 'permitir-se sentir e pedir colo', mercurio: 'dar nome ao que acontece e conversar sobre isso', venus: 'deixar entrar o afeto e a beleza',
    marte: 'dar um passo concreto, mesmo pequeno, em vez de esperar', jupiter: 'confiar e olhar de mais longe', saturno: 'ter paciência e constância, um dia depois do outro',
    urano: 'mudar o jeito de sempre', netuno: 'entregar o que não se controla', plutao: 'ir ao fundo de uma vez, sem rodeios'
  };
  T.semNo = 'No seu mapa não há um grande conflito entre os planetas pessoais e os mais lentos. Isso não quer dizer vida sem dor. Quer dizer que a iniciativa de mudar precisa partir de você, porque a carta não empurra.';

  /* Os seis eixos: o que cada signo dá ao seu oposto. */
  T.eixo = [
    'Áries ensina Libra a escolher. Libra ensina Áries a levar o outro em conta.',
    'Touro dá calma e segurança a Escorpião. Escorpião ensina Touro a soltar.',
    'Gêmeos lembra Sagitário de continuar perguntando. Sagitário dá a Gêmeos uma direção.',
    'Câncer lembra Capricórnio de sentir. Capricórnio dá firmeza ao cuidado de Câncer.',
    'Leão lembra Aquário de olhar para cada pessoa. Aquário dá a Leão um motivo maior do que ele mesmo.',
    'Virgem dá clareza a Peixes, para não se perder no que sente. Peixes dá compaixão a Virgem, para o cuidado não virar cobrança.'
  ];
  /* A ponte: o signo intermediário entre o signo do Sol e o seu oposto. Lista de Alice Bailey, Astrologia Esotérica, tabela que abre o
     capítulo de Câncer (p. 332-333); Peixes não tem um signo só. Bailey avisa que essas relações amadurecem tarde no caminho:
     apresentar como horizonte, nunca como etapa já alcançada. Os textos de Áries, Libra, Sagitário, Aquário e Peixes são leitura nossa. */
  // s: signo que faz a ponte; por: por que é ele; vai: o que faz pelo signo do Sol; chega: como leva ao signo oposto
  T.ponte = [
    { s: 9, t: 'Áries começa com muita força, mas pode desistir no meio. Capricórnio ensina a continuar: dá paciência e um objetivo de longo prazo. E quem leva algo até o fim acaba percebendo que precisa dos outros, que é o que Libra ensina.' },
    { s: 8, t: 'Touro quer segurança e às vezes se prende ao que tem. Sagitário mostra que existe algo além disso, um ideal, um porquê. Com um motivo maior, fica mais fácil soltar, que é o que Escorpião ensina.' },
    { s: 6, t: 'Gêmeos vai de uma ideia a outra e pode não parar em nenhuma. Libra ensina a comparar com calma e a ouvir os dois lados. Depois disso fica mais fácil escolher uma direção, que é o que Sagitário ensina.' },
    { s: 4, t: 'Câncer guarda a família, a memória e o sentimento de todos, e pode esquecer de si. Leão ensina a dizer "isto é meu, e é assim que eu faço". Quem reconhece o próprio dom consegue levá-lo para o mundo, que é o que Capricórnio ensina.' },
    { s: 7, t: 'Leão tem luz própria, mas pode se prender à imagem que os outros têm dele. Escorpião ajuda a deixar cair essa imagem e a ficar com o que é verdadeiro. Sem a preocupação de parecer, sobra lugar para os outros, que é o que Aquário ensina.' },
    { s: 10, t: 'Virgem cuida, melhora, corrige, e pode passar a vida achando que ainda não está pronto. Aquário é quem leva a água a quem tem sede: ele ensina a entregar o que foi feito, mesmo imperfeito, porque alguém precisa. E ajuda também com Peixes, que sente a dor de todos: mostra que dá para ajudar com a cabeça clara, sem sofrer junto o tempo todo.' },
    { s: 2, t: 'Libra pesa os dois lados e pode ficar sem decidir. Gêmeos ensina a conversar e a perguntar, até ver que os dois lados não são tão inimigos assim. Quem já não tem tanto medo de perder um deles consegue escolher, que é o que Áries ensina.' },
    { s: 4, t: 'Escorpião passa por muitas lutas por dentro. Leão ensina que, no meio delas, existe um centro que continua firme: quem você é. Com esse centro, já não é preciso lutar o tempo todo, e dá para descansar, que é o que Touro ensina.' },
    { s: 11, t: 'Sagitário busca a verdade e pode achar que já a encontrou. Peixes ensina a compaixão: não basta chegar, é preciso levar alguém junto. Com isso a certeza diminui e volta a vontade de escutar, que é o que Gêmeos ensina.' },
    { s: 7, t: 'Capricórnio trabalha para chegar ao alto e pode endurecer no caminho. Escorpião obriga a rever a ambição e o orgulho. Quem passa por isso amolece e volta a cuidar de quem está perto, que é o que Câncer ensina.' },
    { s: 5, t: 'Aquário pensa em ajudar todo mundo, mas a ideia pode não sair do papel. Virgem ensina a fazer: um cuidado simples, com hora marcada, com quem está perto. É aí que a humanidade deixa de ser uma ideia e vira uma pessoa com nome, que é o que Leão ensina.' },
    null
  ];
  T.ponteTxt = 'Entre {sol} e {oposto}, Alice Bailey coloca um terceiro signo, que ajuda os dois a se entenderem. No seu caso é <b>{ponte}</b>. {t}';
  T.pontePeixes = 'Entre cada signo e o seu oposto, Alice Bailey coloca um terceiro, que ajuda os dois a se entenderem. Peixes é o último signo e não tem um só: aprende um pouco com cada um dos outros. Tudo o que você viveu serve. O que Virgem acrescenta é a prática: transformar o que você sente numa ajuda concreta.';

  /* A Terra, sempre oposta ao Sol: a casa onde a luz do Sol ganha chão. Completa "O propósito vira vida concreta ...". */
  T.chao = [null,
    'no seu corpo e no seu modo de chegar', 'no que você faz com os seus dons e com os seus bens', 'nas conversas e nos aprendizados de todo dia',
    'dentro de casa, com os seus e com a sua história', 'no que você cria e ama sem pedir nada em troca', 'no trabalho simples e no cuidado com o corpo',
    'diante de alguém, numa relação de verdade', 'no que você aceita soltar e transformar', 'numa fé e num saber que você vive, e não só defende',
    'numa obra que os outros podem ver e usar', 'entre amigos, num projeto que é de muitos', 'no silêncio, no recolhimento e no cuidado com quem sofre'];
  T.chaoTxt = 'A Terra fica sempre do lado oposto ao Sol, e mostra onde o seu propósito vira algo concreto. No seu mapa ela está na casa {n}, ou seja, {txt}.';

  /* A síntese: a alma dá o sentido, a personalidade dá os meios, e a via principal é o lugar do encontro. */
  T.sintese = 'Juntando tudo: o seu Ascendente em {asc} mostra <b>para quê</b> você veio ({que}), e o seu Sol em {sol} mostra <b>como</b> você faz isso ({como}). A personalidade não é inimiga da alma: é por meio dela que a alma age. {fecho}';
  T.sinteseIgual = 'Juntando tudo: o seu Ascendente e o seu Sol, os dois em {sol}, mostram ao mesmo tempo <b>para quê</b> você veio e <b>como</b> faz isso: com {que}. A personalidade não é inimiga da alma: é por meio dela que a alma age. {fecho}';
  T.fecho = [null,
    'Comece por você: pelo corpo, pelo seu jeito, pela sua vida como ela é hoje.',
    'Um bom começo é reconhecer o que você vale, sem se comparar.',
    'Um bom começo é dizer com sinceridade uma coisa que você vem adiando.',
    'Um bom começo é fazer as pazes com uma parte da sua história.',
    'Um bom começo é criar alguma coisa só pela alegria de criar.',
    'Um bom começo é um gesto de cuidado por dia, mesmo pequeno.',
    'Um bom começo é a sinceridade numa relação que importa.',
    'Um bom começo é soltar uma coisa que já acabou.',
    'Um bom começo é dar um passo de acordo com aquilo em que você acredita.',
    'Um bom começo é assumir um compromisso que tenha a ver com o seu coração, e não só com o resultado.',
    'Um bom começo é somar a sua parte num projeto que não seja só seu.',
    'Um bom começo é guardar um tempo de silêncio e, depois, dividir o que ele trouxe.'
  ];
  T.eixoAtivo = 'O seu Sol está em {sol} e o seu Ascendente em {asc}, dois signos opostos que se completam. Você já nasceu com as duas metades, e a tarefa é fazer com que trabalhem juntas.';
  T.eixoIgual = 'O seu Sol e o seu Ascendente estão no mesmo signo, {sol}. A força é grande e vai toda numa direção. O que equilibra vem do signo oposto, {oposto}, que você costuma ver primeiro nos outros.';
  T.eixoOutro = 'Todo signo se completa com o que está do outro lado do céu. O oposto de {sol} é {oposto}. Você não precisa virar outra pessoa: só deixar entrar um pouco do que falta.';

  /* O que a alma busca em cada Ascendente, em palavras simples (regentes esotéricos de Bailey). */
  T.busca = [
    'A alma, aqui, quer que a vontade de começar vire uma boa ideia, que sirva também aos outros.', 'A alma, aqui, trabalha devagar no desejo, até que querer ter se transforme em querer crescer.', 'A alma, aqui, quer juntar a cabeça e o coração, que muitas vezes puxam para lados diferentes.',
    'A alma, aqui, quer que o cuidado com a família cresça até incluir quem não é da família.', 'A alma, aqui, quer passar de brilhar por conta própria a iluminar a vida dos outros.', 'A alma, aqui, cuida em silêncio de algo que está crescendo por dentro, como uma mãe que espera um filho.',
    'A alma, aqui, quer relações mais livres e mais justas, em que ninguém precise se diminuir.', 'A alma, aqui, cresce nas provas: a vitória que importa é sobre si, e não sobre os outros.', 'A alma, aqui, aprende que um ideal só vale quando melhora a vida de alguém, aqui e agora.',
    'A alma, aqui, quer que a ambição vire responsabilidade: subir para poder ajudar.', 'A alma, aqui, quer repartir com todos o que sabe e o que tem.', 'A alma, aqui, quer se soltar do que já acabou para poder ajudar quem sofre.'
  ];

  root.LapisTextosChaves = T;
})(typeof window !== 'undefined' ? window : globalThis);
