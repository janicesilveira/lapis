/* Lápis — textos do relatório Ciclos da vida. */
(function (root) {
  const T = {};

  T.intro = 'A vida não é uma linha reta, é uma sucessão de estações. Os planetas lentos voltam aos pontos do seu mapa em idades que se repetem para todos, e cada volta marca uma passagem: uma porta que se abre quando outra se fecha. Para a astrologia esotérica, a crise não é castigo: ela nega uma satisfação antiga e, nessa falta, deixa a alma aparecer. É parecida com um parto. Dane Rudhyar mostrou que cada ciclo tem fases, como a Lua, da semente à colheita. Conhecer o relógio não apressa nada: ajuda a atravessar cada porta sabendo que ela faz parte do caminho.';

  /* Fases do ciclo de Saturno, lidas como as fases da Lua (Rudhyar). */
  T.fase = [
    { ate: 45, nome: 'Semeadura', txt: 'Um ciclo acaba de começar. É tempo de plantar, mesmo sem ver ainda o que vai nascer: as escolhas feitas agora dão o tom dos próximos anos.' },
    { ate: 90, nome: 'Brotar', txt: 'A semente rompe a terra. É uma fase de esforço para sair do velho e firmar o novo, enfrentando a resistência do que já existia.' },
    { ate: 135, nome: 'Crescente', txt: 'O que foi plantado pede ação e estrutura. É tempo de construir, decidir e assumir compromissos, mesmo com crises no meio do caminho.' },
    { ate: 180, nome: 'Amadurecer', txt: 'A planta cresce e se aperfeiçoa. É uma fase de ajustes, de estudar e refinar o que você vem construindo antes da colheita.' },
    { ate: 225, nome: 'Plenitude', txt: 'É a lua cheia do ciclo. O que você construiu fica visível e pede consciência: colher os frutos, ver com clareza e encarar o outro como espelho.' },
    { ate: 270, nome: 'Partilha', txt: 'Depois da colheita vem o tempo de distribuir. É fase de ensinar, transmitir o que aprendeu e dar sentido ao que foi vivido.' },
    { ate: 315, nome: 'Revisão', txt: 'O ciclo começa a minguar. É tempo de rever valores, largar formas que não servem mais e guardar só a essência.' },
    { ate: 360, nome: 'Recolhimento', txt: 'É a lua balsâmica, o fim do ciclo. Uma fase de silêncio fértil, de soltar e preparar o terreno para a próxima semente.' }
  ];

  /* Septênios: as estações de sete anos (Steiner e Lievegoed), com a ideia antiga das idades planetárias de Ptolomeu. */
  T.setenio = [
    { de: 0, ate: 7, nome: 'O corpo', pl: 'lua', txt: 'A criança forma o corpo e aprende pelo exemplo. O mundo deve ser bom.' },
    { de: 7, ate: 14, nome: 'O sentimento', pl: 'mercurio', txt: 'Tempo da imaginação, das histórias e da autoridade amorosa. O mundo deve ser belo.' },
    { de: 14, ate: 21, nome: 'O juízo', pl: 'venus', txt: 'A adolescência busca o próprio pensamento e os ideais. O mundo deve ser verdadeiro.' },
    { de: 21, ate: 28, nome: 'A alma que sente', pl: 'sol', txt: 'O jovem adulto experimenta, viaja, ama e erra. A vida é um campo de descobertas.' },
    { de: 28, ate: 35, nome: 'A alma que organiza', pl: 'sol', txt: 'Depois do primeiro retorno de Saturno, chega a fase de construir: carreira, casa, família, competência.' },
    { de: 35, ate: 42, nome: 'A alma consciente', pl: 'sol', txt: 'A pergunta muda de "o que conquistei" para "quem eu sou". É o limiar da crise do meio da vida.' },
    { de: 42, ate: 49, nome: 'A imaginação', pl: 'marte', txt: 'A força física começa a ceder e a força interior cresce. Hora de reinventar o caminho com coragem.' },
    { de: 49, ate: 56, nome: 'A inspiração', pl: 'jupiter', txt: 'A sabedoria da experiência amadurece. Ensinar, aconselhar e ampliar o olhar dão sentido aos dias.' },
    { de: 56, ate: 63, nome: 'A intuição', pl: 'saturno', txt: 'Com o segundo retorno de Saturno, a vida pede essencialidade: o que fica é o que tem raiz.' },
    { de: 63, ate: 200, nome: 'A liberdade', pl: 'saturno', txt: 'Steiner dizia que, a partir daqui, a vida é um presente. Cada ano pode ser vivido como pura doação e liberdade.' }
  ];

  /* Eventos. cls: 'maior' entra nos grandes ritos; 'menor' só na linha do tempo. */
  T.ev = {
    sat90: { pl: 'saturno', nome: 'Quadratura crescente de Saturno', curto: 'primeiro teste do ciclo',
      txt: n => n === 1 ? 'Por volta dos 7 anos, a criança percebe que o mundo tem regras e que ela é alguém separado da família. Começa a vida escolar e a primeira consciência do dever.'
        : n === 2 ? 'Por volta dos 36 anos, o que foi escolhido no retorno de Saturno é posto à prova. É hora de firmar a estrutura ou corrigir o rumo com coragem.'
          : 'Por volta dos 66 anos, a vida pede que você decida o que ainda quer construir. Uma crise de ação: largar o que pesa e investir no essencial.' },
    sat180: { pl: 'saturno', nome: 'Oposição de Saturno', curto: 'o espelho do ciclo',
      txt: n => n === 1 ? 'Por volta dos 14 anos, a adolescência confronta pais, escola e regras. É o primeiro encontro com o mundo como algo a ser enfrentado.'
        : n === 2 ? 'Por volta dos 44 anos, você colhe o que construiu desde os 29 e vê com clareza o que funciona e o que não funciona. Os outros servem de espelho.'
          : 'Por volta dos 73 anos, é o tempo de olhar a obra da vida inteira com serenidade e reconhecer o que você deixa para os outros.' },
    sat270: { pl: 'saturno', nome: 'Quadratura minguante de Saturno', curto: 'revisão de valores',
      txt: n => n === 1 ? 'Por volta dos 21 anos, você deixa a adolescência e escolhe valores próprios. É o começo da vida adulta e de uma responsabilidade real.'
        : n === 2 ? 'Por volta dos 51 anos, o ciclo pede uma revisão profunda: o que fica, o que vai. Muitos mudam de vida para ser mais fiéis a si.'
          : 'Por volta dos 80 anos, a alma faz o balanço final e se prepara para o terceiro retorno: menos ter, mais ser.' },
    sat0: { pl: 'saturno', nome: 'Retorno de Saturno', curto: 'rito de passagem', maior: true,
      txt: n => n === 1 ? 'Entre os 28 e os 30 anos, Saturno volta ao ponto onde estava quando você nasceu. É a verdadeira entrada na vida adulta: o que foi escolhido por pressão da família ou do meio cai, e fica o que é seu. Liz Greene lembra que Saturno não castiga, ele inicia. Relações, trabalho e endereço costumam mudar, e o que nasce agora é construído para durar.'
        : n === 2 ? 'Entre os 58 e os 60 anos, Saturno completa a segunda volta. É a entrada na maturidade sábia: rever a obra, soltar ambições que já não fazem sentido e assumir o papel de quem orienta. Para Erin Sullivan, é o tempo de se tornar o mentor que você um dia procurou.'
          : 'Perto dos 88 anos, o terceiro retorno de Saturno fecha um grande ciclo. É a idade da essência, em que a vida se resume ao que tem verdade e ao amor que foi dado.',
      atravessar: n => n === 1 ? 'Assuma o que é seu e solte o que era dos outros. Escolha poucas coisas e faça-as bem. Aceite o tempo das coisas: Saturno premia a constância.'
        : 'Faça o balanço com gratidão. Passe adiante o que sabe. Simplifique a casa, a agenda e o coração.' },
    ura90: { pl: 'urano', nome: 'Quadratura crescente de Urano', curto: 'o despertar da liberdade',
      txt: () => 'Por volta dos 21 anos, Urano pede independência. É a hora de romper com o que foi herdado e experimentar o próprio caminho, às vezes de forma brusca.' },
    ura180: { pl: 'urano', nome: 'Oposição de Urano', curto: 'o meio da vida', maior: true,
      txt: () => 'Entre os 38 e os 45 anos, conforme o ano em que se nasceu, Urano chega ao ponto oposto ao do seu nascimento. É o coração da crise do meio da vida, que Jung chamou de metanoia: a virada da alma, quando a energia que ia para fora começa a voltar para dentro. Tudo o que foi reprimido pede para viver. Na leitura de Richard Tarnas, Urano é Prometeu, que rouba o fogo dos deuses: a centelha de liberdade que não aceita mais uma vida pela metade.',
      atravessar: () => 'Não queime tudo de uma vez. Ouça o que pede para mudar e mude com consciência, aos poucos. Dê espaço ao talento esquecido, à viagem adiada, ao jeito de ser que ficou guardado.' },
    ura270: { pl: 'urano', nome: 'Quadratura minguante de Urano', curto: 'a liberdade madura',
      txt: () => 'Por volta dos 63 anos, Urano traz um novo sopro de liberdade. Aposentadoria, mudança de casa ou um novo estudo podem abrir uma fase surpreendentemente criativa.' },
    ura0: { pl: 'urano', nome: 'Retorno de Urano', curto: 'o ciclo completo',
      txt: () => 'Por volta dos 84 anos, Urano completa a sua volta. A alma tem a chance de olhar a vida inteira de cima e se reconhecer livre.' },
    net90: { pl: 'netuno', nome: 'Quadratura de Netuno', curto: 'o sonho em revisão', maior: true,
      txt: () => 'Por volta dos 41 anos, junto com a oposição de Urano, Netuno dissolve ilusões. Ideais da juventude perdem a cor, e isso dói. Mas, como mostra Howard Sasportas em Os deuses da mudança, Netuno tira o que é falso para abrir espaço ao sagrado: um sentido de vida mais espiritual e compassivo.',
      atravessar: () => 'Acolha o luto pelos sonhos que não se cumpriram. Cuide do corpo e do sono. Busque silêncio, arte e oração: Netuno fala baixo.' },
    net180: { pl: 'netuno', nome: 'Oposição de Netuno', curto: 'a entrega',
      txt: () => 'Por volta dos 80 anos, Netuno convida à entrega e à contemplação. A fronteira entre o eu e o todo fica mais leve.' },
    plu90: { pl: 'plutao', nome: 'Quadratura de Plutão', curto: 'morte e renascimento', maior: true,
      txt: a => `Aos ${a} anos, Plutão faz quadratura ao ponto onde estava no seu nascimento. É a descida ao mundo subterrâneo, como a de Perséfone: algo precisa morrer para que algo novo renasça em você. Poder, controle e medo vêm à tona para serem transformados. Plutão se move em ritmo diferente para cada geração, e por isso essa idade varia.`,
      atravessar: () => 'Não lute contra o fim do que precisa acabar. Busque a raiz das coisas, com terapia, escrita ou trabalho interior. O que sobrevive a Plutão é indestrutível.' },
    qui0: { pl: 'quiron', nome: 'Retorno de Quíron', curto: 'a ferida que cura', maior: true,
      txt: () => 'Por volta dos 50 anos, Quíron volta ao ponto do seu nascimento. Quíron é o centauro curador que não conseguia curar a própria ferida, e por isso ensinava a curar os outros. Melanie Reinhart mostra que este retorno traz de volta a dor mais antiga, agora para virar sabedoria e serviço. Muitas pessoas descobrem aqui a sua vocação de cuidado, ensino ou cura.',
      atravessar: () => 'Olhe para a ferida sem vergonha. Ela é a sua escola. Ofereça ao mundo o que você aprendeu com ela.' },
    qui180: { pl: 'quiron', nome: 'Oposição de Quíron', curto: 'a ferida vista no outro',
      txt: () => 'Quíron chega ao ponto oposto ao do seu nascimento. A ferida aparece no espelho das relações e pede para ser reconhecida, sem culpa.' },
    nod0: { pl: 'nodoNorte', nome: 'Retorno dos Nodos', curto: 'o reencontro com o propósito',
      txt: () => 'A cada 18 anos e meio, os Nodos da Lua voltam à posição do seu nascimento. São momentos de reencontro com a direção da alma: pessoas, chamados e oportunidades que lembram por que você veio.' },
    nod180: { pl: 'nodoNorte', nome: 'Inversão dos Nodos', curto: 'o caminho visto do avesso',
      txt: () => 'Os Nodos ficam invertidos em relação ao seu nascimento. É uma fase de soltar o passado e corrigir o rumo, às vezes por meio de despedidas.' },
    jup0: { pl: 'jupiter', nome: 'Retorno de Júpiter', curto: 'um novo ciclo de crescimento',
      txt: n => `A cada 12 anos, Júpiter volta ao seu lugar e abre um novo ciclo de crescimento, fé e expansão. ${['', 'Aos 12 anos, a criança se abre para o mundo.', 'Aos 24, chega a fome de horizonte, estudo e viagem.', 'Aos 36, a vida pede mais sentido e generosidade.', 'Aos 48, a experiência vira sabedoria compartilhada.', 'Aos 60, a fé se renova.', 'Aos 72, a gratidão amplia o olhar.', 'Aos 84, a alma colhe a sua fé.'][n] || ''}` }
  };

  /* O que cada grande rito pede que se solte (n: qual das voltas de Saturno). */
  T.soltar = {
    sat0: n => n === 1 ? 'A vida que os outros imaginaram para você. Agradeça por ela, porque foi abrigo, e deixe-a ficar para trás. A alma só assina o que é seu.'
      : n === 2 ? 'A necessidade de ainda provar. O que você construiu já fala por si, e a alma quer usar as mãos para abençoar, e não mais para segurar.'
        : 'Quase tudo, menos o amor. O nome, a obra e a própria história podem descansar: a alma leva só o que virou essência.',
    ura180: () => 'A imagem que você fez de si para ter lugar entre os outros. Ela teve o seu papel, e quem mora atrás dela é mais livre. Não é a vida que ficou errada: é a roupa que ficou pequena.',
    net90: () => 'O sonho que era só da personalidade. A alma não tira o ideal, tira o enfeite, até que reste aquilo em que você acredita sem precisar de prova.',
    plu90: () => 'O controle. A alma não teme esse fogo, porque sabe que ele só consome a forma. O que você é de verdade atravessa e continua.',
    qui0: () => 'A pressa de ficar sem ferida. Ela não precisa sumir para que haja inteireza em você. É por essa fresta que a compaixão passa, primeiro para você, depois para os outros.'
  };

  T.agoraNada = 'Neste momento, nenhum grande ciclo está tocando o seu mapa. É um tempo de integração: viver o que as últimas passagens abriram.';
  T.casa = 'Acontece na sua <b>casa {n}</b> ({campo}): é nessa área da vida que a passagem se faz sentir.';
  T.perguntas = [
    'O que, na minha vida, ainda é escolha dos outros e precisa virar escolha minha?',
    'Que porta eu sinto que está se fechando, e que porta se abre ao lado dela?',
    'O que eu quero ter construído quando chegar a próxima passagem?',
    'Que ferida antiga pode se tornar o meu jeito de servir?'
  ];
  T.semente = 'Cada idade tem a sua beleza. A alma não envelhece: amadurece.';

  root.LapisTextosCiclos = T;
})(window);
